import { useStore } from "@/store/useStore";
import Image from "next/image";

export default function Background() {
    const gameStep = useStore(state => state.gameStep);
    const imgName = gameStep === 'welcomePage' ? "sfondo.png" : "sfondo-basic.png";
    return <div className="w-full h-dvh absolute left-0 top-0 -z-1">
        <Image src={`/assets/${imgName}`} width={1920} height={1080} className="w-full h-full object-cover object-bottom" alt="Sfondo" />
    </div>;
}