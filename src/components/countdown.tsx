import { useState, useEffect } from "react";
import ArcadeText from "./arcadeText";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { useStore } from "@/store/useStore";

export default function CountDown({count, setCount}:any) {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    useEffect(() => {
        if (count > 0) {
            const timer = setTimeout(() => setCount(count - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [count]);
    return (
        <div className="fixed z-20 flex flex-col items-center justify-center gap-5 bg-[#000000aa] inset-0" role="status" aria-live="assertive" aria-atomic="true">
            <ArcadeText addClassName="text-white text-[20px]/[25px] font-press" Tag="span">{GAME_DATA.ui.countdown.resumeIn}</ArcadeText>
            <ArcadeText addClassName="text-white text-[50px]/[55px] font-press" Tag="span">{count}</ArcadeText>
        </div>
    );  
}