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


export const PhaserGame = forwardRef<IRefPhaserGame, { paused: boolean, orientationBlocked: boolean, onSceneReady: (ready: boolean) => void }>(function PhaserGame({ paused, orientationBlocked, onSceneReady }, ref)
{
    const game = useRef<Phaser.Game | null>(null);
    const [currentScene, setCurrentScene] = useState<Phaser.Scene | null>(null);
    const selectedPlayer = useStore(state => state.selectedPlayer);
    const divRef = useRef<HTMLDivElement | null>(null);
    const musicRef = useRef<Howl | null>(null);
    const { gameStep, musicEnabled } = useStore();
    const [allowedToBoot, setAllowedToBoot] = useState(!orientationBlocked);
    const {setIsSceneReady} = useStore();


    useLayoutEffect(() => {
        if (!orientationBlocked) setAllowedToBoot(true);
    }, [orientationBlocked]);

    useEffect(() => {
        if (!allowedToBoot) return;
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
    }, [allowedToBoot]);

    useEffect(() => {
        const music = musicRef.current;
        if (!music) return;
        music.mute(!musicEnabled);
        if (musicEnabled && !music.playing()) music.play();
    }, [allowedToBoot, musicEnabled]);


    //valorizzo il ref del forward ref come un oggetto con dentro l'istanza del gioco e l'istanza della scena
    useImperativeHandle(ref, () => ({
        game: game.current,
        scene: currentScene,
    }), [currentScene]);


    useLayoutEffect(() => {
        if (!allowedToBoot || !divRef.current) return;
        const handleFirstSceneReady = (scene: Phaser.Scene) => {
            setCurrentScene(scene);
            setIsSceneReady(true);
        };
        // "Ho capito" si abilita solo quando Game ha registrato 'close-keys-tutorial': prima l'evento andrebbe perso.
        const handleGameReady = (scene: Phaser.Scene) => {
            setCurrentScene(scene);
            onSceneReady(true);
        };
        EventBus.on('first-scene-ready', handleFirstSceneReady);
        EventBus.on('current-scene-ready', handleGameReady);

        //al primo caricamento game.current prende il valore dell'istanza del gioco con tutte le impostazioni
        game.current = StartGame(divRef.current);
        return () => {
            EventBus.removeListener('first-scene-ready', handleFirstSceneReady);
            EventBus.removeListener('current-scene-ready', handleGameReady);
            game.current?.resume();
            game.current?.destroy(true);
            game.current = null;
        }
    }, [allowedToBoot, onSceneReady]);

    useLayoutEffect(() => {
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
        <div id="game-container" className={`relative size-full opacity-0 transition-filter ${(gameStep==='revealGuilty' || gameStep==='gameResult')&&'grayscale-50'}`} ref={divRef}></div>
    );

});
