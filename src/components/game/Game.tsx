"use client";

import React, { useReducer, useEffect, useCallback } from 'react';
import { GameState, PlacedBuilding, Season } from '@/lib/game-types';
import { BUILDING_DEFINITIONS, MAP_WIDTH, MAP_HEIGHT, DAYS_PER_SEASON } from '@/lib/game-data';
import Hud from './Hud';
import Map from './Map';
import BuildPanel from './BuildPanel';
import EventLog from './EventLog';
import BuildingDetailsModal from './BuildingDetailsModal';
import { v4 as uuidv4 } from 'uuid';
import { genAiEventNarrator } from '@/ai/flows/gen-ai-event-narrator';

type Action =
  | { type: 'TICK' }
  | { type: 'SET_PAUSED'; payload: boolean }
  | { type: 'SET_BUILD_MODE'; payload: string | null }
  | { type: 'PLACE_BUILDING'; payload: { x: number; y: number } }
  | { type: 'UPGRADE_BUILDING'; payload: { buildingId: string } }
  | { type: 'OPEN_DETAILS_MODAL'; payload: string | null }
  | { type: 'ADD_EVENT_LOG'; payload: string }
  | { type: 'SEASON_CHANGE' };

const initialState: GameState = {
  resources: { wood: 200, stone: 100, bronze: 0, gold: 0 },
  buildings: [],
  day: 1,
  season: 'Spring',
  year: 1,
  eventLog: [],
  isPaused: false,
  buildMode: null,
  detailsModalBuildingId: null,
};

let eventId = 0;

const gameReducer = (state: GameState, action: Action): GameState => {
  switch (action.type) {
    case 'TICK': {
      if (state.isPaused) return state;
      
      let newResources = { ...state.resources };
      state.buildings.forEach(building => {
        const def = BUILDING_DEFINITIONS.find(d => d.id === building.typeId);
        if (!def) return;
        const production = def.upgrades[building.level - 1]?.production ?? def.production;
        if (production) {
          for (const key in production) {
            const resource = key as keyof typeof production;
            newResources[resource] = (newResources[resource] ?? 0) + (production[resource] ?? 0);
          }
        }
      });

      const newDay = state.day + 1;
      if (newDay > DAYS_PER_SEASON) {
        return { ...state, resources: newResources, day: 1, isPaused: true }; // Pause for season change
      }
      return { ...state, resources: newResources, day: newDay };
    }
    case 'SEASON_CHANGE': {
      const seasons: Season[] = ['Spring', 'Summer', 'Autumn', 'Winter'];
      const currentSeasonIndex = seasons.indexOf(state.season);
      const nextSeasonIndex = (currentSeasonIndex + 1) % seasons.length;
      const newSeason = seasons[nextSeasonIndex];
      const newYear = newSeason === 'Spring' ? state.year + 1 : state.year;
      return { ...state, season: newSeason, year: newYear, day: 1, isPaused: false };
    }
    case 'SET_PAUSED':
      return { ...state, isPaused: action.payload };
    case 'SET_BUILD_MODE':
      return { ...state, buildMode: action.payload, detailsModalBuildingId: null };
    case 'OPEN_DETAILS_MODAL':
      return { ...state, detailsModalBuildingId: action.payload, buildMode: null };
    case 'PLACE_BUILDING': {
        if (!state.buildMode) return state;
        const buildingDef = BUILDING_DEFINITIONS.find(b => b.id === state.buildMode);
        if (!buildingDef) return state;

        const { x, y } = action.payload;
        if (state.buildings.some(b => b.x === x && b.y === y)) return state;

        const canAfford = Object.entries(buildingDef.cost).every(
            ([resource, cost]) => state.resources[resource as keyof typeof state.resources] >= cost
        );
        if (!canAfford) return state;

        const newResources = { ...state.resources };
        Object.entries(buildingDef.cost).forEach(([resource, cost]) => {
            newResources[resource as keyof typeof state.resources] -= cost;
        });

        const newBuilding: PlacedBuilding = {
            id: uuidv4(),
            typeId: buildingDef.id,
            level: 1,
            x,
            y,
        };
        return { ...state, resources: newResources, buildings: [...state.buildings, newBuilding], buildMode: null };
    }
    case 'UPGRADE_BUILDING': {
        const building = state.buildings.find(b => b.id === action.payload.buildingId);
        if (!building) return state;
        
        const def = BUILDING_DEFINITIONS.find(d => d.id === building.typeId);
        if (!def || building.level >= def.upgrades.length + 1) return state;

        const upgradeInfo = def.upgrades[building.level - 1];
        if (!upgradeInfo) return state;
        
        const canAfford = Object.entries(upgradeInfo.cost).every(
            ([res, cost]) => state.resources[res as keyof typeof state.resources] >= cost
        );
        if (!canAfford) return state;
        
        const newResources = { ...state.resources };
        Object.entries(upgradeInfo.cost).forEach(([res, cost]) => {
            newResources[res as keyof typeof state.resources] -= cost;
        });
        
        const updatedBuildings = state.buildings.map(b => 
            b.id === building.id ? { ...b, level: b.level + 1 } : b
        );
        
        return { ...state, resources: newResources, buildings: updatedBuildings, detailsModalBuildingId: null };
    }
    case 'ADD_EVENT_LOG':
      return { ...state, eventLog: [{ id: eventId++, message: action.payload }, ...state.eventLog].slice(0, 100) };
    default:
      return state;
  }
};

export default function Game() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Game Loop
  useEffect(() => {
    const gameInterval = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 2000);
    return () => clearInterval(gameInterval);
  }, []);

  // Season Change Logic
  useEffect(() => {
    if (state.day === 1 && state.isPaused) {
        (async () => {
            const seasons: Season[] = ['Spring', 'Summer', 'Autumn', 'Winter'];
            const currentSeasonIndex = seasons.indexOf(state.season);
            const nextSeasonIndex = (currentSeasonIndex + 1) % seasons.length;
            const newSeason = seasons[nextSeasonIndex];
            const newYear = newSeason === 'Spring' ? state.year + 1 : state.year;
            
            try {
              const result = await genAiEventNarrator({
                  eventType: 'season-change',
                  eventDetails: { season: newSeason, year: newYear }
              });
              dispatch({ type: 'ADD_EVENT_LOG', payload: result.narrativeSnippet });
            } catch (error) {
              console.error("GenAI narrator failed for season change:", error);
              // Fallback message
              dispatch({ type: 'ADD_EVENT_LOG', payload: `The winds of change blow as ${newSeason} arrives in year ${newYear}.` });
            }
            dispatch({ type: 'SEASON_CHANGE' });
        })();
    }
  }, [state.day, state.isPaused, state.season, state.year]);

  const handleSetBuildMode = useCallback((typeId: string | null) => {
    dispatch({ type: 'SET_BUILD_MODE', payload: typeId });
  }, []);

  const handleCellClick = useCallback((x: number, y: number) => {
    if (state.buildMode) {
      const buildingDef = BUILDING_DEFINITIONS.find(b => b.id === state.buildMode);
      if(!buildingDef) return;

      const canAfford = Object.entries(buildingDef.cost).every(
          ([resource, cost]) => state.resources[resource as keyof typeof state.resources] >= cost
      );

      if(!canAfford) {
        dispatch({ type: 'ADD_EVENT_LOG', payload: "Not enough resources." });
        return;
      }
      
      dispatch({ type: 'PLACE_BUILDING', payload: { x, y } });

      (async () => {
        try {
          const result = await genAiEventNarrator({
            eventType: 'building-unlock',
            eventDetails: { buildingName: buildingDef.name, buildingType: buildingDef.id, era: "Stone Age" }
          });
          dispatch({ type: 'ADD_EVENT_LOG', payload: result.narrativeSnippet });
        } catch (error) {
            console.error("GenAI narrator failed for building unlock:", error);
            dispatch({ type: 'ADD_EVENT_LOG', payload: `A new ${buildingDef.name} has been constructed.` });
        }
      })();
    } else {
      const building = state.buildings.find(b => b.x === x && b.y === y);
      dispatch({ type: 'OPEN_DETAILS_MODAL', payload: building ? building.id : null });
    }
  }, [state.buildMode, state.buildings, state.resources]);

  const handleUpgradeBuilding = useCallback((buildingId: string) => {
    const building = state.buildings.find(b => b.id === buildingId);
    if (!building) return;

    const def = BUILDING_DEFINITIONS.find(d => d.id === building.typeId);
    if (!def) return;
    
    const newLevel = building.level + 1;
    dispatch({ type: 'UPGRADE_BUILDING', payload: { buildingId } });

    // Using a static message to avoid API rate limits on frequent upgrades.
    const message = `By decree, the ${def.name} has been elevated to Level ${newLevel}. Its contribution to our cause shall multiply.`;
    dispatch({ type: 'ADD_EVENT_LOG', payload: message });

  }, [state.buildings]);
  
  const handlePauseToggle = useCallback(() => {
    dispatch({ type: 'SET_PAUSED', payload: !state.isPaused });
  }, [state.isPaused]);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-background font-body">
      <Hud 
        resources={state.resources} 
        day={state.day} 
        season={state.season} 
        year={state.year}
        isPaused={state.isPaused}
        onPauseToggle={handlePauseToggle}
      />
      <div className="flex flex-1 overflow-hidden">
        <Map
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          buildings={state.buildings}
          buildMode={state.buildMode}
          onCellClick={handleCellClick}
        />
        <aside className="w-[350px] flex-shrink-0 border-l border-border bg-card/50 flex flex-col">
          <BuildPanel
            resources={state.resources}
            buildMode={state.buildMode}
            onSetBuildMode={handleSetBuildMode}
          />
          <EventLog events={state.eventLog} />
        </aside>
      </div>
      <BuildingDetailsModal
        buildingId={state.detailsModalBuildingId}
        buildings={state.buildings}
        resources={state.resources}
        onUpgrade={handleUpgradeBuilding}
        onClose={() => dispatch({ type: 'OPEN_DETAILS_MODAL', payload: null })}
      />
    </div>
  );
}
