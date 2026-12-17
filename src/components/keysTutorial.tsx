import { gsap } from "@/helpers/gsap";
import { useRef } from "react";
import Button from "./button";
import Image from "next/image";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { useStore } from "@/store/useStore";

export default function KeysTutorial({ onClick, ready, visible }: { onClick: () => void, ready: boolean, visible: boolean }) {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const ref = useRef<HTMLDivElement | null>(null);
    const handleClick = () => {
        gsap.to(ref.current, { opacity: 0, duration: 0.5 }).then(() => {
            onClick();
        });
    };
    return (
        <div ref={ref} className={`bg-[#000000cc] flex flex-col gap-3 justify-center items-center absolute w-full h-full z-9999 ${visible ? '' : 'hidden'}`}>
            <Image src={`/assets/overlay-elements/comandi-pc${language==='en' ? '-en' : ''}.png`} alt={GAME_DATA.ui.labels.keysGuide} className="keyboard-guide w-1/2 h-auto max-h-[68dvh] object-contain" width={400} height={300} />
            <p className="touch-guide font-press text-center text-s">
                {GAME_DATA.ui.keysTutorial.touchGuide.map(line => <span key={line} className="block">{line}</span>)}
            </p>
            <Button onClick={handleClick} disabled={!ready}>{GAME_DATA.ui.buttons.understood}</Button>
        </div>
    );
}
