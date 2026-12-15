import Phaser, {Input} from 'phaser';
import { GAME_CONFIG } from '@/helpers/gameConfig';
import { useStore } from '@/store/useStore';


export class EnemiesManager
{
    enemies: {sprite: Phaser.Physics.Arcade.Sprite, moveLeft:boolean }[];
    lastSceneAction: 'sneaky' | 'stopped' | 'startRun' = 'sneaky';
    moveLeft: boolean = true;
    worldWidth: number = this.scene.registry.get('world-width');

    constructor(private scene: Phaser.Scene, private game: Phaser.Game) {}

    create()
    {
        this.enemies = [];
        for (let index = 1; index < 4; index++) {
            const enemy = this.scene.physics.add.sprite(this.worldWidth / index, this.scene.registry.get('floor-start'), 'enemy').setOrigin(0, 1);
            this.enemies.push({sprite: enemy, moveLeft:true});
        }
        
        this.enemies.forEach(enemyObj => {
            const enemy = enemyObj.sprite;
            enemy.setCollideWorldBounds(true);
            enemy.setScale(GAME_CONFIG.defaultScale);
            enemy.setGravityY(GAME_CONFIG.playerGravityY);
            enemy.body?.updateFromGameObject();
        });
        this.createAnimations();
    }

    private createAnimations()
    {
        this.scene.anims.create({
            key: 'leftEnemy',
            frames: this.scene.anims.generateFrameNumbers('enemy', { start: 0, end: 3 }),
            frameRate: 10
        });

        this.scene.anims.create({
            key: 'turnEnemy',
            frames: [{ key: 'enemy', frame: 4 }],
            frameRate: 7
        });

        this.scene.anims.create({
            key: 'rightEnemy',
            frames: this.scene.anims.generateFrameNumbers('enemy', { start: 5, end: 8 }),
            frameRate: 10
        });
    }

    update()
    {
        var horizontalSpeed = GAME_CONFIG.playerSpeed;
        this.enemies.forEach(enemyObj => {
            const enemy = enemyObj.sprite;
            if(enemyObj.moveLeft) {
                enemy.setVelocityX(-horizontalSpeed);
                enemy.anims.play('leftEnemy', true);
                if(enemy.x <= 20) {
                    enemyObj.moveLeft = false;
                }
            } else {
                enemy.setVelocityX(horizontalSpeed);
                enemy.anims.play('rightEnemy', true);
                if(enemy.x >= this.worldWidth-100) {
                    enemyObj.moveLeft = true;
                }
            }
        });
    }
}
