import { useRef, useEffect } from "react";
import Background from "../background";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import Button from "../button";
import { gsap } from "@/helpers/gsap";
import ArcadeText from "../arcadeText";
import { useStore } from "@/store/useStore";

export default function Tutorial() {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const tutorialText = GAME_DATA.tutorialText;
    const setGameStep = useStore(state => state.setGameStep);
    const containerRef = useRef(null);
    const ref = useRef(null);
    const handleClick = () => {
        gsap.to(containerRef.current, { opacity: 0, duration: 0.5, onComplete: () => {
            setGameStep('intro');
        } });
    };
    useEffect(() => {
        gsap.to(ref.current, { opacity: 1, duration: 0.5, delay: 0 });
    }, []);
    return (
        <div ref={containerRef} className="w-full h-dvh absolute z-100">
            {/* <Background /> */}
            <div ref={ref} className="classic-window flex flex-col items-center justify-center gap-4 max-xl:gap-2 [&_*]:text-black absolute top-1/2 left-1/2 -translate-1/2 px-7 py-8 max-xl:px-4 max-xl:py-3 w-auto max-xl:w-[88%] opacity-0">
                <ArcadeText addClassName="text-xl uppercase">{tutorialText.title}</ArcadeText>
                <ArcadeText addClassName="text-m text-start underline s:whitespace-nowrap">{tutorialText.subtitle}</ArcadeText>
                <ArcadeText addClassName="text-s mt-3 [&_strong]:text-[#D3121B] [&_li]:text-start [&_li:not(:last-child)]:mb-2">{tutorialText.text}</ArcadeText>
                <Button onClick={handleClick}>{GAME_DATA.ui.buttons.beginTutorial}</Button>
            </div>
        </div>
    );
}