import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import StartGame from './game/main';
import { EventBus } from './game/EventBus';
import { useStore } from './store/useStore';
import { gsap } from './helpers/gsap';
import { Howl } from 'howler';

export interface IRefPhaserGame
{
    game: Phaser.Game | null;
    scene: Phaser.Scene | null;
}


export const PhaserGame = forwardRef<IRefPhaserGame, { paused: boolean, onSceneReady: (ready: boolean) => void }>(function PhaserGame({ paused, onSceneReady }, ref)
{
    const game = useRef<Phaser.Game | null>(null);
    const [currentScene, setCurrentScene] = useState<Phaser.Scene | null>(null);
    const selectedPlayer = useStore(state => state.selectedPlayer);
    const divRef = useRef<HTMLDivElement | null>(null);
    const musicRef = useRef<Howl | null>(null);
    const { gameStep, musicEnabled } = useStore();

    useEffect(() => {
        musicRef.current = new Howl({
            src: ['/assets/sounds/main-music.mp3'],
            loop: true,
            volume: 0.05,
        });
        return () => {
            musicRef.current?.stop();
            musicRef.current?.unload();
            musicRef.current = null;
        };
    }, []);

    useEffect(() => {
        const music = musicRef.current;
        if (!music) return;
        music.mute(!musicEnabled);
        if (musicEnabled && !music.playing()) music.play();
    }, [musicEnabled]);


    //valorizzo il ref del forward ref come un oggetto con dentro l'istanza del gioco e l'istanza della scena
    useImperativeHandle(ref, () => ({
        game: game.current,
        scene: currentScene,
    }), [currentScene]);


    useLayoutEffect(() => {
        const handleSceneReady = (scene: Phaser.Scene) => {
            setCurrentScene(scene);
            onSceneReady(true);
        };
        EventBus.on('current-scene-ready', handleSceneReady);
        //al primo caricamento game.current prende il valore dell'istanza del gioco con tutte le impostazioni
        if (game.current === null && selectedPlayer) {
            game.current = StartGame("game-container", selectedPlayer);
        }else if(selectedPlayer){
            StartGame("game-container", selectedPlayer);
        }
        return () => {
            EventBus.removeListener('current-scene-ready', handleSceneReady);
            game.current?.resume();
            game.current?.destroy(true);
            game.current = null;
        }
    }, [selectedPlayer, onSceneReady]);

    useEffect(() => {
        if (!game.current || !currentScene) return;
        currentScene.input.keyboard?.resetKeys();
        if (paused) game.current.pause();
        else game.current.resume();
    }, [paused, currentScene]);

    useEffect(() => {
        if(!divRef.current) return; 
        gsap.to(divRef.current, { opacity: 1, duration: 1 });
    }, []);

    return (
        <div id="game-container" className={`opacity-0 ${gameStep==='revealGuilty'&&'grayscale-50'}`} ref={divRef}></div>
    );

});
