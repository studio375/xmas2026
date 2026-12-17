import ArcadeText from "./arcadeText";
import { useEffect, useRef } from "react";
import Button from "./button";
import { useStore } from "@/store/useStore";
import { EventBus } from "@/game/EventBus";
import Image from "next/image";
import { gsap } from "@/helpers/gsap";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";

export default function ChooseGuiltyPopup({fromSuspected=false, onClickClose = () => {}}: {fromSuspected?: boolean, onClickClose?: () => void}) {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const { setGameStep, setShowComponents, setClueIndex, clueIndex } = useStore();
    const handleClick = () => {
        setGameStep('chooseGuilty');
        EventBus.emit('close-clue');
        EventBus.emit('choose-guilty');
        if(!fromSuspected) setClueIndex(clueIndex + 1)
        setShowComponents([]);
    }
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if(fromSuspected || !ref.current) return;
        gsap.to(ref.current, { opacity: 1, duration: 1 });
    }, [fromSuspected]);

    return <div ref={ref} className={`absolute left-0 top-0 w-full h-full bg-[#00000080] flex justify-center items-center z-13 ${!fromSuspected ? 'opacity-0' : ''}`}>
        <div className={`classic-window flex flex-col items-center justify-between ${fromSuspected ? 'py-12' : 'py-7'} px-5 gap-3 !rounded-[var(--rounded-normal)] w-60 relative`}>
            {fromSuspected && <Button onClick={onClickClose} className="!absolute right-[5px] top-[5px] cursor-pointer !min-w-[unset]">{GAME_DATA.ui.buttons.closePopup}</Button>}
            <ArcadeText Tag="h2" addClassName="text-[#000] text-center text-[30px] max-xl:text-m">
                {
                    fromSuspected ? GAME_DATA.ui.guiltyPopup.askSure : GAME_DATA.ui.guiltyPopup.allCluesFound
                }
            </ArcadeText>
            <Button onClick={handleClick}>{GAME_DATA.ui.buttons.goToChoice}</Button>
        </div>
    </div>
}