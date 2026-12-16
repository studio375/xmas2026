import Phaser from 'phaser';
import { GAME_CONFIG } from '@/helpers/gameConfig';
import type { CharacterPlacement, LayoutCharacter } from '@/helpers/firstSceneLayout';
import { EventBus } from '../EventBus';

interface PresentationCharacter {
    id: number;
    start: LayoutCharacter['start'];
    top: boolean;
    groupIndex: number;
    arrive?: number;
    jumpX?: number;
    hasJumped?: boolean;
}

export class CharactersPresentation
{

    lastSceneAction: 'sneaky' | 'stopped' | 'startRun' = 'sneaky';
    startMove: boolean = false;
    sprites: Phaser.Physics.Arcade.Sprite[] = [];
    CHARACTERS_ADATA: PresentationCharacter[] = [
        {id: 1, start: 'left', top: true, groupIndex: 1}, //rams
        {id: 2, start: 'left', top: false, groupIndex: 1}, //sbobby
        {id: 3, start: 'right', top: true, groupIndex: 3}, //danny
        {id: 4, start: 'right', top: false, groupIndex: 1}, //cosmic
        {id: 5, start: 'right', top: true, groupIndex: 4}, //granita
        {id: 6, start: 'left', top: true, groupIndex: 2}, //mela
        {id: 7, start: 'left', top: false, groupIndex: 2}, //ale
        {id: 8, start: 'right', top: false, groupIndex: 2}, //elena
        {id: 9, start: 'left', top: false, groupIndex: 3} //cri
    ]
    

    constructor(private scene: Phaser.Scene) {}

    // Ingombro dei personaggi, necessario per calcolare il layout prima di crearli.
    getLayoutCharacters(): LayoutCharacter[]
    {
        return this.CHARACTERS_ADATA.map(({ id, start, top, groupIndex }) => {
            const frame = this.scene.textures.getFrame(`intro-${id}`, 0);
            return { start, top, groupIndex, width: frame.width * GAME_CONFIG.defaultScale, height: frame.height * GAME_CONFIG.defaultScale };
        });
    }

    create(placements: CharacterPlacement[])
    {
        //creo ogni sprite e lo posiziono nel punto di spawn iniziale
        this.CHARACTERS_ADATA.forEach(charData => {
            const sprite = this.scene.physics.add.sprite(0, 0, `intro-${charData.id}` ).setOrigin(0, 1);
            sprite.setScale(GAME_CONFIG.defaultScale);
            sprite.setGravityY(GAME_CONFIG.playerGravityY);
            this.sprites.push(sprite);
        });
        this.createAnimations();
        this.setPlacements(placements);

        const hideSprites = () => {
            this.sprites.forEach(sprite => sprite.setVisible(false));
        }
        EventBus.on('start-game', hideSprites);
    }

    start()
    {
        this.startMove = true;
    }

    // Prima della partenza i personaggi tornano fuori schermo, dopo vanno direttamente all'arrivo.
    setPlacements(placements: CharacterPlacement[])
    {
        this.CHARACTERS_ADATA.forEach((charData, index) => {
            const placement = placements[index];
            const body = this.sprites[index].body as Phaser.Physics.Arcade.Body;
            charData.arrive = placement.arriveX;
            charData.jumpX = placement.jumpX;
            charData.hasJumped = this.startMove;
            if (this.startMove) {
                body.reset(placement.arriveX, placement.standY);
                this.sprites[index].anims.play(`turn-${charData.id}`);
            } else {
                body.reset(placement.spawnX, placement.spawnY);
            }
        });
    }

    private createAnimations()
    {

        this.CHARACTERS_ADATA.forEach(charData => {
            if (this.scene.anims.exists(`left-${charData.id}`)) return;
            this.scene.anims.create({
                key: `left-${charData.id}`,
                frames: this.scene.anims.generateFrameNumbers(`intro-${charData.id}`, { start: 1, end: 4 }),
                frameRate: 7,
                repeat: -1
            });
            this.scene.anims.create({
                key: `down-${charData.id}`,
                frames: [{ key: `intro-${charData.id}`, frame: 0 }],
                frameRate: 20,
            });
            this.scene.anims.create({
                key: `turn-${charData.id}`,
                frames: [{ key: `intro-${charData.id}`, frame: 5 }],
                frameRate: 7
            });
            this.scene.anims.create({
                key: `right-${charData.id}`,
                frames: this.scene.anims.generateFrameNumbers(`intro-${charData.id}`, { start: 6, end: 9 }),
                frameRate: 7,
                repeat: -1
            });
        });

    }

    update()
    {
        if (!this.startMove) return;
        var horizontalSpeed = GAME_CONFIG.playerSpeed;
        this.CHARACTERS_ADATA.forEach((charData, index) => {
            const sprite = this.sprites[index];
            if (charData.arrive === undefined) return;
            if((sprite.x >= charData.arrive && charData.start == 'left') || (sprite.x <= charData.arrive && charData.start == 'right')){
                sprite.setVelocityX(0);
                // il controllo avviene una volta per frame: riporto l'eventuale sforamento sul punto d'arrivo
                sprite.setX(charData.arrive);
                sprite.anims.play(`turn-${charData.id}`);
            }else{
                if(charData.start === 'right' && charData.top && charData.jumpX !== undefined && sprite.x <= charData.jumpX && !charData.hasJumped){
                    sprite.setVelocityY(-750);
                    charData.hasJumped = true;
                }
                if(charData.start == 'right'){
                    sprite.setVelocityX(-horizontalSpeed);
                    sprite.anims.play(`left-${charData.id}`, true);
                }else{
                    sprite.setVelocityX(horizontalSpeed);
                    sprite.anims.play(`right-${charData.id}`, true);
                }
            }
        });
    }
}
