import { gsap } from "@/helpers/gsap";
import { useStore } from "@/store/useStore";
import { useEffect, useRef } from "react";
import Image from "next/image";
import ArcadeText from "./arcadeText";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import Button from "./button";
import { EventBus } from "@/game/EventBus";

export default function GameResult() {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const {selectedGuilty, guilty, setGameStep} = useStore();
    const ref = useRef<HTMLDivElement | null>(null);
    const refImage = useRef<HTMLImageElement | null>(null);
    const refPopup = useRef<HTMLDivElement | null>(null);
    const isWin = selectedGuilty === guilty;
    const popupText = GAME_DATA.gameResultText[isWin ? "win" : "lose"];
    useEffect(() => {
        if(!ref.current) return;
        var tml = gsap.timeline();
        tml.to(ref.current, { opacity: 1, duration: 1 })
           .to(refPopup.current, { opacity: 1, duration: 1, delay: 1, onStart: () => {
                if(isWin) EventBus.emit('win-game');
                else EventBus.emit('game-over');
            }});
    }, []);
    const handleButtonClick = () => {
        gsap.to(ref.current, { opacity: 0, duration: 1 }).then(() => {
            setGameStep("closure");
        });
    };
    return (
        <div ref={ref} className="absolute w-full h-full opacity-0 left-0 top-0 flex justify-center items-center">
            <Image ref={refImage} className="absolute w-full h-full object-cover" src={`/assets/characters/${selectedGuilty?.name}/${selectedGuilty?.name.toLocaleLowerCase()}-${isWin ? "win" : "lose"}.webp`} width={1920} height={1080} alt="" />
            <div ref={refPopup} className="classic-window absolute top-1/2 left-1/2 -translate-1/2 w-[50vw] max-xl:w-[76vw] p-3 flex flex-col items-center gap-2 opacity-0">
                <ArcadeText addClassName="text-black text-[50px] max-xl:text-xl text-center" Tag="span">{popupText.title}</ArcadeText>
                <ArcadeText addClassName="text-black text-[30px] max-xl:text-m text-center" Tag="span">{popupText.paragraph}</ArcadeText>
                <Button onClick={handleButtonClick}>{GAME_DATA.ui.buttons.next}</Button>
            </div>
        </div>
    );
}


