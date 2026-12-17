import { useStore } from "@/store/useStore";
import Image from "next/image";
import { GAME_DATA } from "@/helpers/gameData";

export default function Background() {
    const gameStep = useStore(state => state.gameStep);
    const imgName = gameStep === 'welcomePage' ? "sfondo.svg" : "sfondo-basic.svg";
    return <div className="w-full h-dvh absolute left-0 top-0 -z-1 overflow-hidden">
        <Image src={`/assets/${imgName}`} width={1920} height={1080} className="scene-background" alt={GAME_DATA.ui.site.backgroundAlt} />
    </div>;
}