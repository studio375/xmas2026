import type { ClueVariable } from "@/helpers/gameData";
import Clue from "./clue";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import parse from "html-react-parser";
import { gsap } from "@/helpers/gsap";
import { useStore } from "@/store/useStore";
import ArcadeText from "../arcadeText";
interface BoardProps {
    clues: ClueVariable[];
    visibleCount: number;
    onSelect: (index: number) => void;
}

export default function Board({clues, visibleCount, onSelect}: BoardProps){
    const boardClues = useRef<HTMLDivElement>(null); //ref per la lavagna
    const postIt = useRef<{elem:HTMLDivElement, animated:boolean}[]>([]); //ref con un array con tutti i post it
    const [connectionHtml, setConnectionHtml] = useState(""); //state del tratteggio che si costruisce
    const {clueIndex} = useStore();
    
    const shouldAnimateLast = visibleCount > clueIndex; //se clueIndex e visibleCount sono uguali devo mostrare i post it senza animazioni, se invece visible count è piu alto devo animare solo l'ultimo

    useLayoutEffect(() => {
        const container = boardClues.current;
        if (!container) return;
        const updateConnections = () => {
            const bounds = container.getBoundingClientRect(); //mi prendo le coordinate della lavagna
            const allPaths = postIt.current.map((p:{elem: HTMLDivElement, animated: boolean}, index:number) => { //mi creo tutti i path dei collegamenti tratteggiati
                if(index === 0) return null;
                const rect = p.elem.getBoundingClientRect(); //coordinate del post-it corrente
                const prevRect = postIt.current[index-1].elem.getBoundingClientRect(); //coordinate del post-it precedente
                const path = `M ${prevRect.left + prevRect.width / 2 - bounds.left},${prevRect.top + prevRect.height / 2 - bounds.top} L ${rect.left + rect.width / 2 - bounds.left},${rect.top + rect.height / 2 - bounds.top}`;
                return {
                    mask: `<mask id="board-connection-mask-${index}" maskUnits="userSpaceOnUse" x="0" y="0" width="${bounds.width}" height="${bounds.height}"><path class="board-connection-reveal" data-index="${index}" d="${path}" pathLength="1" style="fill:none;stroke:white;stroke-width:8;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:${p.animated ? 0 : 1}"></path></mask>`,
                    path: `<path class="board-connection" data-index="${index}" fill="none" stroke-dasharray="1500" stroke-dashoffset="${p.animated ? 0 : 1500}" stroke="url(#board-connection-pattern)" d="${path}"></path>`,
                };
            });
            const masks = allPaths.map((connection) => connection?.mask ?? "").join("");
            const paths = allPaths.map((connection) => connection?.path ?? "").join("");
            setConnectionHtml(`${paths}`);
        };
        updateConnections();
        window.addEventListener("resize", updateConnections);
        return () => window.removeEventListener("resize", updateConnections);
    }, []);

    useEffect(() => {
        const container = boardClues.current;

        if (!container || !connectionHtml) return;
        postIt.current.forEach((p, index) => {
            if(shouldAnimateLast && index === clueIndex){
                const revealPath = container.querySelector(`.board-connection[data-index="${index}"]`);
                if (index > 0 && !revealPath) return;
                const tml = gsap.timeline();
                if (revealPath) {
                    tml.to(revealPath, {strokeDashoffset: 0, duration: 1, ease: "none"});
                }
                tml.to(p.elem, {opacity: 1, duration: 0.5}, 0.5);
                p.animated = true;
            }
        });
    }, [visibleCount]);
        
    return <div className="board" ref={boardClues}>
        <h2>Lavagna degli indizi</h2>
        <svg className="board-connections" aria-hidden="true" focusable="false">
            <defs>
                <pattern id="board-connection-pattern" patternUnits="userSpaceOnUse" width="8" height="8">
                    <image href="/corda.svg" width="8" height="8" />
                </pattern>
            </defs>
            {parse(connectionHtml)}
        </svg>
        <div className="flex justify-start items-start flex-wrap relative content-start pt-5 gap-x-15 gap-y-7">
            {Array.from({length: 8}, (_, index) => {
                if(!clues[index]) return null; //controllo che esista l'indizio corrispondente all'indice corrente
                const clue = clues[index];
                const alreadyVisible = index < clueIndex; //il post it deve essere gia visibile solo se il suo index è minore del clueIndex attuale perchè vuol dire che è già stato rivelato
                return <div onClick={() => onSelect(index)} className={`w-[calc((100%-450px)/4)] h-[38%] post-it-texture text-[15px]/[18px] cursor-pointer ${alreadyVisible ? "opacity-100" : "opacity-0"}`} key={index} ref={(element:HTMLDivElement | null) => {if (element) postIt.current[index] = {elem: element, animated: alreadyVisible};}} >
                    <ArcadeText addClassName="text-[15px]/[18px]" Tag="span">{clue?.text}</ArcadeText>
                </div>
            })}
        </div>
    </div>
}