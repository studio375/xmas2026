import Board from "./board";
import { useStore } from "@/store/useStore";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import CluePreview from "./cluePreview";
import Button from "../button";
import ChooseGuiltyPopup from "../chooseGuiltyPopup";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { gsap } from "@/helpers/gsap";

interface ClueBoardProps {
    handleClickButton: () => void;
    handleGoToSuspects: () => void;
    openedByMenu?: boolean;
}

export default function ClueBoard({handleClickButton, handleGoToSuspects, openedByMenu = false}: ClueBoardProps){
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const {clues, clueIndex} = useStore();
    const [attached, setAttached] = useState(false);
    const hasNewClue = !openedByMenu && clueIndex < clues.length; //controllo di non essere all'ultima indizio e che la lavagna non sia stata aperta dal menu
    const [expandedIndex, setExpandedIndex] = useState<number | null>(hasNewClue ? clueIndex : null);
    const shouldChooseGuilty = expandedIndex == null && clueIndex == 7 && !openedByMenu;
    const [openPopUp, setOpenPopUp] = useState(false);
    const actionsRef = useRef<HTMLDivElement>(null);
    const returnToBoard = () => {
        if (hasNewClue) setAttached(true);
        setExpandedIndex(null);
        if (actionsRef.current) {
            gsap.to(actionsRef.current, { opacity: 1, duration: 1 });
        }
    };

    

    
    return <div role="dialog" aria-modal="true" className="clue-board-screen fixed inset-0 bg-[#000000aa] z-12">
        <div className="board-viewport">
            <Board clues={clues} visibleCount={clueIndex + ((hasNewClue && attached) ? 1 : 0)} onSelect={setExpandedIndex} />
        </div>
        {shouldChooseGuilty && openPopUp && <ChooseGuiltyPopup />}
        {expandedIndex !== null && <CluePreview obj={clues[expandedIndex]} index={expandedIndex} isNew={hasNewClue && !attached} onReturn={returnToBoard} />}
        <div ref={actionsRef} className={`board-actions absolute bottom-[8dvh] left-1/2 -translate-x-1/2 flex items-center justify-center w-full gap-3 ${!openedByMenu ? 'opacity-0' : ''}`}>
            {!shouldChooseGuilty && <Button onClick={handleGoToSuspects}>{GAME_DATA.ui.buttons.goToSuspects}</Button>}
            {openedByMenu && <Button type="button" tabIndex={expandedIndex === null ? 0 : -1} onClick={handleClickButton} className="cursor-pointer">{GAME_DATA.ui.buttons.continueSearch}</Button>}
            {shouldChooseGuilty && <Button onClick={() => setOpenPopUp(true)}>{GAME_DATA.ui.buttons.next}</Button>}
        </div>
    </div>
}