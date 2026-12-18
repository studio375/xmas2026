import Button from "../button";
import FullscreenButton from "../fullscreenButton";
import { useCallback, useEffect, useRef, useState } from "react";
import { characterPolaroidSrc, characterPortraitSrc } from "@/helpers/assets";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { gsap, SplitText } from "../../helpers/gsap";
import Image from "next/image";
import ArcadeText from "../arcadeText";
import { useStore } from "@/store/useStore";
import { EventBus } from "@/game/EventBus";
import { sceneObstacleProps, SCENE_OBSTACLES_CHANGED } from "@/game/sceneObstacles";
import LogoComponent from "./logo/logoComponent";

const notifySceneObstacles = () => EventBus.emit(SCENE_OBSTACLES_CHANGED);

// Montata già durante il caricamento (inattiva), così la FirstScene posiziona i personaggi attorno a logo e pulsanti.
export default function EntryPage({ active }: { active: boolean }) {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const ref = useRef<any>(null);
    const subtitleRef = useRef<any>(null);
    const buttonRef = useRef<any>(null);
    const {setGameStep} = useStore();
    const [logoAnimated, setLogoAnimated] = useState(false);
    const handleLogoAnimationComplete = useCallback(() => setLogoAnimated(true), []);
    useEffect(() => {
        if (!active || !logoAnimated) return;
        //i nomi dei personaggi sono uguali in entrambe le lingue (usati per gli asset), quindi basta una sola fonte
        for (const { name } of GAME_DATA_IT.characters) {
            for (const src of [characterPortraitSrc(name), characterPolaroidSrc(name)]) {
                const image = new window.Image();
                image.fetchPriority = "low";
                image.src = src;
            }
        }
        if(!subtitleRef.current || !buttonRef.current) return;
        var tml = gsap.timeline(); 
        tml.to(subtitleRef.current, { duration: 1, opacity: 1 })
            .to(buttonRef.current, { duration: 1, opacity: 1 }, '<');
        return () => {
            tml.kill();
        };
    }, [active, logoAnimated]);
    useEffect(() => {
        const observer = new ResizeObserver(notifySceneObstacles);
        [subtitleRef.current, buttonRef.current].forEach(element => element && observer.observe(element));
        return () => observer.disconnect();
    }, []);
    const handleStart = () => {
        EventBus.emit('start-game');
        setGameStep('tutorial');
    }
    return (
        <div ref={ref} inert={!active} className="classic-bg w-full h-dvh flex flex-col items-center justify-center absolute z-101 gap-4">
            <div className="flex flex-col items-center justify-start pt-15 max-xl:pt-[14dvh] w-full h-full">
                <LogoComponent active={active} onAnimationComplete={handleLogoAnimationComplete} />
                <div {...sceneObstacleProps} className="flex justify-center items-center flex-col mt-[15px] opacity-0 gap-3" ref={subtitleRef}>
                    <ArcadeText Tag="h2" addClassName="text-xxs text-center text-black max-l:text-[12px] block px-6">{GAME_DATA.ui.labels.byline}</ArcadeText>
                </div>
                <div {...sceneObstacleProps} className="mt-11 max-xl:mt-[7dvh] flex items-start justify-center gap-2 opacity-0" ref={buttonRef}>
                    <Button onClick={handleStart}>{GAME_DATA.ui.buttons.start}</Button>
                    {/* <FullscreenButton /> */}
                </div>
            </div>
        </div>
        
        
    );
}