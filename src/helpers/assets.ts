export const ASSET_KEYS = {
    ground: 'ground',
    ground2: 'ground-2',
    base: 'base',
    star: 'star',
    bomb: 'bomb',
    cube: 'cube',
    emptyCube: 'empty-cube',
    emptyCube2: 'empty-cube-2',
    dude: 'dude',
    heart: 'heart',
    emptyHeart: 'empty-heart',
    collectible: 'prop',
    collectible2: 'prop-2',
    collectible3: 'prop-3',
    christmas_tree: 'christmas-tree',
    igloo: 'igloo',
    cloud: 'cloud',
    cloud2: 'cloud-2',
    cloud3: 'cloud-3',
    endWorld: 'end-world',
    endWorldEn: 'end-world-en',
    ufficioFront: 'ufficio-front',
    ufficioBack: 'ufficio-back',
    gingerHouse: 'ginger-house',
    gingerHouse2: 'ginger-house-2',
} as const;

export type AssetKey = keyof typeof ASSET_KEYS;

export function characterPortraitSrc(name: string) {
    return `/assets/characters/${name}/${name.toLowerCase()}-front.png`;
}

export function characterPolaroidSrc(name: string) {
    return `/assets/characters/${name}/${name.toLowerCase()}-polaroid.png`;
}

export const ASSET_PATHS = {
    ground: '/platforms/platform_01.png',
    ground2: '/platforms/platform_02.png',
    base: '/platforms/terreno_03.png',
    star: '/game-components/star.png',
    bomb: '/game-components/palla.png',
    cube: '/cubes/cube.png',
    emptyCube: '/cubes/cubo_nudo.png',
    emptyCube2: '/cubes/cubo.png',
    heart: '/assets/overlay-elements/heart.png',
    emptyHeart: '/assets/overlay-elements/empty-heart.png',
    collectible: '/game-components/props/prop.png',
    collectible2: '/game-components/props/prop-2.png',
    collectible3: '/game-components/props/prop-3.png',
    christmas_tree:'/bg-elements/christmas-tree.png',
    igloo: '/bg-elements/igloo.png',
    cloud: '/bg-elements/cloud.png',
    cloud2: '/bg-elements/cloud-2.png',
    cloud3: '/bg-elements/cloud-3.png',
    endWorld: '/bg-elements/fine-mondo.png',
    endWorldEn: '/bg-elements/fine-mondo-en.png',
    ufficioFront: '/bg-elements/ufficio-front.png',
    ufficioBack: '/bg-elements/ufficio-back.png',
    gingerHouse: '/bg-elements/ginger-house.png',
    gingerHouse2: '/bg-elements/ginger-house-2.png',
} as const satisfies Record<Exclude<AssetKey, 'dude'>, string>;