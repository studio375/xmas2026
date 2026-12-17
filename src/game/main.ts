import { Game as MainGame } from './scenes/Game';
import { AUTO, Game, Scale, Types } from "phaser";
import type { Character } from '@/helpers/it/gameData';
import { FirstScene } from './scenes/FirstScene';

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Types.Core.GameConfig = {
    type: AUTO,
    parent: 'game-container',
    backgroundColor: '#028af8',
    scene: [],
    physics: {
        default: 'arcade',  
        arcade: {
            gravity: { y: 300, x:0 },
            debug: false,
        },
    },
    input: true
};

const StartGame = (parent: HTMLElement) => {
    // Let EXPAND derive the entire width from the aspect ratio. Even a rotation
    // during preload must not change the height used to place the floor.
    const height = Math.max(800, parent.clientHeight);
    const game = new Game({ ...config, parent, scale: {
        mode: Scale.EXPAND, width: 1, height, expandParent: false,
    } });
    // The scale manager's frame polling stops while paused. Read the current
    // parent bounds before refreshing, including during orientation changes.
    const resizeObserver = new ResizeObserver(() => {
        if (!game.isBooted || !parent.clientWidth || !parent.clientHeight) return;
        game.scale.getParentBounds();
        game.scale.refresh();
    });
    resizeObserver.observe(parent);
    game.events.once('destroy', () => resizeObserver.disconnect());
    game.scene.add('FirstScene', FirstScene, true);
    game.scene.add('Game', MainGame, false, {selectedPlayerObject: null}); //scena del gioco principale da chiamare dopo la FirstScene
    return game;
}   

export default StartGame;
