import { useEffect, useState } from "react";
import { GAME_CONFIG } from "@/helpers/gameConfig";
import { EventBus } from "@/game/EventBus";
import { ASSET_PATHS } from "@/helpers/assets";
import ArcadeText from "../arcadeText";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { useStore } from "@/store/useStore";

export default function ClientLivesManager({manageRecovered=false}: { manageRecovered?: boolean }){
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const [lives, setLives] = useState<number>(GAME_CONFIG.initialLives);
    const [recoveredLives, setRecoveredLives] = useState<number>(0);

    useEffect(() => {
        const handleUpdateLives = (livesCounter:number) => {
            setLives(livesCounter);
        }
        const handleRecoveredLife = (totalRecoveredLives:number) => {
            setRecoveredLives(totalRecoveredLives);
        }

        EventBus.on('update-lives', handleUpdateLives)
        EventBus.on('recovered-life', handleRecoveredLife);

        return () => {
            EventBus.removeListener('update-lives', handleUpdateLives);
            EventBus.removeListener('recovered-life', handleRecoveredLife);
        }
    }, [])

    if(manageRecovered){
        return <ArcadeText Tag={'span'} addClassName="text-l">{GAME_DATA.ui.labels.recoverableLives(GAME_CONFIG.maxRecoverableLives-recoveredLives)}</ArcadeText>
    }

    return <div role="status" aria-label={GAME_DATA.ui.labels.lives(lives)} className="flex items-center gap-[5px]">
        {
            Array.from({ length: Math.max(GAME_CONFIG.initialLives, lives) }).map((_, index) => {
                const lifeNumber = index + 1;
                const isFull = lifeNumber <= lives;
                const src = `${isFull ? ASSET_PATHS.heart : ASSET_PATHS.emptyHeart}`;
                return <img key={index} src={src} alt="" className="w-[45px] h-auto" />
            })
        }
    </div>

}