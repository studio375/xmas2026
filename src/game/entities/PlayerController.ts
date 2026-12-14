import Phaser, {Input} from 'phaser';
import { Character } from '@/helpers/gameData';
import { ASSET_KEYS } from '@/helpers/assets';
import { GAME_CONFIG } from '@/helpers/gameConfig';
import { useStore } from '@/store/useStore';
import { EventBus } from '../EventBus';
import type { DirectionKeys } from '../VirtualJoystick';


export class PlayerController
{
    sprite: Phaser.Physics.Arcade.Sprite;
    cursors: Phaser.Types.Input.Keyboard.CursorKeys;
    keyA: Phaser.Input.Keyboard.Key;
    keyS: Phaser.Input.Keyboard.Key;
    keyD: Phaser.Input.Keyboard.Key;
    keyW: Phaser.Input.Keyboard.Key;
    touchKeys?: DirectionKeys;
    isMainGame = useStore.getState().gameStep == 'start';
    lastSceneAction: 'sneaky' | 'stopped' | 'startRun' = 'sneaky';
    startMove: boolean = false;

    constructor(private scene: Phaser.Scene, private character: Character, private game: Phaser.Game, private gameOverFunc: () => void) {}

    create()
    {
        var startJumpHeight = (this.isMainGame)?100:0;
        var startX = (this.isMainGame)?20:-200;
        this.sprite = this.scene.physics.add.sprite(startX, this.scene.registry.get('floor-start')-startJumpHeight, ASSET_KEYS.dude).setOrigin(0, 1);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setScale(GAME_CONFIG.defaultScale);
        this.sprite.setGravityY(GAME_CONFIG.playerGravityY);
        this.sprite.body?.updateFromGameObject();

        this.createAnimations();

        const keyboard = this.scene.input.keyboard;
        if (!keyboard) throw new Error('La tastiera deve essere abilitata per controllare il personaggio.');
        this.cursors = keyboard.createCursorKeys();
        this.keyA = keyboard.addKey(Input.Keyboard.KeyCodes.A);
        this.keyS = keyboard.addKey(Input.Keyboard.KeyCodes.S);
        this.keyD = keyboard.addKey(Input.Keyboard.KeyCodes.D);
        this.keyW = keyboard.addKey(Input.Keyboard.KeyCodes.W);

        if(!this.isMainGame){
            setTimeout(() => {
                this.lastSceneAction = 'stopped';
                setTimeout(() => {
                    this.lastSceneAction = 'startRun';
                }, 1000);
            }, 2000);
        }
    }

    private createAnimations()
    {
        if (this.scene.anims.exists('left')) return;

        if(this.isMainGame){
            this.scene.anims.create({
                key: 'left',
                frames: this.scene.anims.generateFrameNumbers(ASSET_KEYS.dude, { start: 1, end: 4 }),
                frameRate: 7,
                repeat: -1
            });
            this.scene.anims.create({
                key: 'down',
                frames: [{ key: ASSET_KEYS.dude, frame: 0 }],
                frameRate: 20,
            });
        }

        this.scene.anims.create({
            key: 'turn',
            frames: [{ key: ASSET_KEYS.dude, frame: (this.isMainGame)?5:0 }],
            frameRate: 7
        });

        this.scene.anims.create({
            key: 'right',
            frames: this.scene.anims.generateFrameNumbers(ASSET_KEYS.dude, { start: (this.isMainGame)?6:1, end: (this.isMainGame)?9:4 }),
            frameRate: 7,
            repeat: -1
        });
    }

    update()
    {
        var horizontalSpeed = GAME_CONFIG.playerSpeed;
        if(!this.isMainGame) horizontalSpeed += 200;
        if(this.isMainGame){
            if(!this.startMove){
                if (this.sprite.anims.currentAnim?.key !== 'turn') this.sprite.anims.play('turn');
                return;
            } 
            if (this.cursors.left.isDown || this.keyA.isDown || this.touchKeys?.left.isDown)
            {
                this.sprite.setVelocityX(-horizontalSpeed);
                this.sprite.anims.play('left', true);
            }
            else if (this.cursors.right.isDown || this.keyD.isDown || this.touchKeys?.right.isDown)
            {
                this.sprite.setVelocityX(horizontalSpeed);
                this.sprite.anims.play('right', true);
            }
            else if ((this.cursors.down.isDown || this.keyS.isDown || this.touchKeys?.down.isDown) && this.sprite.body && !this.sprite.body.blocked.down) {
                this.sprite.setVelocityX(0);
                this.sprite.setVelocityY(800);
                this.sprite.anims.play('down', true);
            }
            else
            {
                this.sprite.setVelocityX(0);
                if (this.sprite.anims.currentAnim?.key !== 'turn') this.sprite.anims.play('turn');
            }

            if ((this.cursors.up.isDown || this.cursors.space.isDown || this.keyW.isDown || this.touchKeys?.up.isDown) && this.sprite.body?.blocked.down)
            {
                this.sprite.setVelocityY(GAME_CONFIG.jumpVelocity);
                EventBus.emit('jump');
            }

            if(this.sprite.body && this.sprite.body?.position.y > this.scene.sys.scale.height) {
                EventBus.emit('end-world');
            }
        }else{
            if(this.lastSceneAction === 'sneaky'){
                this.sprite.setVelocityX(horizontalSpeed/4);
                this.sprite.anims.play('right', true);
            }
            if(this.lastSceneAction === 'stopped'){
                this.sprite.setVelocityX(0);
                this.sprite.anims.play('turn');
            }
            if(this.lastSceneAction === 'startRun'  ){
                this.sprite.setVelocityX(horizontalSpeed);
                this.sprite.anims.play('right', true);
            }

            if(!this.sprite.body) return;
            if(this.sprite?.body?.position.x > this.scene.scale.width) {
                this.lastSceneAction = 'stopped';
                this.game.pause();
                EventBus.emit('escape-done');
            }
        }
        
    }
}
