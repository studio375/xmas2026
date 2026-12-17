import { Scene, Cameras, Display, Physics } from 'phaser';
import { EventBus } from '../EventBus';
import { Character } from '@/helpers/it/gameData';
import { FloorAndPlatforms } from '../entities/FloorAndPlatforms';
import { PlayerController } from '../entities/PlayerController';
import { LivesManager } from '../entities/LivesManager';
import { BombManager } from '../entities/BombManager';
import { StarManager } from '../entities/StarManager';
import { CubeManager } from '../entities/CubeManager';
import { ASSET_KEYS, ASSET_PATHS } from '@/helpers/assets';
import { GAME_CONFIG } from '@/helpers/gameConfig';
import { CollectibleManager } from '../entities/CollectibleManager';
import { UntouchableElements } from '../entities/UntouchableElements';
import { useStore } from '@/store/useStore';
import { VirtualJoystick } from '../VirtualJoystick';
import { EnemiesManager } from '../entities/EnemiesManager';
import { fadeInScene, fadeToScene } from './transition';

export class Game extends Scene
{
    selectedPlayerObject: Character;
    camera: Cameras.Scene2D.Camera;

    score = 0;
    scoreText: Phaser.GameObjects.Text;
    gameOver = false;
    playerHitted = false;

    floorAndPlatforms: FloorAndPlatforms;
    playerController: PlayerController;
    private joystick?: VirtualJoystick;
    livesManager: LivesManager;
    bombManager: BombManager;
    starManager: StarManager;
    cubeManager: CubeManager;
    collectibleManager: CollectibleManager;
    untouchableElements:UntouchableElements;
    enemiesManager: EnemiesManager;
    coords:any;
    sky: Phaser.GameObjects.Graphics;
    isMainGame: boolean;


    constructor ()
    {
        super('Game'); // nome della scena
    }

    // fase prima del preload, dove al caricamento posso passare dei dati
    init(data: { selectedPlayerObject: Character|null, isMainGame?: boolean })
    {
        if(data.selectedPlayerObject){
            this.selectedPlayerObject = data.selectedPlayerObject;
            this.gameOver = false;
            this.playerHitted = false;
            this.isMainGame = data.isMainGame ?? true;
        }
    }

    preload ()
    {
        this.cameras.main.setBackgroundColor('#000000');

        //cancello dalla memoria tutte le animazioni e lo sprite del personaggio precedente (se c'è)
        ['left', 'right', 'turn', 'down'].forEach(key => {
            if (this.anims.exists(key)) this.anims.remove(key);
        });
        if (this.textures.exists(ASSET_KEYS.dude)) this.textures.remove(ASSET_KEYS.dude);

        this.load.setPath('assets');
        const imageKeys = Object.keys(ASSET_KEYS) as (keyof typeof ASSET_KEYS)[];
        imageKeys.forEach(key => {
            if (key === 'dude') return;
            var path = ASSET_PATHS[key];
            if (!this.textures.exists(ASSET_KEYS[key]) && path && !path.includes('overlay-elements')) 
                this.load.image(ASSET_KEYS[key], path);
        });
        var spriteImg = (this.isMainGame)?'sprite':'babbo';
        var frameWidth = (this.selectedPlayerObject.frameWidth)?this.selectedPlayerObject.frameWidth:98;
        var frameHeight = (this.selectedPlayerObject.frameHeight)?this.selectedPlayerObject.frameHeight:190;
        if(!this.isMainGame){
            frameWidth = 206;
            frameHeight = 199;
        }
        this.load.spritesheet(
            ASSET_KEYS.dude,
            `/characters/${this.selectedPlayerObject.name}/${(this.selectedPlayerObject.name).toLowerCase()}-${spriteImg}.png`,
            {
                frameWidth,
                frameHeight
            }
        );

        this.load.spritesheet(
            'enemy',
            `/characters/Enemy/enemy-sprite.png`,
            {
                frameWidth: 102,
                frameHeight: 146
            }
        );
    }

    create ()
    {
        fadeInScene(this);

        var start = this.sys.scale.height - this.textures.get(ASSET_KEYS.base).getSourceImage().height;
        this.registry.set('floor-start', start);

        this.camera = this.cameras.main;

        // pavimento e piattaforme
        this.floorAndPlatforms = new FloorAndPlatforms(this);
        this.floorAndPlatforms.create();
        const worldWidth = this.floorAndPlatforms.getTotalWidth(this.floorAndPlatforms.floor);
        this.physics.world.setBounds(0, -this.sys.scale.height+300, worldWidth+200, this.sys.scale.height * 2);
        this.registry.set('world-width', worldWidth);

        //elementi di sfondo
        this.untouchableElements = new UntouchableElements(this);
        this.untouchableElements.create();
        
        // omino
        this.playerController = new PlayerController(this, this.selectedPlayerObject, this.game, this.gameOverFunc, this.isMainGame);
        this.playerController.create();

        //nemico
        if(this.isMainGame){
            this.enemiesManager = new EnemiesManager(this, this.game);
            this.enemiesManager.create();
        }

        // camera
        if(this.isMainGame){
            this.camera.setBounds(0, -this.sys.scale.height, worldWidth+200, this.sys.scale.height*2, true);
            this.camera.startFollow(this.playerController.sprite, true, 1, 0.05);
        }

        // stelle
        this.starManager = new StarManager(
            this,
            () => {
                this.bombManager.registerCollection();
                if(this.starManager.score == 3){
                    this.livesManager.livesCounter+=1;
                    EventBus.emit('update-lives', this.livesManager.livesCounter)
                    this.starManager.score = 0;
                }
            },
        );
        this.starManager.create();

        //collezionabili
        this.collectibleManager = new CollectibleManager(
            this,
            () => {
                this.game.pause();
                this.playerController.sprite.anims.play('turn');
                EventBus.emit('show-clue', this);
            },
            () => {this.bombManager.registerCollection();}
        );
        this.collectibleManager.create();

        // lives
        this.livesManager = new LivesManager(this);

        // bombe
        if(this.isMainGame){
            const difficulty = useStore.getState().difficulty;
            this.bombManager = new BombManager(this, this.playerController.sprite, GAME_CONFIG.bombEveryX[difficulty]);
            this.bombManager.create();
        }

        // cubo
        if(this.isMainGame){
            this.cubeManager = new CubeManager(this, this.collectibleManager);
            this.cubeManager.create(this.playerController.sprite);
        }

        // colliders
        if(this.isMainGame){ //elementi per cui prevedere un collider solo quando siamo nel gioco principale
            this.physics.add.collider(this.bombManager.bombs, this.floorAndPlatforms.platforms); // bomba - piattaforma
            this.physics.add.collider(this.bombManager.bombs, this.floorAndPlatforms.floor); // bomba - pavimento
            this.physics.add.collider(this.bombManager.bombs, this.cubeManager.cubes); // bomba - cubo
            this.physics.add.collider(this.cubeManager.cubes, this.playerController.sprite); // cubo - player
            this.physics.add.collider(this.starManager.stars, this.floorAndPlatforms.platforms); // stella - piattaforma
            this.physics.add.collider(this.starManager.stars, this.floorAndPlatforms.floor); // stella - pavimento
            this.physics.add.collider(this.starManager.stars, this.cubeManager.cubes); // stella - cubo
            this.physics.add.collider(this.collectibleManager.collectibles, this.floorAndPlatforms.platforms);
            this.physics.add.collider(this.collectibleManager.collectibles, this.floorAndPlatforms.floor);
            this.physics.add.collider(this.collectibleManager.collectibles, this.cubeManager.cubes);
            this.physics.add.collider(this.enemiesManager.enemies.map(enemyObj => enemyObj.sprite), this.floorAndPlatforms.floor); // nemico - pavimento
        }
        this.physics.add.collider(this.playerController.sprite, this.floorAndPlatforms.platforms); // player - piattaforma
        this.physics.add.collider(this.floorAndPlatforms.floor, this.playerController.sprite); // player - pavimenti
        

        // overlaps
        if(this.isMainGame){
            this.physics.add.overlap(
                this.playerController.sprite,
                this.bombManager.bombs,
                () => this.hitBomb(),
                undefined,
                this
            ); // bomba - player
            this.physics.add.overlap(
                this.playerController.sprite,
                this.starManager.stars,
                (_player, star) => {
                    if (!this.gameOver && star instanceof Physics.Arcade.Sprite) this.starManager.collect(star);
                },
                undefined,
                this
            ); // stella - player
            this.physics.add.overlap(
                this.playerController.sprite,
                this.collectibleManager.collectibles,
                (_player, collectible) => {
                    if (!this.gameOver && collectible instanceof Physics.Arcade.Sprite) this.collectibleManager.collect(collectible);
                },
                undefined,
                this
            ); // collezionabile - player
            this.physics.add.overlap(
                this.playerController.sprite,
                this.enemiesManager.enemies.map(enemyObj => enemyObj.sprite),
                () => this.hitBomb(),
                undefined,
                this
            ); // enemy - player
        }
        


        //HELPER
        // const { height } = this.scale;

        // // Griglia da 100px (usa 50 o 10 per più precisione)
        // this.add.grid(worldWidth / 2, height / 2, worldWidth, height, 100, 100, 0x000000, 0, 0xffffff, 0.2)
        // .setDepth(1000);

        // this.coords = this.add.text(10, 10, '', { fontSize: '16px', color: '#0f0', backgroundColor: '#000' })
        // .setScrollFactor(0)
        // .setDepth(1001);
    
        // this.input.on('pointermove', (p) => {
        // this.coords.setText(`x: ${Math.round(p.worldX)}  y: ${Math.round(p.worldY)}`);
        // });
        //END HELPER

        this.dynamicBg();
        const touch = window.matchMedia('(pointer: coarse)');
        const setupJoystick = () => {
            this.joystick?.destroy();
            this.joystick = undefined;
            if (touch.matches && this.playerController.startMove && !this.gameOver) {
                const parent = this.game.canvas.parentElement;
                if (!parent) throw new Error('Canvas senza contenitore per i controlli touch.');
                this.joystick = new VirtualJoystick(parent);
                this.joystick.setVisible(!this.game.isPaused);
            }
            this.playerController.touchKeys = this.joystick?.createCursorKeys();
        };
        const handleCloseKeysTutorial = () => {
            this.bombManager.addBomb(true);
            this.playerController.startMove = true;
            setupJoystick();
        };
        const hideJoystick = () => this.joystick?.setVisible(false);
        const resumeJoystick = () => this.joystick?.setVisible(!this.gameOver && !this.game.isPaused);
        this.game.events.on('pause', hideJoystick);
        this.game.events.on('resume', resumeJoystick);
        const handleEndWorld = () => {
            this.gameOverFunc();
        };
        const handleChooseGuilty = () => fadeToScene(this, 'FirstScene', { animateCharacters: false });
        // Ricomincia: si torna alla schermata iniziale, che ha la FirstScene come sfondo.
        const handleResetGame = () => fadeToScene(this, 'FirstScene');
        if (this.isMainGame) {
            touch.addEventListener('change', setupJoystick);
            EventBus.once('close-keys-tutorial', handleCloseKeysTutorial);
            EventBus.on('choose-guilty', handleChooseGuilty);
        }
        EventBus.on('end-world', handleEndWorld);
        EventBus.on('reset-game', handleResetGame);
        const cleanup = () => {
            touch.removeEventListener('change', setupJoystick);
            this.joystick?.destroy();
            this.joystick = undefined;
            this.game.events.off('pause', hideJoystick);
            this.game.events.off('resume', resumeJoystick);
            EventBus.removeListener('close-keys-tutorial', handleCloseKeysTutorial);
            EventBus.removeListener('choose-guilty', handleChooseGuilty);
            EventBus.removeListener('end-world', handleEndWorld);
            EventBus.removeListener('reset-game', handleResetGame);
            this.events.off('shutdown', cleanup);
            this.events.off('destroy', cleanup);
        };
        this.events.once('shutdown', cleanup);
        this.events.once('destroy', cleanup);
        EventBus.emit('current-scene-ready', this);
    }

    update()
    {
        if (!this.gameOver){
            this.playerController.update();
            if(this.isMainGame)this.enemiesManager.update();
        }
    }

    hitBomb()
    {
        if (this.playerHitted || this.gameOver) return;

        const player = this.playerController.sprite;
        player.setTint(0xff0000);
        this.playerHitted = true;

        const isGameOver = this.livesManager.loseLife();
        if (isGameOver)
        {
            EventBus.emit('game-over');
            this.gameOverFunc();
            return;
        }else if(this.livesManager.recoveredLives < GAME_CONFIG.maxRecoverableLives){
            EventBus.emit('hit-ball');
            for (let index = 1; index <= 3; index++) {
                var x = this.playerController.sprite.x+(300*index);
                if(x >= this.floorAndPlatforms.getTotalWidth(this.floorAndPlatforms.floor)){
                    x = this.playerController.sprite.x-(300*index);
                }
                if(this.playerController.sprite.x < 500){
                    x += 600;
                }
                this.starManager.spawnStarAt(x, (Math.random() - 0.4)*this.sys.scale.height);
            }
            this.livesManager.recoveredLives++;
            EventBus.emit('recovered-life', this.livesManager.recoveredLives);
        }

        this.time.delayedCall(GAME_CONFIG.hitInvulnerabilityMs, () => {
            player.clearTint();
            this.playerHitted = false;
        });
    }

    gameOverFunc()
    {
        this.physics.pause();
        this.playerController.sprite.setVelocity(0, 0);
        this.playerController.sprite.setTint(0xff0000);
        this.playerController.sprite.anims.play('turn');
        this.gameOver = true;
        this.joystick?.setVisible(false);
        EventBus.emit('game-over');
    }

    dynamicBg(){
        // sfondo dietro a tutto
        this.sky = this.add.graphics().setDepth(-1000).setScrollFactor(0);

        const day = { top: Display.Color.ValueToColor(0x4aa8ff), bottom: Display.Color.ValueToColor(0xbfe6ff) };
        const night = { top: Display.Color.ValueToColor(0x050a24), bottom: Display.Color.ValueToColor(0x1b2a5a) };

        const mix = (a: Display.Color, b: Display.Color, t: number) => {
            const c = Display.Color.Interpolate.ColorWithColor(
            a,
            b,
            100,
            t * 100
            );
            return Display.Color.GetColor(c.r, c.g, c.b);
        };

        // 0 = giorno, 1 = notte; va avanti e indietro all'infinito
        const state = {val:0};
        let lastTop = -1;
        let lastBottom = -1;
        let lastWidth = 0;
        let lastHeight = 0;
        const draw = () => {
            const t = state.val;
            const top = mix(day.top, night.top, t);
            const bottom = mix(day.bottom, night.bottom, t);

            if (top === lastTop && bottom === lastBottom && lastWidth === this.scale.width && lastHeight === this.scale.height) return;
            lastTop = top;
            lastBottom = bottom;
            lastWidth = this.scale.width;
            lastHeight = this.scale.height;
            this.sky.clear();
            this.sky.fillGradientStyle(top, top, bottom, bottom, 1);
            this.sky.fillRect(0, 0, this.scale.width, this.scale.height);
        };
        draw();
        this.tweens.add({
            targets: state,
            val: 1,
            duration: 25000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut',
            onUpdate: draw,
        });
    }
}
