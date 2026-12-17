import gsap from "gsap";
import Button from "../button";
import { useRef, useEffect, useState, useSyncExternalStore } from "react";
import { useStore } from "@/store/useStore";
import { GAME_DATA } from "@/helpers/gameData";

const subscribeToResize = (callback: () => void) => {
    window.addEventListener('resize', callback);
    return () => window.removeEventListener('resize', callback);
};

export default function Intro() {
    const ref = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const finishing = useRef(false);
    const setGameStep = useStore(state => state.setGameStep);
    const isMobile = useSyncExternalStore(subscribeToResize, () => window.innerWidth <= 768, () => false);
    const handleSkipIntro = () => {
        if (finishing.current) return;
        finishing.current = true;
        videoRef.current?.pause();
        gsap.to(ref.current, { opacity: 0, duration: 0.5, onComplete: () => {
            setGameStep('choosePlayer');
        } });
    }
    const {musicEnabled} = useStore();
    useEffect(() => {
        gsap.to(ref.current, { opacity: 1, duration: 0.5, delay: 0.5 });
    }, []);
    return (
        <section ref={ref} className="w-full h-dvh flex flex-col items-center justify-center absolute bg-black z-99 gap-4 opacity-0">
            <video
                ref={videoRef}
                src={`/assets/video-intro/desktop.mp4`}
                autoPlay
                playsInline
                onEnded={handleSkipIntro}
                className="w-full h-full object-contain"
                muted={!musicEnabled}
            />
            <Button className="!absolute safe-corner" onClick={handleSkipIntro}>{GAME_DATA.ui.buttons.skipIntro}</Button>
        </section>
    );
}