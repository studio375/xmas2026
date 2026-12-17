"use client";
import { gsap } from "@/helpers/gsap";
import { useStore } from "@/store/useStore";
import { useEffect, useRef } from "react";
import ArcadeText from "../arcadeText";
import Button from "../button";
import { EventBus } from "@/game/EventBus";
import { GAME_DATA } from "@/helpers/gameData";

export default function LoadingPage() {
    const {isSceneReady, setGameStep, setMusicEnabled, setEffectsEnabled} = useStore();
    const ref = useRef<HTMLDivElement | null>(null);
    const popupRef = useRef<HTMLDivElement | null>(null);
    const pointsRef = useRef<HTMLDivElement | null>(null);


    const handleClickButton = (val:boolean) => {
        setMusicEnabled(val);
        setEffectsEnabled(val);
        gsap.to(ref.current, { opacity: 0, duration: 1, onStart: () => { EventBus.emit('loading-page-skipped'); } }).then(() => {setGameStep('welcomePage');});
    };

    useEffect(() => {
        if (isSceneReady && ref.current) {
            gsap.to(popupRef.current, { opacity: 1, duration: 1, delay: 2 });
        }
    }, [isSceneReady]);

    useEffect(() => {
        if(!pointsRef.current) return;
        var tml = gsap.timeline({ repeat: -1});
        tml.to(pointsRef.current.querySelectorAll("span"), { opacity: 1, duration: 0.5, stagger: 0.5 })
           .to(pointsRef.current.querySelectorAll("span"), { opacity: 0, duration: 0.5 });

        return () => {
            tml.kill();
        }
    }, []);
   
    return (
        <div ref={ref} className="absolute z-110 w-full h-full bg-black flex items-center justify-center">
            <div className="flex flex-col items-center justify-center">
                <ArcadeText addClassName="text-xl">{GAME_DATA.ui.loading.title}</ArcadeText>
                <ArcadeText addClassName="text-xl [&_span]:opacity-0" ref={pointsRef}><span>.</span><span>.</span><span>.</span></ArcadeText>
            </div>
            <div ref={popupRef} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 classic-window p-5 flex flex-col items-center opacity-0">
                <ArcadeText addClassName="text-l text-black text-center">{GAME_DATA.ui.loading.ready}</ArcadeText>
                <ArcadeText addClassName="text-s text-black text-center mt-3">{GAME_DATA.ui.loading.askAudioLine1}<br></br>{GAME_DATA.ui.loading.askAudioLine2}</ArcadeText>
                <div className="flex items-center justify-center gap-3 mt-3">
                    <Button onClick={() => handleClickButton(true)}>{GAME_DATA.ui.buttons.yes}</Button>
                    <Button onClick={() => handleClickButton(false)}>{GAME_DATA.ui.buttons.no}</Button>
                </div>
            </div>
        </div>
    );
}