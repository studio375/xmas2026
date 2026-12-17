import { useStore } from "@/store/useStore";
import Image from "next/image";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";

export default function Background() {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const gameStep = useStore(state => state.gameStep);
    const imgName = gameStep === 'welcomePage' ? "sfondo.svg" : "sfondo-basic.svg";
    return <div className="w-full h-dvh absolute left-0 top-0 -z-1 overflow-hidden">
        <Image src={`/assets/${imgName}`} width={1920} height={1080} className="scene-background" alt={GAME_DATA.ui.site.backgroundAlt} />
    </div>;
}