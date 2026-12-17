import { useStore } from "@/store/useStore";
import { Character, ClueVariable } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import ArcadeText from "../arcadeText";
import Button from "../button";
import { useEffect, useRef, useState } from "react";
import PlayersGallery from "./playersGallery";
import SetDifficulty from "./setDifficulty";
import { gsap } from "@/helpers/gsap";
import { EventBus } from "@/game/EventBus";


export default function ChoosePlayer(){
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const startGame = useStore(state => state.startGame);
    const [character, setCharacter] = useState <Character>(GAME_DATA.characters[0]);
    const [step, setStep] = useState<number>(0);
    const [loadedPortraits, setLoadedPortraits] = useState<Set<number> | 'error'>(() => new Set());
    const portraitsReady = loadedPortraits !== 'error' && loadedPortraits.size === GAME_DATA.characters.length;
    const handlePortraitLoad = (id: number) => {
        setLoadedPortraits(loaded => loaded === 'error' || loaded.has(id) ? loaded : new Set(loaded).add(id));
    };
    const ref = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const pickRandomClue = (used: number[], guiltyId:number) => {

        const possibleClues = GAME_DATA.clues.filter((elem: ClueVariable, ) => {
            return (!used.includes(elem.id) && elem.suspected.includes(guiltyId));
        });
    
        return possibleClues[Math.floor(Math.random() * possibleClues.length)];
    };
    
    const handleChoose = () => {
        const suspects = GAME_DATA.characters.filter(candidate => candidate.id !== character.id);
        if (suspects.length === 0) throw new Error('Nessun sospettato disponibile per la partita.');
        const guilty = suspects[Math.floor(Math.random() * suspects.length)];
        const currentClues: ClueVariable[] = [];
        const newUsedClues:number[] = [];
        for (let index = 0; index < 8; index++) {
    
            const newClue = pickRandomClue(newUsedClues, guilty.id);
    
            if (newClue) {
                currentClues.push(newClue);
                newUsedClues.push(newClue.id);
            }
        }

        currentClues.sort((a,b) => {
            return (a.exclusivityLevel ?? 0) - (b.exclusivityLevel ?? 0);
        });
        EventBus.emit('change-scene', character);
        startGame(character, guilty, currentClues);
    };

    useEffect(() => {
        gsap.to(ref.current, { opacity: 1, duration: 1, delay: 0.2 });
    }, []);


    return <section ref={ref} className={`classic-bg w-full opacity-0 absolute top-0 left-0 w-full h-full flex items-center justify-center`}>
        <div ref={innerRef} className={`classic-window flex flex-col items-center w-[70%] max-m:w-[88%] max-m:has-[.player-gallery]:w-[min(74%,620px)] mx-auto p-4 gap-5 max-xl:gap-2`}>
            <ArcadeText addClassName="w-full text-center text-black text-m">{step === 0 ? GAME_DATA.ui.choosePlayer.pickCharacter : GAME_DATA.ui.choosePlayer.pickDifficulty}</ArcadeText>
            {
                step === 0 ? <>
                    {loadedPortraits === 'error' ? <>
                        <p role="alert" className="font-press text-s text-black text-center">{GAME_DATA.ui.choosePlayer.loadError}</p>
                        <Button onClick={() => setLoadedPortraits(new Set())}>{GAME_DATA.ui.buttons.retry}</Button>
                    </> : <>
                        <div className={`character-selection-content flex flex-col md:flex-row items-center gap-3 w-full relative justify-between ${portraitsReady ? '' : '[&>.player-gallery]:invisible'}`}>
                            {!portraitsReady && <p role="status" className="absolute inset-0 grid place-items-center font-press text-s text-black">{GAME_DATA.ui.choosePlayer.loadingPortraits}</p>}
                            <PlayersGallery characters={GAME_DATA.characters} onSlideChange={setCharacter}
                                onPortraitLoad={handlePortraitLoad} onPortraitError={() => setLoadedPortraits('error')} />
                        </div>
                        <Button disabled={!portraitsReady} className="disabled:opacity-50" onClick={() => setStep(1)}>{GAME_DATA.ui.buttons.next}</Button>
                    </>}
                </> : <>
                    <SetDifficulty />
                    <Button onClick={handleChoose}>{GAME_DATA.ui.buttons.startGame}</Button>
                </>
            }
        </div>
    </section>
}