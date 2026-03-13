export type ResourceType = 'wood' | 'stone' | 'bronze' | 'gold';

export type Resources = Record<ResourceType, number>;

export type ResourceNodeType = 'tree' | 'stone-deposit' | 'gold-deposit';

export interface ResourceNode {
  id: string;
  type: ResourceNodeType;
  x: number;
  y: number;
}

export interface BuildingDefinition {
  id: string;
  name: string;
  description: string;
  cost: Resources;
  production?: Partial<Resources>;
  storage?: Partial<Resources>;
  upgrades: {
    cost: Resources;
    production?: Partial<Resources>;
    storage?: Partial<Resources>;
  }[];
}

export interface PlacedBuilding {
  id: string; // unique instance id
  typeId: string; // from BuildingDefinition
  x: number;
  y: number;
  level: number;
}

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export interface GameState {
  resources: Resources;
  buildings: PlacedBuilding[];
  resourceNodes: ResourceNode[];
  day: number;
  season: Season;
  year: number;
  eventLog: { id: number; message: string }[];
  isPaused: boolean;
  // UI state
  buildMode: string | null; // building typeId to build
  detailsModalBuildingId: string | null; // placedBuilding id
}
