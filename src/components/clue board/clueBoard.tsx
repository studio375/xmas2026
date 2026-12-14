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
    
    return <div role="dialog" aria-modal="true" className="clue-board-screen fixed inset-0 bg-[#000000aa] z-12">
        <div className="board-viewport">
            <Board clues={clues} visibleCount={clueIndex + ((hasNewClue && attached) ? 1 : 0)} onSelect={setExpandedIndex} />
        </div>
        {shouldChooseGuilty && <ChooseGuiltyPopup />}
        {expandedIndex !== null && <CluePreview obj={clues[expandedIndex]} index={expandedIndex} isNew={hasNewClue && !attached} onReturn={returnToBoard} />}
        <div className="board-actions absolute bottom-[8dvh] left-1/2 -translate-x-1/2 flex items-center justify-center w-full gap-3">
            {!shouldChooseGuilty && <Button onClick={handleGoToSuspects}>Vai ai sospettati</Button>}
            {openedByMenu && <Button type="button" autoFocus={expandedIndex === null} tabIndex={expandedIndex === null ? 0 : -1} onClick={handleClickButton} className="cursor-pointer">Continua la ricerca</Button>}
        </div>
    </div>
}