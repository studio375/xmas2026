import { ClueVariable } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { useStore } from "@/store/useStore";
import { useLayoutEffect, useRef } from "react";
import Button from "../button";
import { gsap } from "@/helpers/gsap";
import ArcadeText from "../arcadeText";

interface CluePreviewProps {
    obj: ClueVariable;
    index: number;
    isNew: boolean;
    onReturn: () => void;
}

export default function CluePreview({obj, index, isNew, onReturn}: CluePreviewProps){
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const paper = useRef<HTMLButtonElement>(null); //post it
    const ref = useRef<HTMLDivElement>(null); //container
    const returnButton = useRef<HTMLButtonElement>(null);

    useLayoutEffect(() => {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            var tml = gsap.timeline();
            tml.fromTo(paper.current, {scale: 0.5, opacity: 0}, {x: 0, y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out',});
        }
        return () => { tml.kill(); };
    }, [isNew]);

    const handleReturn = () => {
        gsap.to(ref.current, {opacity: 0, duration: 0.5, onComplete: onReturn });
    };

    return <div role="dialog" aria-modal="true" aria-label={GAME_DATA.ui.labels.clue(index + 1)} className="clue-preview" ref={ref}>
        <button type="button" className="clue-preview-backdrop" tabIndex={-1} aria-label={GAME_DATA.ui.labels.backToBoard} onClick={handleReturn} />
        <button type="button" ref={paper} className="clue-expanded post-it-texture relative !p-5 flex items-start justify-start" aria-label={GAME_DATA.ui.labels.clueExpanded(obj.text)} onClick={handleReturn}>
            <ArcadeText Tag="span" addClassName="text-black text-start text-s">{obj.text}</ArcadeText>
        </button>
        <Button ref={returnButton} className="clue-return" onClick={handleReturn}>{isNew ? GAME_DATA.ui.buttons.attachToBoard : GAME_DATA.ui.buttons.returnToBoard}</Button>
    </div>;
}
