import { EventBus } from "@/game/EventBus";
import { ASSET_PATHS } from "@/helpers/assets";
import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "../button";
import { useStore } from "@/store/useStore";
import ArcadeText from "../arcadeText";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";

export default function GameOver(){
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const [visible, setVisible] = useState<boolean>(false);
    const resetGame = useStore(state => state.resetGame);
    const handleRestart = () => {
        EventBus.emit('reset-game');
        resetGame();
    };
    useEffect(() => {
        const onGameOver = () => {
            setVisible(true);
        }
        EventBus.on('game-over', onGameOver);

        return () => {
            EventBus.removeListener('game-over', onGameOver);
        }
    }, [])
    if(!visible) return null;
    return <div role="dialog" aria-modal="true" aria-label={GAME_DATA.ui.labels.gameOverDialog} className="game-over-screen fixed inset-0 z-20 flex flex-col gap-5 items-center justify-center bg-[#000000aa]">
        <ArcadeText Tag="p" addClassName="text-[100px] max-m:text-[80px] max-[768px]:text-[60px] max-s:text-[50px] uppercase text-[var(--red)]">{GAME_DATA.ui.labels.gameOverTitle}</ArcadeText>
        <Button onClick={handleRestart}>{GAME_DATA.ui.buttons.restart}</Button>
    </div>
}