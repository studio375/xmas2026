import Board from "./board";
import { useStore } from "@/store/useStore";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import CluePreview from "./cluePreview";
import Button from "../button";
import ChooseGuiltyPopup from "../chooseGuiltyPopup";

interface ClueBoardProps {
    handleClickButton: () => void;
    handleGoToSuspects: () => void;
    openedByMenu?: boolean;
}

export default function ClueBoard({handleClickButton, handleGoToSuspects, openedByMenu = false}: ClueBoardProps){
    const {clues, clueIndex} = useStore();
    const [attached, setAttached] = useState(false);
    const hasNewClue = !openedByMenu && clueIndex < clues.length; //controllo di non essere all'ultima indizio e che la lavagna non sia stata aperta dal menu
    const [expandedIndex, setExpandedIndex] = useState<number | null>(hasNewClue ? clueIndex : null);
    const shouldChooseGuilty = expandedIndex == null && clueIndex == 7 && !openedByMenu;
    
    const returnToBoard = () => {
        if (hasNewClue) setAttached(true);
        setExpandedIndex(null);
    };
    
    return <div role="dialog" aria-modal="true" aria-label="Lavagna degli indizi" className="clue-board-screen fixed inset-0 bg-[#000000aa] z-12">
        <Board clues={clues} visibleCount={clueIndex + ((hasNewClue && attached) ? 1 : 0)} onSelect={setExpandedIndex} />
        {shouldChooseGuilty && <ChooseGuiltyPopup />}
        {expandedIndex !== null && <CluePreview obj={clues[expandedIndex]} index={expandedIndex} isNew={hasNewClue && !attached} onReturn={returnToBoard} />}
        {openedByMenu && <button type="button" autoFocus={expandedIndex === null} tabIndex={expandedIndex === null ? 0 : -1} aria-label="Chiudi lavagna" onClick={handleClickButton} className="board-close cursor-pointer"><Image src={'/assets/close.svg'} width={40} height={40} alt="" /></button>}
        {!shouldChooseGuilty && <Button onClick={handleGoToSuspects} className="absolute bottom-[5dvh] left-1/2 -translate-x-1/2">Vai ai sospettati</Button>}
    </div>
}