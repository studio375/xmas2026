"use client";
import { gsap } from "@/helpers/gsap";
import { useStore } from "@/store/useStore";
import { useEffect, useRef } from "react";

export default function LoadingPage() {
    const {isSceneReady, setGameStep} = useStore();
    const ref = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        if (isSceneReady && ref.current) {
            gsap.to(ref.current, { opacity: 0, duration: 1, delay: 2 }).then(() => setGameStep('welcomePage'));
        }
    }, [isSceneReady]);
    return (
        <div ref={ref} className="absolute z-110 w-full h-full bg-black flex items-center justify-center">
            Loading...
        </div>
    );
}