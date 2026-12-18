import Phaser from "phaser"
import { GAME_POSITIONS, type ScenePositions } from "@/helpers/objectsPosition";
import { ASSET_KEYS } from "@/helpers/assets";
import { GAME_CONFIG } from "@/helpers/gameConfig";
import { useStore } from "@/store/useStore";
export class UntouchableElements{
    elements:Phaser.GameObjects.Group;
    private cloudPositions: {x: number, y: number}[] = [];
    private placedElements: Phaser.GameObjects.Image[] = [];
    constructor(private scene:Phaser.Scene, private positions: ScenePositions = GAME_POSITIONS.mainGame){}
    create(){
        this.elements = this.scene.add.group();

        const totalWidth = this.scene.registry.get('world-width');
        const totalHeight = this.scene.sys.scale.height*0.75;
        
        for (let index = 0; index < 30; index++) {
            const x = Math.random() * totalWidth;
            const y = (Math.random() * totalHeight);
            const possibleClouds = [ASSET_KEYS.cloud, ASSET_KEYS.cloud2, ASSET_KEYS.cloud3];
            const cloudKey = possibleClouds[Math.floor(Math.random() * possibleClouds.length)];
            const minY = this.scene.registry.get('floor-start') - 250;
            const cloudY = minY-y;

            //controllo se la nuvola si sovrappone ad altre nuvole
            const overlap = this.checkOverlap(x, cloudY);
            if (!overlap) {
                this.addElement(x, cloudY, cloudKey, -1);
                this.cloudPositions.push({x, y: cloudY});
            }else{
                index--; // riprovo con un nuovo posizionamento della nuvola
            }
        }
        

        this.addPlacedElements();

        //add end world element (the English version has translated text)
        const endWorldKey = useStore.getState().language === 'en' ? ASSET_KEYS.endWorldEn : ASSET_KEYS.endWorld;
        this.addElement(totalWidth-100,this.scene.registry.get('floor-start'), endWorldKey, -1);
    }

    // Riposiziona gli elementi fissi lasciando al loro posto le nuvole, che sono casuali.
    setPositions(positions: ScenePositions){
        this.positions = positions;
        this.placedElements.forEach(element => element.destroy());
        this.addPlacedElements();
    }

    private addPlacedElements(){
        this.placedElements = this.positions.untouchableElements.map(elem => {
            var y = this.scene.registry.get('floor-start')-elem.y;
            return this.addElement(elem.x, y, ASSET_KEYS[elem.key], elem.depth ?? -1);
        });
    }

    private checkOverlap(x:number, y:number): boolean{
        for (const pos of this.cloudPositions) {
            //controllo che le posizioni della nuova nuvola sia abbastanza distante dalle altre nuvole esistenti
            if (Math.abs(pos.x - x) < 150 && Math.abs(pos.y - y) < 100) {
                return true;
            }
        }
        return false;
    }

    private addElement(x:number, y:number, img:string, depth?: number){
        //l'origine non è la posizione rispetto al canvas, ma rispetto all'immagine stessa, quindi (0,1) significa che il punto di riferimento da cui iniziare a contare è in basso a sinistra dell'immagine
        const image = this.scene.add.image(x, y, img).setOrigin(0,1).setScale(GAME_CONFIG.defaultScale).setDepth(depth ?? -1);
        this.elements.add(image);
        return image;
    }
}