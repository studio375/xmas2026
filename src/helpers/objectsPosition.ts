import type { AssetKey } from './assets';

interface PositionedElement {
    x: number;
    y: number;
    key: AssetKey;
    depth?: number;
    alpha?: number;
}

export interface ScenePositions {
    floorX?: number;
    floorTiles: number;
    platforms: PositionedElement[];
    cubes: { x: number; y: number; hasProp: boolean, alpha?: number }[];
    untouchableElements: PositionedElement[];
}

export const CUBE_SIZE = 70;
const minX = 1000;

//x=0 -> sx
//y=0 -> in linea col pavimento
export const GAME_POSITIONS = {
    mainGame: {
        floorTiles: 32,
        platforms: [
            //piattaforma invisibile per rendere coerenti i rimbalzi con la casa
            { x: -30, y: 200, key: 'ground2', alpha: 0 },

            { x: minX + 650, y: 180, key: 'ground2' },
            { x: minX + 1600, y: 180, key: 'ground' },
            { x: minX + 2600, y: 200, key: 'ground2' },
            { x: minX + 3370, y: 180, key: 'ground2' },
            { x: minX + 4400, y: 180, key: 'ground' },
            { x: minX + 5000, y: 240, key: 'ground2' },
            { x: minX + 5850, y: 180, key: 'ground2' },
            { x: minX + 6700, y: 260, key: 'ground' },
            { x: minX + 7400, y: 180, key: 'ground2' },
            { x: minX + 8350, y: 280, key: 'ground2' },
            { x: minX + 9200, y: 400, key: 'ground' },
            { x: minX + 9900, y: 240, key: 'ground2' },
            { x: minX + 10800, y: 180, key: 'ground2' },
        ],

        cubes: [
            //cubi invisibili per rendere coerenti i rimbalzi con la casa
            {x: 550, y: 200, hasProp: false, alpha: 0},
            {x: 550, y: CUBE_SIZE + 200, hasProp: false, alpha: 0},
            {x: 550, y: CUBE_SIZE * 2 + 200, hasProp: false, alpha: 0},
            {x: 550, y: CUBE_SIZE * 3 + 200, hasProp: false, alpha: 0},
            {x: 550, y: CUBE_SIZE * 4 + 200, hasProp: false, alpha: 0},
            {x: 550, y: CUBE_SIZE * 5 + 200, hasProp: false, alpha: 0},
            {x: 550, y: CUBE_SIZE * 6 + 200, hasProp: false, alpha: 0},
            {x: 550, y: CUBE_SIZE * 7 + 200, hasProp: false, alpha: 0},
            {x: 550, y: CUBE_SIZE * 8 + 200, hasProp: false, alpha: 0},
            
            { x: minX + 150, y: 200, hasProp: false },
            { x: minX + 150 + CUBE_SIZE, y: 200, hasProp: true },
            { x: minX + 150 + CUBE_SIZE * 2, y: 200, hasProp: false },
            
            { x: minX + 800, y: 430, hasProp: true },
            
            { x: minX + 1150, y: 430, hasProp: false },
            { x: minX + 1150 + CUBE_SIZE, y: 430, hasProp: true },
            
            { x: minX + 1650, y: 430, hasProp: true },
            { x: minX + 1650 + CUBE_SIZE, y: 430, hasProp: true },
            
            { x: minX + 2650, y: 450, hasProp: false },
            { x: minX + 2650 + CUBE_SIZE, y: 450, hasProp: true },
            { x: minX + 2650 + CUBE_SIZE * 2, y: 450, hasProp: false },

            { x: minX + 3500, y: 430, hasProp: true },
            { x: minX + 3500 + CUBE_SIZE, y: 430, hasProp: true },
            { x: minX + 3500 + CUBE_SIZE * 2, y: 430, hasProp: false },
            
            { x: minX + 4050, y: 300, hasProp: false },
            { x: minX + 4050 + CUBE_SIZE, y: 300, hasProp: false },
            { x: minX + 4050 + CUBE_SIZE * 2, y: 300, hasProp: false },

            { x: minX + 4500 + CUBE_SIZE, y: 430, hasProp: true },

            { x: minX + 4500, y: 430, hasProp: true },
            { x: minX + 5130, y: 490, hasProp: true },
            { x: minX + 5130 + CUBE_SIZE, y: 490, hasProp: false },
            { x: minX + 5130 + CUBE_SIZE * 2, y: 490, hasProp: true },

            { x: minX + 5980, y: 430, hasProp: false },
            { x: minX + 5980 + CUBE_SIZE, y: 430, hasProp: true },
            { x: minX + 5980 + CUBE_SIZE * 2, y: 430, hasProp: false },
            { x: minX + 6720, y: 510, hasProp: true },

            { x: minX + 7250, y: CUBE_SIZE, hasProp: false },
            { x: minX + 7250 + CUBE_SIZE, y: CUBE_SIZE, hasProp: false },
            { x: minX + 7250 + CUBE_SIZE, y: CUBE_SIZE * 2, hasProp: false },
            { x: minX + 7500, y: 430, hasProp: true },
            { x: minX + 8500, y: 530, hasProp: true },
            { x: minX + 8500 + CUBE_SIZE, y: 530, hasProp: false },
            { x: minX + 8500 + CUBE_SIZE * 2, y: 530, hasProp: true },
            { x: minX + 9250, y: 650, hasProp: true },
            { x: minX + 9250 + CUBE_SIZE, y: 650, hasProp: true },

            { x: minX + 9720, y: CUBE_SIZE, hasProp: false },
            { x: minX + 9720 + CUBE_SIZE, y: CUBE_SIZE, hasProp: false },
            { x: minX + 9720 + CUBE_SIZE, y: CUBE_SIZE * 2, hasProp: false },
            { x: minX + 10050, y: 490, hasProp: true },
            { x: minX + 10050 + CUBE_SIZE, y: 490, hasProp: false },
            { x: minX + 10050 + CUBE_SIZE * 2, y: 490, hasProp: true },

            { x: minX + 10850, y: 430, hasProp: true },
            { x: minX + 10850 + CUBE_SIZE, y: 430, hasProp: true },
            { x: minX + 11170, y: 430, hasProp: false },
            { x: minX + 11170 + CUBE_SIZE, y: 430, hasProp: true },
            { x: minX + 11170 + CUBE_SIZE * 2, y: 430, hasProp: false },
            
        ],

        untouchableElements: [
            {x:0, y:0, key: 'ufficioBack'},
            {x:0, y:0, key: 'ufficioFront', depth: 1},
            {x:3000, y:0, key: 'gingerHouse'},
            {x:4840, y:0, key: 'igloo'},
            {x:7300, y:0, key: 'gingerHouse2'},
            {x:9060, y:0, key: 'christmas_tree'},
            {x:11070, y:0, key: 'igloo'},
        ]
    }, 
    // Le posizioni della FirstScene dipendono dalla larghezza del canvas: vedi firstSceneLayout.ts.
} satisfies {
    mainGame: ScenePositions, 
};