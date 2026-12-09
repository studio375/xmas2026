import gsap from "gsap";
import Button from "../button";
import { useRef, useEffect } from "react";

export default function Intro() {
    const ref = useRef(null);
    const handleSkipIntro = () => {
        gsap.to(ref.current, { opacity: 0, duration: 0.5, onComplete: () => {
            gsap.set(ref.current, { display: "none" });
        } });
    }
    useEffect(() => {
        gsap.to(ref.current, { opacity: 1, duration: 0.5, delay: 0.5 });
    }, []);
    return (
        <section ref={ref} className="w-screen h-screen flex flex-col items-center justify-center absolute bg-black z-99 gap-4 opacity-0">
            <h1>Facciamo finta che qui ci sia una intro</h1>
            <Button onClick={handleSkipIntro}>Skip</Button>
        </section>
    );
}