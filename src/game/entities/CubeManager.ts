import Phaser from 'phaser';
import { ASSET_KEYS } from '@/helpers/assets';
import { GAME_POSITIONS, type ScenePositions } from '@/helpers/objectsPosition';
import { CollectibleManager } from './CollectibleManager';
import { GAME_CONFIG } from '@/helpers/gameConfig';

const HIT_MARGIN = 8;

export class CubeManager
{
    cubes: Phaser.Physics.Arcade.StaticGroup;
    private hitZones: Phaser.Physics.Arcade.StaticGroup;
    private zoneCubes = new Map<unknown, Phaser.Physics.Arcade.Sprite>();

    constructor(private scene: Phaser.Scene, private CollectibleManager: CollectibleManager, private positions: ScenePositions = GAME_POSITIONS.mainGame) {}

    create(player?: Phaser.Physics.Arcade.Sprite)
    {
        this.cubes = this.scene.physics.add.staticGroup();
        this.hitZones = this.scene.physics.add.staticGroup();
        this.createCubes();

        if(player) {
            // Controlla prima della separazione fisica, senza modificare i flag di collisione del player.
            this.scene.physics.add.overlap(player, this.hitZones, undefined, (_player, zone) => {
                const cube = this.zoneCubes.get(zone);
                if (!cube) throw new Error('Zona di collisione senza cubo associato.');
                this.hit(player, cube);
                return false;
            });
        }
    }

    // Ricrea i cubi negli stessi gruppi, così i collider già creati restano validi.
    setPositions(positions: ScenePositions)
    {
        this.positions = positions;
        this.cubes.clear(true, true);
        this.hitZones.clear(true, true);
        this.zoneCubes.clear();
        this.createCubes();
    }

    private createCubes()
    {
        var floorStart = this.scene.registry.get('floor-start');
        this.positions.cubes.forEach(elem => {
            if(elem.hasProp) {
                const cube = this.cubes.create(elem.x, floorStart - elem.y, ASSET_KEYS.cube)
                    .setOrigin(0,1).setScale(GAME_CONFIG.defaultScale).refreshBody().setData('has-prop', true) as Phaser.Physics.Arcade.Sprite;
                const body = cube.body as Phaser.Physics.Arcade.StaticBody;
                const zone = this.scene.add.zone(body.center.x, body.bottom, body.width + HIT_MARGIN * 2, HIT_MARGIN * 2);
                this.hitZones.add(zone);
                this.zoneCubes.set(zone, cube);
            }
            else{
                this.cubes.create(elem.x, floorStart - elem.y, ASSET_KEYS.emptyCube2).setOrigin(0,1).setScale(GAME_CONFIG.defaultScale).setAlpha(elem.alpha ?? 1).refreshBody();
            }
        });
    }

    hit(player: Phaser.Physics.Arcade.Sprite, cube: Phaser.Physics.Arcade.Sprite)
    {
        const playerBody = player.body as Phaser.Physics.Arcade.Body;
        const cubeBody = cube.body as Phaser.Physics.Arcade.StaticBody;

        if (playerBody.velocity.y < 0 && playerBody.top >= cubeBody.bottom - HIT_MARGIN &&
            playerBody.bottom > cubeBody.bottom && cube.getData('has-prop') === true)
        {
            const centerX = playerBody.center.x;
            // Un cubo vicino non si apre se il player è centrato sotto un altro cubo.
            if ((centerX < cubeBody.left - HIT_MARGIN || centerX > cubeBody.right + HIT_MARGIN) &&
                this.cubes.getChildren().some(other => {
                    if (other === cube) return false;
                    const otherBody = other.body as Phaser.Physics.Arcade.StaticBody;
                    return Math.abs(otherBody.bottom - cubeBody.bottom) < HIT_MARGIN &&
                        centerX >= otherBody.left && centerX <= otherBody.right;
                })) return;

            const y = cubeBody.top;
            const x = cubeBody.left;
            cube.setData('has-prop', false);
            cube.setTexture(ASSET_KEYS.emptyCube);
            this.CollectibleManager.spawnCollectibleAt(x + cubeBody.halfWidth, y - cubeBody.height - 50);
        }
    }

    // pickRandomEmptyTexture(){
    //     var possibleTextures
    // }
}
