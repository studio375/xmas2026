import { ASSET_KEYS } from '@/helpers/assets';
import { GAME_POSITIONS, type ScenePositions } from '@/helpers/objectsPosition';
import { Physics } from 'phaser';
import { GAME_CONFIG } from '@/helpers/gameConfig';

export class FloorAndPlatforms
{
    floor: Phaser.Physics.Arcade.StaticGroup;
    platforms: Phaser.Physics.Arcade.StaticGroup;

    constructor(private scene: Phaser.Scene, private positions: ScenePositions = GAME_POSITIONS.mainGame) {}

    create()
    {
        this.floor = this.scene.physics.add.staticGroup();
        this.platforms = this.scene.physics.add.staticGroup();
        this.createFloor();
        this.createPlatforms();
    }

    // Ricrea gli elementi negli stessi gruppi, così i collider già creati restano validi.
    setPositions(positions: ScenePositions)
    {
        this.positions = positions;
        this.floor.clear(true, true);
        this.platforms.clear(true, true);
        this.createFloor();
        this.createPlatforms();
    }

    private createFloor()
    {
        const floorWidth = this.scene.textures.get(ASSET_KEYS.base).get().width;
        this.floor.createMultiple({
            key: ASSET_KEYS.base,
            repeat: this.positions.floorTiles - 1,
            setXY: {
                x: this.positions.floorX ?? 0,
                y: this.scene.registry.get('floor-start'),
                stepX: floorWidth
            },
            setScale: { x: 1, y: 1 },
            setOrigin: { x: 0, y: 0 }
        });
        this.floor.refresh();
    }

    private createPlatforms()
    {
        this.positions.platforms.forEach(element => {
            this.platforms.create(element.x, this.scene.registry.get('floor-start')-element.y, ASSET_KEYS[element.key]).setOrigin(0,1).setScale(GAME_CONFIG.defaultScale).setAlpha(element.alpha ?? 1).refreshBody();
        });
    }

    getTotalWidth(group: Phaser.Physics.Arcade.StaticGroup): number
    {
        let total = 0;
        group.children.forEach(elem => {
            if (elem instanceof Physics.Arcade.Sprite) total += elem.displayWidth;
            return true;
        });
        return total;
    }
}
