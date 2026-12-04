import { useRef } from "react";
import Background from "../background";
import { GAME_DATA } from "@/helpers/gameData";
import Button from "../button";
import { gsap } from "@/helpers/gsap";
import ArcadeText from "../arcadeText";

export default function Tutorial() {
    const tutorialText = GAME_DATA.tutorialText;
    const ref = useRef(null);
    const handleClick = () => {
        gsap.to(ref.current, { opacity: 0, duration: 0.5, onComplete: () => {
            gsap.set(ref.current, { display: "none" });
        } });
    };
    return (
        <div ref={ref} className="w-screen h-screen absolute bg-black z-100">
            <Background />
            <div className="flex flex-col items-center justify-center gap-4 [&_*]:text-black absolute top-1/2 left-1/2 -translate-1/2 bg-[var(--beige)] px-8 py-6 rounded-[50px] border-5 border-black w-[70%] max-xl:w-[90%]">
                <ArcadeText addClassName="text-xl">{tutorialText.title}</ArcadeText>
                <ArcadeText addClassName="text-l text-start">{tutorialText.subtitle}</ArcadeText>
                <ArcadeText addClassName="text-m [&_li]:text-start [&_li:not(:last-child)]:mb-2">{tutorialText.text}</ArcadeText>
                <Button onClick={handleClick}>Inizia</Button>
            </div>
        </div>
    );
}