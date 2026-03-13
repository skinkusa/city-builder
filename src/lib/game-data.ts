import type { BuildingDefinition, ResourceNode, ResourceNodeType } from './game-types';

export const BUILDING_DEFINITIONS: BuildingDefinition[] = [
  {
    id: 'castle',
    name: 'Castle',
    description: 'The heart of your city. Generates gold.',
    cost: { wood: 0, stone: 0, bronze: 0, gold: 0 },
    production: { gold: 1 },
    upgrades: [
      {
        cost: { wood: 200, stone: 200, bronze: 50, gold: 0 },
        production: { gold: 2 },
      },
      {
        cost: { wood: 500, stone: 500, bronze: 100, gold: 0 },
        production: { gold: 5 },
      },
    ],
  },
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
  {
    id: 'gold-mine',
    name: 'Gold Mine',
    description: 'Extracts precious gold from the earth.',
    cost: { wood: 300, stone: 250, bronze: 50, gold: 0 },
    production: { gold: 1 },
    upgrades: [
        {
            cost: { wood: 600, stone: 500, bronze: 100, gold: 0 },
            production: { gold: 2 },
        },
        {
            cost: { wood: 1200, stone: 1000, bronze: 200, gold: 0 },
            production: { gold: 5 },
        }
    ]
  },
];

export const MAP_WIDTH = 60;
export const MAP_HEIGHT = 40;
export const DAYS_PER_SEASON = 10;

// A simple pseudo-random number generator to ensure consistent resource placement
function mulberry32(a: number) {
  return function() {
    var t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

const seededRandom = mulberry32(1337); // Use a fixed seed for predictability

const generateResourceNodes = (): ResourceNode[] => {
    const nodes: ResourceNode[] = [];
    const positions = new Set<string>();

    const generate = (type: ResourceNodeType, count: number) => {
        for (let i = 0; i < count; i++) {
            let x, y, pos;
            do {
                x = Math.floor(seededRandom() * MAP_WIDTH);
                y = Math.floor(seededRandom() * MAP_HEIGHT);
                pos = `${x},${y}`;
            } while (positions.has(pos));
            
            positions.add(pos);
            nodes.push({ id: `${type}-${i}`, type, x, y });
        }
    }

    generate('tree', 40);
    generate('stone-deposit', 20);
    generate('gold-deposit', 10);

    return nodes;
}

export const INITIAL_RESOURCE_NODES: ResourceNode[] = generateResourceNodes();
