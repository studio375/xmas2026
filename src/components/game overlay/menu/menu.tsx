'use client'
import Image from "next/image";
import InnerMenu from "./innerMenu";
import { useStore } from "@/store/useStore";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";

export default function Menu(){
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const innerVisible = useStore(state => state.menuOpen);
    const setMenuOpen = useStore(state => state.setMenuOpen);
    return <>
        <button type="button" onClick={() => setMenuOpen(!innerVisible)}
            onPointerDown={event => {
                if (event.pointerType === 'touch' && !event.isPrimary) setMenuOpen(true);
            }}
            aria-label={GAME_DATA.ui.labels.openMenu} aria-expanded={innerVisible} className="cursor-pointer relative pointer-events-auto"><Image src={'/assets/overlay-elements/options.svg'} className="h-5 w-auto" width={50} height={50} alt="" /></button>
        {innerVisible && <InnerMenu />}
    </>
}