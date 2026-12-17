import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { IRefPhaserGame, PhaserGame } from './PhaserGame';
import { useStore } from './store/useStore';
import ChoosePlayer from './components/choose player/chosePlayer';
import { EventBus } from './game/EventBus';
import ClueBoard from './components/clue board/clueBoard'
import GameOverlay from './components/game overlay/gameOverlay';
import { useShallow } from 'zustand/react/shallow';
import Intro from './components/intro/intro';
import CountDown from './components/countdown';
import EntryPage from './components/intro/entrypage';
import ChooseGuiltyPage from './components/chooseGuiltyPage';
import Background from './components/background';
import { gsap } from './helpers/gsap';
import GameResult from './components/gameResult';
import { GAME_DATA } from './helpers/it/gameData';
import ClosurePage from './components/closurePage';
import Tutorial from './components/intro/tutorial';
import KeysTutorial from './components/keysTutorial';
import { Howl, Howler } from 'howler';
import SuspectedSection from './components/suspected section/suspectedSection';
import LoadingPage from './components/intro/loadingPage';

function App({ orientationBlocked }: { orientationBlocked: boolean })
{
    //  References to the PhaserGame component (game and scene are exposed)
    const phaserRef = useRef<IRefPhaserGame | null>(null);
    const {gameStep, clues, clueIndex, setClueIndex, showComponents, setShowComponents, menuOpen, setGameStep, effectsEnabled, musicEnabled, setMusicEnabled, setEffectsEnabled} = useStore(useShallow(state => ({
        gameStep: state.gameStep,
        clues: state.clues,
        clueIndex: state.clueIndex,
        setClueIndex: state.setClueIndex,
        showComponents: state.showComponents,
        setShowComponents: state.setShowComponents,
        menuOpen: state.menuOpen,
        setGameStep: state.setGameStep,
        effectsEnabled: state.effectsEnabled,
        musicEnabled: state.musicEnabled,
        setMusicEnabled: state.setMusicEnabled,
        setEffectsEnabled: state.setEffectsEnabled,
    })));
    const [showClue, setShowClue] = useState(false);
    const boardOpenedByMenu = showComponents.includes('clues');
    const suspectedOpened = showComponents.includes('suspected');
    const sectionOpen = menuOpen || showClue || boardOpenedByMenu || suspectedOpened;
    const [countdown, setCountdown] = useState<number>(0);
    const previousSectionOpen = useRef(sectionOpen);
    const phaserContainerRef = useRef<HTMLDivElement | null>(null);
    const [keysTutorial, setKeysTutorial] = useState<boolean>(true);
    const [sceneReady, setSceneReady] = useState(false);
    const paused = orientationBlocked || ((sectionOpen || countdown !== 0) && gameStep !== 'revealGuilty');
    useLayoutEffect(() => {
        if (previousSectionOpen.current && !sectionOpen && gameStep === 'start') {
            setCountdown(3);
        }
        previousSectionOpen.current = sectionOpen;
    }, [sectionOpen, gameStep]);

    useEffect(() => {
        const handleShowClue = () => {
            if (clueIndex >= clues.length) {
                if (!paused) phaserRef.current?.game?.resume();
                return;
            }
            setShowClue(true);
        }
        const handleCloseClue = () => setShowClue(false);
        EventBus.on('show-clue', handleShowClue);
        EventBus.on('close-clue', handleCloseClue);
        return () => {
            EventBus.removeListener('show-clue', handleShowClue);
            EventBus.removeListener('close-clue', handleCloseClue);
        }
    }, [clueIndex, clues, paused])

    useEffect(() => useStore.subscribe((state, previousState) => {
        if (state.gameStep === 'welcomePage' && state.gameStep !== previousState.gameStep) {
            setShowClue(false);
            setCountdown(0);
            setKeysTutorial(true);
            setSceneReady(false);
        }
    }), []);

    useEffect(() => {
        if (!phaserContainerRef.current) return;
        if(gameStep == 'start'){
            gsap.to(phaserContainerRef.current, { opacity: 1, duration: 0.5 });
        }
        const handleEscapeDone = () => {
            setTimeout(() => {
                setGameStep('gameResult')
            }, 500);
        }
        EventBus.on('escape-done', handleEscapeDone);

        return () => {
            EventBus.removeListener('escape-done', handleEscapeDone);
        }
    }, [gameStep]);

    // Durante il video intro la musica viene abbassata a 0 (il video ha già l'audio quando la musica è abilitata)
    useEffect(() => {
        if (gameStep !== 'intro' || !musicEnabled) return;
        Howler.volume(0);
        return () => { Howler.volume(1); };
    }, [gameStep, musicEnabled]);


    //sounds effects
    useEffect(() => {
        if(!effectsEnabled) return;

        //jump
        const jumpSound = new Howl({
            src: ['/assets/sounds/jump.mp3'],
            volume: 0.3,
        });
        const playJumpSound = () => { jumpSound.play(); };
        EventBus.on('jump', playJumpSound);

        //hit ball
        const hitBallSound = new Howl({
            src: ['/assets/sounds/hit-ball.mp3'],
            volume: 0.3,
        });
        const playHitBallSound = () => { hitBallSound.play(); };
        EventBus.on('hit-ball', playHitBallSound);

        //game over
        const gameOverSound = new Howl({
            src: ['/assets/sounds/game-over.mp3'],
            volume: 0.3,
        });
        const playGameOverSound = () => { gameOverSound.play(); };
        EventBus.on('game-over', playGameOverSound);

        //item pickup
        const itemPickupSound = new Howl({
            src: ['/assets/sounds/item-pickup.mp3'],
            volume: 0.6,
        });
        const playItemPickupSound = () => { itemPickupSound.play(); };
        EventBus.on('props-count-update', playItemPickupSound);

        //collect star
        const collectStarSound = new Howl({
            src: ['/assets/sounds/collect-star.mp3'],
            volume: 0.3,
        });
        const playCollectStarSound = () => { collectStarSound.play(); };
        EventBus.on('collect-star', playCollectStarSound);

        //win game
        const winGameSound = new Howl({
            src: ['/assets/sounds/win-game.mp3'],
            volume: 0.3,
        });
        const playWinGameSound = () => { winGameSound.play(); };
        EventBus.on('win-game', playWinGameSound);


        return () => {
            EventBus.removeListener('jump', playJumpSound);
            EventBus.removeListener('hit-ball', playHitBallSound);
            EventBus.removeListener('game-over', playGameOverSound);
            EventBus.removeListener('props-count-update', playItemPickupSound);
            EventBus.removeListener('collect-star', playCollectStarSound);
            EventBus.removeListener('win-game', playWinGameSound);
        }
    }, [effectsEnabled]);


    const handleCloseBoard = (openSuspects = false) => {
        const newIndex = showClue ? clueIndex + 1 : clueIndex;
        setShowClue(false); 
        setShowComponents(openSuspects ? ['suspected'] : []);
        setClueIndex(newIndex)
    }
    const handleCloseSuspects = (openClueBoard = false) => {
        setShowComponents(openClueBoard ? ['clues'] : showComponents.filter(component => component !== 'suspected'));
    }

    const handleCloseKeysTutorial = () => {
        setKeysTutorial(false);
        EventBus.emit('close-keys-tutorial');
    }
    return (
        <div id="app">

            {/* PHASER GAME SECTION */}
            <div ref={phaserContainerRef} className={`absolute w-full h-full ${gameStep === 'start' ? 'opacity-0' : ''}`}>
                <KeysTutorial onClick={handleCloseKeysTutorial} ready={sceneReady} visible={gameStep === 'start' && keysTutorial} />
                <PhaserGame ref={phaserRef} paused={paused} orientationBlocked={orientationBlocked} onSceneReady={setSceneReady} />
            </div>
            
            {/* LOADING PAGE */}
            {gameStep === 'loading' && <LoadingPage />}
            
            {/* ENTRY PAGE */}
            {(gameStep === 'loading' || gameStep === 'welcomePage') && <EntryPage active={gameStep === 'welcomePage'} />}
            {gameStep === 'tutorial' && <Tutorial />}
            {gameStep === 'intro' && <Intro />}
            {gameStep === 'choosePlayer' && <ChoosePlayer />}
            
            {/* SUSPECTED SECTION AND CLUE BOARD */}
            {gameStep !== 'tutorial' && gameStep !== 'intro' && gameStep !== 'choosePlayer' && suspectedOpened && <SuspectedSection onClose={() => handleCloseSuspects(false)} handleOpenClueBoard={() => handleCloseSuspects(true)} />}
            {gameStep !== 'tutorial' && gameStep !== 'intro' && gameStep !== 'choosePlayer' && (showClue || boardOpenedByMenu) && (
                <ClueBoard
                    handleClickButton={() => handleCloseBoard(false)}
                    handleGoToSuspects={() => handleCloseBoard(true)}
                    openedByMenu={!showClue}
                />
            )}
            
            {gameStep === 'start' && countdown !== 0 && (
                <CountDown count={countdown} setCount={setCountdown} />
            )}

            {/* CHOOSE GUILTY PAGE */}
            {gameStep === 'chooseGuilty' && <ChooseGuiltyPage />}

            {/* GAME OVERLAY */}
            {(gameStep === 'start' || gameStep === 'chooseGuilty')  && <GameOverlay />}

            {/* GAME RESULT PAGE */}
            {gameStep === 'gameResult' && <GameResult />}

            {/* CLOSURE PAGE */}
            {gameStep === 'closure' && <ClosurePage />}
        </div>
    )
}

export default App
