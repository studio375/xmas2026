import type { AssetKey } from './assets';

interface PositionedElement {
    x: number;
    y: number;
    key: AssetKey;
    depth?: number;
}

const CUBE_SIZE = 70;

//x=0 -> sx
//y=0 -> in linea col pavimento
export const GAME_POSITIONS = {
    floorTiles: 29,
    platforms: [
        { x: 650, y: 180, key: 'ground2' },
        { x: 1600, y: 180, key: 'ground' },
        { x: 2600, y: 200, key: 'ground2' },
        { x: 3370, y: 180, key: 'ground2' },
        { x: 4400, y: 180, key: 'ground' },
        { x: 5000, y: 240, key: 'ground2' },
        { x: 5850, y: 180, key: 'ground2' },
        { x: 6700, y: 260, key: 'ground' },
        { x: 7400, y: 180, key: 'ground2' },
        { x: 8350, y: 280, key: 'ground2' },
        { x: 9200, y: 400, key: 'ground' },
        { x: 9900, y: 240, key: 'ground2' },
        { x: 10800, y: 180, key: 'ground2' },
    ],

    cubes: [
        { x: 150, y: 200, hasProp: false },
        { x: 150 + CUBE_SIZE, y: 200, hasProp: true },
        { x: 150 + CUBE_SIZE * 2, y: 200, hasProp: false },
        
        { x: 800, y: 430, hasProp: true },
        
        { x: 1200, y: 430, hasProp: false },
        { x: 1200 + CUBE_SIZE, y: 430, hasProp: true },
        
        { x: 1650, y: 430, hasProp: true },
        { x: 1650 + CUBE_SIZE, y: 430, hasProp: true },
        
        { x: 2200, y: 200, hasProp: false },
        { x: 2200 + CUBE_SIZE, y: 200, hasProp: true },
        { x: 2200 + CUBE_SIZE * 2, y: 200, hasProp: false },

        { x: 3500, y: 430, hasProp: true },
        { x: 3500 + CUBE_SIZE, y: 430, hasProp: true },
        { x: 3500 + CUBE_SIZE * 2, y: 430, hasProp: false },
        
        { x: 4050, y: 200, hasProp: false },
        { x: 4050 + CUBE_SIZE, y: 200, hasProp: false },
        { x: 4050 + CUBE_SIZE * 2, y: 200, hasProp: false },

        { x: 4500 + CUBE_SIZE, y: 430, hasProp: true },

        { x: 4500, y: 430, hasProp: true },
        { x: 5130, y: 490, hasProp: true },
        { x: 5130 + CUBE_SIZE, y: 490, hasProp: false },
        { x: 5130 + CUBE_SIZE * 2, y: 490, hasProp: true },

        { x: 5980, y: 430, hasProp: false },
        { x: 5980 + CUBE_SIZE, y: 430, hasProp: true },
        { x: 5980 + CUBE_SIZE * 2, y: 430, hasProp: false },
        { x: 6720, y: 510, hasProp: true },

        { x: 7250, y: CUBE_SIZE, hasProp: false },
        { x: 7250 + CUBE_SIZE, y: CUBE_SIZE, hasProp: false },
        { x: 7250 + CUBE_SIZE, y: CUBE_SIZE * 2, hasProp: false },
        { x: 7500, y: 430, hasProp: true },
        { x: 8500, y: 530, hasProp: true },
        { x: 8500 + CUBE_SIZE, y: 530, hasProp: false },
        { x: 8500 + CUBE_SIZE * 2, y: 530, hasProp: true },
        { x: 9250, y: 650, hasProp: true },
        { x: 9250 + CUBE_SIZE, y: 650, hasProp: true },

        { x: 9720, y: CUBE_SIZE, hasProp: false },
        { x: 9720 + CUBE_SIZE, y: CUBE_SIZE, hasProp: false },
        { x: 9720 + CUBE_SIZE, y: CUBE_SIZE * 2, hasProp: false },
        { x: 10050, y: 490, hasProp: true },
        { x: 10050 + CUBE_SIZE, y: 490, hasProp: false },
        { x: 10050 + CUBE_SIZE * 2, y: 490, hasProp: true },

        { x: 10850, y: 430, hasProp: true },
        { x: 10850 + CUBE_SIZE, y: 430, hasProp: true },
        { x: 11170, y: 430, hasProp: false },
        { x: 11170 + CUBE_SIZE, y: 430, hasProp: true },
        { x: 11170 + CUBE_SIZE * 2, y: 430, hasProp: false },
        
    ],

    untouchableElements: [
        // {x:0, y:0, key: 'ufficioBack'},
        // {x:0, y:0, key: 'ufficioFront', depth: 1},
        {x:3000, y:0, key: 'gingerHouse', depth: -1},
        {x:4840, y:0, key: 'igloo'},
        {x:9060, y:0, key: 'christmas_tree'},
        {x:11070, y:0, key: 'igloo'},
    ]
} satisfies {
    floorTiles: number;
    platforms: PositionedElement[];
    cubes: { x: number; y: number; hasProp: boolean }[];
    untouchableElements: PositionedElement[];
};