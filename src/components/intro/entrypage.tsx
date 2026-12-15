import Button from "../button";
import FullscreenButton from "../fullscreenButton";
import { useEffect, useRef } from "react";
import { characterPortraitSrc } from "@/helpers/assets";
import { GAME_DATA } from "@/helpers/gameData";
import { gsap, SplitText } from "../../helpers/gsap";
import Image from "next/image";
import ArcadeText from "../arcadeText";
import { useStore } from "@/store/useStore";

export default function EntryPage() {
    const ref = useRef<any>(null);
    const titleRef = useRef<any>(null);
    const subtitleRef = useRef<any>(null);
    const buttonRef = useRef<any>(null);
    const bgRef = useRef<any>(null);
    const {setGameStep} = useStore();
    useEffect(() => {
        //carico le immagini dei personaggi in background per migliorare il caricamento delle risorse
        for (const { name } of GAME_DATA.characters) {
            const portrait = new window.Image();
            portrait.fetchPriority = "low";
            portrait.src = characterPortraitSrc(name);
        }
        if(!titleRef.current || !subtitleRef.current || !buttonRef.current) return;
        var tml = gsap.timeline(); 
        tml.to(titleRef.current, {duration: 1,ease: "none",opacity: 1, delay: 0.5})
            .to(subtitleRef.current, { duration: 1, opacity: 1 })
            .to(buttonRef.current, { duration: 1, opacity: 1 }, '<');
        return () => {
            tml.kill();
        };
    }, []);
    const handleStart = () => {
        gsap.set(bgRef.current, { display: "block" });
        gsap.to(bgRef.current, { opacity: 1, duration: 1, onComplete: () => {
            gsap.set(ref.current, { display: "none" });
            setGameStep('tutorial');
        } });
    }
    return (
        <>
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-102">
                <Image ref={bgRef} src={`/assets/sfondo-basic.svg`} width={1920} height={1080} className="scene-background hidden opacity-0" alt="Sfondo" />
            </div>
            <div ref={ref} className="classic-bg w-full h-dvh flex flex-col items-center justify-center absolute z-101 gap-4">
                <div className="flex flex-col items-center justify-start pt-15 max-xl:pt-[14dvh] w-full h-full">
                    <Image className="w-130 2xl:w-79 h-auto max-w-[85vw] max-h-[45dvh] object-contain opacity-0" ref={titleRef} src="/assets/logo.svg" width={936} height={432} alt="Logo" />
                    <div className="flex justify-center items-center flex-col mt-[15px] opacity-0 gap-3" ref={subtitleRef}>
                        <ArcadeText Tag="h2" addClassName="text-xxs text-center text-black">by Studio375</ArcadeText>
                    </div>
                    <div className="mt-11 max-xl:mt-[7dvh] flex items-start justify-center gap-2 opacity-0" ref={buttonRef}>
                        <Button onClick={handleStart}>Gioca</Button>
                        <FullscreenButton />
                    </div>
                </div>
            </div>
        </>
        
    );
}