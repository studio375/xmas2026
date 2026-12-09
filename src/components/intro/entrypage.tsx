import Button from "../button";
import { useEffect, useRef } from "react";
import { gsap, SplitText } from "../../helpers/gsap";
import Background from "../background";
import Image from "next/image";
import ArcadeText from "../arcadeText";

export default function EntryPage() {
    const ref = useRef<any>(null);
    const titleRef = useRef<any>(null);
    const subtitleRef = useRef<any>(null);
    const buttonRef = useRef<any>(null);
    useEffect(() => {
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
        gsap.to(ref.current, { opacity: 0, duration: 0.5, onComplete: () => {
            gsap.set(ref.current, { display: "none" });
        } });
    }
    return (
        <div ref={ref} className="classic-bg w-screen h-screen flex flex-col items-center justify-center absolute z-101 gap-4">
            <Background />  
            <div className="opacity-0 h-auto w-auto p-4 flex flex-col items-start bg-[var(--beige)] relative rounded-[var(--rounded-big)] border-[8px] border-black" ref={titleRef}>
                <ArcadeText Tag="span" addClassName="text-start opacity-100 uppercase [&>.single-char]:opacity-0 absolute left-4 top-[48px]">
                    <span className="text-black block text-border text-[48px] tracking-[-2px]">Chi ha rapito</span>
                    <span className=" block text-border text-[100px]/[110px] text-black">Babbo<br />Natale</span>
                </ArcadeText>
                <ArcadeText Tag="h1" addClassName="text-start opacity-100 uppercase [&>.single-char]:opacity-0 z-2">
                    <span className="text-white block text-border text-[48px] tracking-[-2px]">Chi ha rapito</span>
                    <span className=" block text-border text-[100px]/[110px] text-[#df9434]">Babbo<br />Natale</span>
                </ArcadeText>
            </div>
            <div className="flex justify-center items-center flex-col mt-0 opacity-0 gap-3" ref={subtitleRef}>
                <ArcadeText Tag="h2" addClassName="text-l text-center uppercase">By Studio375</ArcadeText>
            </div>
            <Button className="mt-4 opacity-0" onClick={handleStart} ref={buttonRef}>Gioca</Button>
        </div>
    );
}