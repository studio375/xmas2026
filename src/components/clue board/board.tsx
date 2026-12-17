import { ClueVariable } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/helpers/gsap";
import { useStore } from "@/store/useStore";
import ArcadeText from "../arcadeText";
import Image from "next/image";

interface BoardProps {
    clues: ClueVariable[];
    visibleCount: number;
    onSelect: (index: number) => void;
}

interface Connection {
    index: number;
    x: number;
    y: number;
    length: number;
    angle: number; // in gradi
}

const ROPE_HEIGHT = 8;

export default function Board({ clues, visibleCount, onSelect }: BoardProps) {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const boardClues = useRef<HTMLDivElement>(null);
    const postIt = useRef<HTMLDivElement[]>([]);
    const [connections, setConnections] = useState<Connection[]>([]);
    const { clueIndex } = useStore();
    const shouldAnimateLast = visibleCount > clueIndex;

    useLayoutEffect(() => {
        const container = boardClues.current;
        if (!container) return;

        const updateConnections = () => {
            const bounds = container.getBoundingClientRect();
            const result: Connection[] = [];

            postIt.current.forEach((element, index) => {
                if (index === 0) return;
                const rect = element.getBoundingClientRect();
                const prevRect = postIt.current[index - 1].getBoundingClientRect();

                const x1 = prevRect.left + prevRect.width / 2 - bounds.left;
                const y1 = prevRect.top + 20 - bounds.top;
                const x2 = rect.left + rect.width / 2 - bounds.left;
                const y2 = rect.top + 20 - bounds.top;

                result.push({
                    index,
                    x: x1,
                    y: y1,
                    length: Math.hypot(x2 - x1, y2 - y1),
                    angle: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI,
                });
            });

            setConnections(result);
        };

        updateConnections();
        window.addEventListener("resize", updateConnections);
        return () => window.removeEventListener("resize", updateConnections);
    }, []);

    useEffect(() => {
        if (!shouldAnimateLast) return;

        const container = boardClues.current!;
        const element = postIt.current[clueIndex];
        const rope = container.querySelector<HTMLDivElement>(
            `.connection[data-index="${clueIndex}"]`
        );
        if (clueIndex > 0 && !rope) return;

        const tml = gsap.timeline({
            onComplete: () => { element.style.pointerEvents = "auto"; },
        });
        const viewport = container.closest<HTMLDivElement>(".board-viewport")!;
        const noteBounds = element.getBoundingClientRect();
        const visibleTop = viewport.getBoundingClientRect().top + viewport.clientTop;
        const visibleBottom = visibleTop + viewport.clientHeight;
        const margin = 12;

        if (noteBounds.top < visibleTop + margin || noteBounds.bottom > visibleBottom - margin) {
            const noteTop = noteBounds.top - visibleTop + viewport.scrollTop;
            const inset = Math.max(margin, (viewport.clientHeight - noteBounds.height) / 2);
            const scrollTop = Math.max(0, Math.min(noteTop - inset, viewport.scrollHeight - viewport.clientHeight));
            tml.to(viewport, { scrollTop, duration: 1, ease: "ease" }, 0);
        }
        if (rope) {
            tml.to(rope, { width: Number(rope.dataset.length), duration: 1.5, ease: "none" }, 0);
        }
        const img = element.querySelector<HTMLImageElement>("img")!;
        tml.to([img, element], { opacity: 1, duration: 0.5 }, 1);

        return () => { tml.kill(); };
    }, [shouldAnimateLast, clueIndex, connections.length]);

    return (
        <div className="board" ref={boardClues}>
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {connections.map((c) => {
                    return (
                        <div
                            key={c.index}
                            data-index={c.index}
                            data-length={c.length}
                            className="connection absolute bg-[url(/assets/corda.svg)] bg-repeat-x"
                            style={{
                                left: c.x,
                                top: c.y - ROPE_HEIGHT / 2,
                                height: ROPE_HEIGHT,
                                width: c.index < clueIndex ? c.length : 0,
                                backgroundSize: `auto ${ROPE_HEIGHT-0.1}px`,
                                backgroundPosition: "0 0",
                                transformOrigin: "0 50%",
                                transform: `rotate(${c.angle}deg)`,
                            }}
                        />
                    );
                })}
            </div>

            <div className="board-notes relative grid auto-rows-fr grid-cols-4 max-[960px]:grid-cols-2 items-stretch justify-items-center pt-5 gap-x-[clamp(50px,5vw,170px)] gap-y-[clamp(32px,5dvh,100px)]">
                {Array.from({ length: 8 }, (_, index) => {
                    if (!clues[index]) return null;
                    const clue = clues[index];
                    const alreadyVisible = index < clueIndex;
                    return (
                        <div onClick={() => onSelect(index)} className={`w-full max-w-[300px] min-h-[clamp(92px,12dvh,150px)] post-it-texture text-[15px]/[18px] !pt-5 cursor-zoom-in ${alreadyVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`} key={index} ref={(element: HTMLDivElement | null) => { if (element) postIt.current[index] = element; }} >
                            <Image src="/assets/pin.png" className={`absolute ${alreadyVisible ? "opacity-100" : "opacity-0"} top-0 left-1/2 -translate-x-1/2 w-4 h-auto`} alt={GAME_DATA.ui.labels.pin} width={24} height={24} />
                            <ArcadeText addClassName="text-[12px]/[15px]" Tag="span">
                                {clue?.text}
                            </ArcadeText>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}