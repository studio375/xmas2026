import Image from "next/image";
import { useRef, useState } from "react";
import { GAME_DATA } from "@/helpers/gameData";
import { useStore, type SuspectStatus } from "@/store/useStore";
import Button from "./button";
import ChooseGuiltyPopup from "./chooseGuiltyPopup";
import ArcadeText from "./arcadeText";

const statusLabels: Record<SuspectStatus, string> = {
    neutral: 'Da valutare',
    excluded: 'Escluso',
    suspected: 'Sospettato',
};

const nextLabels: Record<SuspectStatus, string> = {
    neutral: 'escludi',
    excluded: 'segna come sospettato',
    suspected: 'rimuovi annotazione',
};

export default function SuspectedSection({onClose}: {onClose: () => void}){
    const selectedPlayer = useStore(state => state.selectedPlayer);
    const statuses = useStore(state => state.suspectStatuses);
    const cycleSuspect = useStore(state => state.cycleSuspect);
    const section = useRef<HTMLDivElement>(null);
    const [announcement, setAnnouncement] = useState('');
    const characters = GAME_DATA.characters.filter(character => character.id !== selectedPlayer?.id);
    const [popUpOpen, setPopUpOpen] = useState(false);
    return <>
        <div
            ref={section}
            role="dialog"
            aria-modal="true"
            aria-labelledby="suspected-title"
            aria-describedby="suspected-instructions"
            className="suspected-section fixed inset-0 z-12"
            onKeyDown={event => {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    onClose();
                }
                if (event.key === 'Tab') {
                    const buttons = section.current?.querySelectorAll<HTMLButtonElement>('button');
                    if (!buttons?.length) return;
                    const first = buttons[0];
                    const last = buttons[buttons.length - 1];
                    if (event.shiftKey && document.activeElement === first) {
                        event.preventDefault();
                        last.focus();
                    } else if (!event.shiftKey && document.activeElement === last) {
                        event.preventDefault();
                        first.focus();
                    }
                }
            }}
        >
            <div className="suspected-notebook">
                <header className="suspected-heading">
                    <ArcadeText Tag={'span'} addClassName="suspected-eyebrow">Appunti di indagine</ArcadeText>
                    <ArcadeText Tag={'h2'}>Il taccuino dei sospettati</ArcadeText>
                    <ArcadeText Tag={'p'} addClassName="suspected-instructions">Clicca una foto per cambiare annotazione. Le tue scelte restano salvate durante la partita.</ArcadeText>
                    <ArcadeText Tag={'p'} addClassName="suspected-legend">
                        <span>Da valutare</span><span aria-hidden="true">→</span>
                        <span className="legend-excluded">Escluso</span><span aria-hidden="true">→</span>
                        <span className="legend-suspected">Sospettato</span><span aria-hidden="true">→</span>
                        <span>Da valutare</span>
                    </ArcadeText>
                </header>
                <div className="suspected-photos">
                    {characters.map(character => {
                        const status = statuses[character.id] ?? 'neutral';
                        return <button
                            key={character.id}
                            type="button"
                            className={`suspected-card is-${status}`}
                            aria-label={`${character.name}: ${statusLabels[status]}. Clicca per ${nextLabels[status]}.`}
                            onClick={() => {
                                cycleSuspect(character.id);
                                const next = useStore.getState().suspectStatuses[character.id] ?? 'neutral';
                                setAnnouncement(`${character.name}: ${statusLabels[next]}`);
                            }}
                        >
                            <span className="suspected-polaroid">
                                <Image
                                    src={`/assets/characters/${character.name}/${character.name.toLowerCase()}-polaroid.png`}
                                    width={355}
                                    height={413}
                                    alt=""
                                    draggable={false}
                                />
                                <svg className="suspected-circle" viewBox="0 0 100 100" aria-hidden="true">
                                    <path d="M 75,12 C 40,-2 3,21 7,53 C 10,91 69,99 89,70 C 111,36 82,5 49,9" />
                                </svg>
                                <ArcadeText addClassName="suspected-name">{character.name}</ArcadeText>
                            </span>
                            <ArcadeText addClassName="suspected-status">{statusLabels[status]}</ArcadeText>
                        </button>;
                    })}
                </div>
                <button type="button" autoFocus aria-label="Chiudi taccuino" onClick={onClose} className="suspected-close">
                    <Image src="/assets/close.svg" width={32} height={32} alt="" />
                </button>
                <div className="flex justify-center">
                    <Button className="!text-[12px] !py-[8px] -mb-[7px]" onClick={() => setPopUpOpen(true)}>Ho capito chi è stato!</Button>
                </div>
                <span className="sr-only" role="status">{announcement}</span>
            </div>
        </div>
        {popUpOpen && <ChooseGuiltyPopup fromSuspected={true} onClickClose={() => setPopUpOpen(false)} />}
    </>;
}
