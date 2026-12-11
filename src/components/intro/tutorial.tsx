import { useRef, useEffect } from "react";
import Background from "../background";
import { GAME_DATA } from "@/helpers/gameData";
import Button from "../button";
import { gsap } from "@/helpers/gsap";
import ArcadeText from "../arcadeText";

export default function Tutorial() {
    const tutorialText = GAME_DATA.tutorialText;
    const containerRef = useRef(null);
    const ref = useRef(null);
    const handleClick = () => {
        gsap.to(containerRef.current, { opacity: 0, duration: 0.5, onComplete: () => {
            gsap.set(containerRef.current, { display: "none" });
        } });
    };
    useEffect(() => {
        gsap.to(ref.current, { opacity: 1, duration: 0.5, delay: 0 });
    }, []);
    return (
        <div ref={containerRef} className="w-screen h-screen absolute bg-black z-100">
            <Background />
            <div ref={ref} className="classic-window flex flex-col items-center justify-center gap-4 [&_*]:text-black absolute top-1/2 left-1/2 -translate-1/2 px-8 py-6 w-[70%] max-xl:w-[90%] opacity-0">
                <ArcadeText addClassName="text-xl">{tutorialText.title}</ArcadeText>
                <ArcadeText addClassName="text-l text-start">{tutorialText.subtitle}</ArcadeText>
                <ArcadeText addClassName="text-m [&_li]:text-start [&_li:not(:last-child)]:mb-2">{tutorialText.text}</ArcadeText>
                <Button onClick={handleClick}>Inizia</Button>
            </div>
        </div>
    );
}