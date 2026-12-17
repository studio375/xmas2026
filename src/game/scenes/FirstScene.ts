import { Scene, Cameras, Scale } from 'phaser';
import { EventBus } from '../EventBus';
import { Character, GAME_DATA } from '@/helpers/it/gameData';
import { FloorAndPlatforms } from '../entities/FloorAndPlatforms';
import { PlayerController } from '../entities/PlayerController';
import { CubeManager } from '../entities/CubeManager';
import { ASSET_KEYS, ASSET_PATHS } from '@/helpers/assets';
import { GAME_CONFIG } from '@/helpers/gameConfig';
import { CollectibleManager } from '../entities/CollectibleManager';
import { UntouchableElements } from '../entities/UntouchableElements';
import { fadeInScene, fadeRestartScene, fadeToScene } from './transition';
import { CharactersPresentation } from '../entities/charactersPresentation';
import { CUBE_SIZE } from '@/helpers/objectsPosition';
import { computeFirstSceneLayout, sameFirstSceneLayout, type FirstSceneLayout } from '@/helpers/firstSceneLayout';
import { measureSceneObstacles, SCENE_OBSTACLES_CHANGED } from '../sceneObstacles';

export class FirstScene extends Scene
{
    camera: Cameras.Scene2D.Camera;

    floorAndPlatforms: FloorAndPlatforms;
    playerController: PlayerController;
    cubeManager: CubeManager;
    untouchableElements:UntouchableElements;
    collectibleManager: CollectibleManager;
    sky: Phaser.GameObjects.Graphics;
    charactersPresentation: CharactersPresentation;
    animateCharacters: boolean;
    startScene: boolean = false;
    private layout: FirstSceneLayout;
    private layoutDirty = false;
    private cloudsWidth = 0;


    constructor ()
    {
        super('FirstScene'); // nome della scena
    }

    // fase prima del preload, dove al caricamento posso passare dei dati
    init(data: { animateCharacters?: boolean })
    {
        this.animateCharacters = data.animateCharacters ?? true;
    }

    preload ()
    {
        this.load.setPath('assets');

        //carico le immagini degli elementi di gioco (piattaforme, pavimento, ecc.)
        const imageKeys = Object.keys(ASSET_KEYS) as (keyof typeof ASSET_KEYS)[];
        imageKeys.forEach(key => {
            if (key === 'dude') return;
            var path = ASSET_PATHS[key];
            if (!this.textures.exists(ASSET_KEYS[key]) && path && !path.includes('overlay-elements')) 
                this.load.image(`${ASSET_KEYS[key]}`, path);
        });

        // carico gli sprite con tutti i personaggi
        GAME_DATA.characters.map((c, index) => {
            const frameWidth = c.frameWidth || 98;
            const frameHeight = c.frameHeight || 190;
            this.load.spritesheet(
                `intro-${index+1}`,
                `/characters/${c.name}/${(c.name).toLowerCase()}-sprite.png`,
                {
                    frameWidth: frameWidth,
                    frameHeight: frameHeight
                }
            );
        })
    }

    create ()
    {
        fadeInScene(this);
        var start = this.sys.scale.height - this.textures.get(ASSET_KEYS.base).getSourceImage().height;
        this.registry.set('floor-start', start);

        this.camera = this.cameras.main;

        // le posizioni dipendono dalla larghezza del canvas e dagli elementi HTML sopra la scena
        this.charactersPresentation = new CharactersPresentation(this);
        this.layout = this.computeLayout();
        this.layoutDirty = false;

        // pavimento e piattaforme
        this.floorAndPlatforms = new FloorAndPlatforms(this, this.layout.positions);
        this.floorAndPlatforms.create();
        this.updateWorldBounds();

        //elementi di sfondo
        this.untouchableElements = new UntouchableElements(this, this.layout.positions);
        this.untouchableElements.create();
        this.cloudsWidth = this.registry.get('world-width');
        

        //characters presentation
        this.charactersPresentation.create(this.layout.placements);
        this.time.delayedCall(2000, () => this.charactersPresentation.start());

        // collezionabili
        this.collectibleManager = new CollectibleManager(this, () => {}, () => {});
        this.collectibleManager.create();

        //cubi
        this.cubeManager = new CubeManager(this, this.collectibleManager, this.layout.positions);
        this.cubeManager.create();
        

        // colliders
        this.physics.add.collider(this.cubeManager.cubes, this.charactersPresentation.sprites.map(sprite => sprite)); // cubo - player
        this.physics.add.collider(this.charactersPresentation.sprites.map(sprite => sprite), this.floorAndPlatforms.platforms); // player - piattaforma
        this.physics.add.collider(this.floorAndPlatforms.floor, this.charactersPresentation.sprites.map(sprite => sprite)); // player - pavimenti

        //cielo di sfondo
        this.sky = this.add.graphics().setDepth(-1000).setScrollFactor(0);
        this.sky.setDepth(-1000);
        this.sky.setScrollFactor(0);
        this.drawSky();

        // ricalcolo il layout quando cambia il canvas o la posizione di logo e pulsanti
        const requestLayout = () => { this.layoutDirty = true; };
        this.scale.on(Scale.Events.RESIZE, requestLayout);
        EventBus.on(SCENE_OBSTACLES_CHANGED, requestLayout);
        

        // gestione cambio scena
        const handleChangeScene = (character: Character) => {
            fadeToScene(this, 'Game', { selectedPlayerObject: character, isMainGame: true });
        };
        const handleRevealGuilty = (guilty: Character) => {
            fadeToScene(this, 'Game', { selectedPlayerObject: guilty, isMainGame: false });
        };
        // Ricomincia durante la scelta del colpevole: si riparte con l'entrata dei personaggi.
        const handleResetGame = () => fadeRestartScene(this);
        EventBus.on('change-scene', handleChangeScene);
        EventBus.on('reaveal-guilty', handleRevealGuilty);
        EventBus.on('reset-game', handleResetGame);
        const cleanup = () => {
            EventBus.removeListener('change-scene', handleChangeScene);
            EventBus.removeListener('reaveal-guilty', handleRevealGuilty);
            EventBus.removeListener('reset-game', handleResetGame);
            EventBus.removeListener(SCENE_OBSTACLES_CHANGED, requestLayout);
            this.scale.off(Scale.Events.RESIZE, requestLayout);
            this.events.off('shutdown', cleanup);
            this.events.off('destroy', cleanup);
        };
        this.events.once('shutdown', cleanup);
        this.events.once('destroy', cleanup);
        EventBus.emit('first-scene-ready', this);

        EventBus.on('loading-page-skipped', () => {this.startScene = true;})
    }

    update()
    {
        if (this.layoutDirty) {
            this.layoutDirty = false;
            this.drawSky();
            const layout = this.computeLayout();
            if (!sameFirstSceneLayout(layout, this.layout)) this.applyLayout(layout);
        }

        if(this.animateCharacters && this.startScene)
            this.charactersPresentation.update();
    }

    private computeLayout(): FirstSceneLayout
    {
        const { width, height } = this.scale;
        const scale = GAME_CONFIG.defaultScale;
        const platform = this.textures.get(ASSET_KEYS.ground2).getSourceImage();
        const tree = this.textures.get(ASSET_KEYS.christmas_tree).getSourceImage();
        return computeFirstSceneLayout({
            width,
            floorStart: this.registry.get('floor-start'),
            obstacles: measureSceneObstacles(this.game.canvas, width, height),
            characters: this.charactersPresentation.getLayoutCharacters(),
            sizes: {
                floorTile: this.textures.get(ASSET_KEYS.base).getSourceImage().width,
                platformWidth: platform.width * scale,
                platformHeight: platform.height * scale,
                cube: this.textures.get(ASSET_KEYS.cube).getSourceImage().width * scale,
                cubeStep: CUBE_SIZE,
                treeWidth: tree.width * scale,
                treeHeight: tree.height * scale,
            },
        });
    }

    private applyLayout(layout: FirstSceneLayout)
    {
        this.layout = layout;
        this.floorAndPlatforms.setPositions(layout.positions);
        this.cubeManager.setPositions(layout.positions);
        this.updateWorldBounds();
        // nuvole e fine mondo (a world-width - 100) vengono ricreati solo se lo schermo li raggiunge
        if (this.scale.width > this.cloudsWidth - 100) {
            this.untouchableElements.elements.destroy(true);
            this.untouchableElements = new UntouchableElements(this, layout.positions);
            this.untouchableElements.create();
            this.cloudsWidth = this.registry.get('world-width');
        } else {
            this.untouchableElements.setPositions(layout.positions);
        }
        this.charactersPresentation.setPlacements(layout.placements);
    }

    private updateWorldBounds()
    {
        const worldWidth = this.floorAndPlatforms.getTotalWidth(this.floorAndPlatforms.floor);
        this.physics.world.setBounds(0, -this.sys.scale.height+300, worldWidth+200, this.sys.scale.height * 2);
        this.registry.set('world-width', worldWidth);
    }

    private drawSky()
    {
        this.sky.clear();
        this.sky.fillGradientStyle(0x4aa8ff, 0x4aa8ff, 0xbfe6ff, 0xbfe6ff);
        this.sky.fillRect(0, 0, this.sys.scale.width, this.sys.scale.height);
    }

}
