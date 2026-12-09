import type { ClueVariable } from "@/helpers/gameData";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/helpers/gsap";
import { useStore } from "@/store/useStore";
import ArcadeText from "../arcadeText";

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
    const boardClues = useRef<HTMLDivElement>(null);
    const postIt = useRef<{ elem: HTMLDivElement; animated: boolean }[]>([]);
    const [connections, setConnections] = useState<Connection[]>([]);
    const { clueIndex } = useStore();

    const shouldAnimateLast = visibleCount > clueIndex;

    useLayoutEffect(() => {
        const container = boardClues.current;
        if (!container) return;

        const updateConnections = () => {
            const bounds = container.getBoundingClientRect();
            const result: Connection[] = [];

            postIt.current.forEach((p, index) => {
                if (index === 0) return;
                const rect = p.elem.getBoundingClientRect();
                const prevRect = postIt.current[index - 1].elem.getBoundingClientRect();

                const x1 = prevRect.left + prevRect.width / 2 - bounds.left;
                const y1 = prevRect.top + prevRect.height / 2 - bounds.top;
                const x2 = rect.left + rect.width / 2 - bounds.left;
                const y2 = rect.top + rect.height / 2 - bounds.top;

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
        const container = boardClues.current;
        if (!container || connections.length === 0) return;

        postIt.current.forEach((p, index) => {
            if (shouldAnimateLast && index === clueIndex) {
                const rope = container.querySelector<HTMLDivElement>(
                    `.connection[data-index="${index}"]`
                );
                if (index > 0 && !rope) return;

                const tml = gsap.timeline();
                if (rope) {
                    tml.to(rope, { width: Number(rope.dataset.length), duration: 1, ease: "none" });
                }
                tml.to(p.elem, { opacity: 1, duration: 0.5 }, 0.5);
                p.animated = true;
            }
        });
    }, [visibleCount, connections.length]);

    return (
        <div className="board" ref={boardClues}>
            <h2>Lavagna degli indizi</h2>

            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {connections.map((c) => {
                    const animated = postIt.current[c.index]?.animated;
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
                                width: animated ? c.length : 0,
                                backgroundSize: `auto ${ROPE_HEIGHT}px`,
                                backgroundPosition: "0 0",
                                transformOrigin: "0 50%",
                                transform: `rotate(${c.angle}deg)`,
                            }}
                        />
                    );
                })}
            </div>

            <div className="flex justify-start items-start flex-wrap relative content-start pt-5 gap-x-15 gap-y-7">
                {Array.from({ length: 8 }, (_, index) => {
                    if (!clues[index]) return null;
                    const clue = clues[index];
                    const alreadyVisible = index < clueIndex;
                    return (
                        <div
                            onClick={() => onSelect(index)}
                            className={`w-[calc((100%-450px)/4)] h-[38%] post-it-texture text-[15px]/[18px] cursor-pointer ${alreadyVisible ? "opacity-100" : "opacity-0"}`}
                            key={index}
                            ref={(element: HTMLDivElement | null) => {
                                if (element) postIt.current[index] = { elem: element, animated: alreadyVisible };
                            }}
                        >
                            <ArcadeText addClassName="text-[15px]/[18px]" Tag="span">
                                {clue?.text}
                            </ArcadeText>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}