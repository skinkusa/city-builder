import type { BuildingDefinition } from './game-types';

export const BUILDING_DEFINITIONS: BuildingDefinition[] = [
  {
    id: 'woodcutter',
    name: "Woodcutter's Hut",
    description: 'Gathers wood from the surrounding forests.',
    cost: { wood: 50, stone: 10, bronze: 0, gold: 0 },
    production: { wood: 5 },
    upgrades: [
      {
        cost: { wood: 100, stone: 25, bronze: 0, gold: 0 },
        production: { wood: 10 },
      },
      {
        cost: { wood: 250, stone: 75, bronze: 10, gold: 0 },
        production: { wood: 25 },
      },
    ],
  },
  {
    id: 'quarry',
    name: 'Stone Quarry',
    description: 'Excavates stone from the earth.',
    cost: { wood: 100, stone: 0, bronze: 0, gold: 0 },
    production: { stone: 5 },
    upgrades: [
      {
        cost: { wood: 150, stone: 50, bronze: 0, gold: 0 },
        production: { stone: 10 },
      },
      {
        cost: { wood: 300, stone: 150, bronze: 20, gold: 0 },
        production: { stone: 25 },
      },
    ],
  },
  {
    id: 'house',
    name: 'Homestead',
    description: 'Provides shelter and increases population capacity.',
    cost: { wood: 80, stone: 20, bronze: 0, gold: 0 },
    upgrades: [
      { cost: { wood: 160, stone: 40, bronze: 0, gold: 0 } },
      { cost: { wood: 320, stone: 80, bronze: 10, gold: 0 } },
    ],
  },
  {
    id: 'bronze-mine',
    name: 'Bronze Mine',
    description: 'Mines valuable bronze ore.',
    cost: { wood: 200, stone: 150, bronze: 0, gold: 0 },
    production: { bronze: 1 },
    upgrades: [
        {
            cost: { wood: 400, stone: 300, bronze: 0, gold: 0 },
            production: { bronze: 2 },
        },
        {
            cost: { wood: 800, stone: 600, bronze: 0, gold: 50 },
            production: { bronze: 5 },
        }
    ]
  },
];

export const MAP_WIDTH = 20;
export const MAP_HEIGHT = 15;
export const DAYS_PER_SEASON = 10;
