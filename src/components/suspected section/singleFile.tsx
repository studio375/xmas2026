import { Character } from "@/helpers/gameData";
import Image from "next/image";
import parse from "html-react-parser";
import ArcadeText from "../arcadeText";

interface FileProps{
    character: Character;
}

export default function SingleFile({ character }: FileProps) {
    return <article className="suspected-file relative flex min-h-45 w-full mt-2 mb-1 rounded-[5px]">
        <div className="suspected-file-identity w-1/2 flex flex-col items-center justify-center gap-[25px]">
            <div className="polaroid relative w-22">
                <Image src={`/assets/characters/${character.name}/${character.name.toLowerCase()}-polaroid.png`} width={355} height={413} alt={`Foto segnaletica di ${character.name}`} draggable={false} />
            </div>
            <div className="suspected-file-name border-b-1 border-b-solid border-b-[#795b3b99] text-center pb-[5px] w-25">
                <ArcadeText Tag="h3" addClassName="text-m">{character.name}</ArcadeText>
            </div>
        </div>
        <div className="suspected-file-paper w-1/2 py-[35px] px-[30px]">
            <div className="suspected-notes">
                <div className="suspected-description" tabIndex={0} role="region" aria-label={`Appunti su ${character.name}`}>{character.description ? parse(character.description) : "Nessuna nota disponibile."}</div>
            </div>
        </div>
    </article>
	// return <article
    //         key={character.id}
    //         ref={element => { cards.current[index] = element; }}
    //         className="suspected-file"
    //         aria-label={`Fascicolo ${index + 1} di ${characters.length}: ${character.name}`}
    //     >
    //         <div className="suspected-file-top">
    //             <button
    //                 type="button"
    //                 className={`suspected-portrait is-${status}`}
    //                 aria-label={`${character.name}: ${statusLabels[status]}. Clicca per ${nextLabels[status]}.`}
    //                 onClick={() => {
    //                     cycleSuspect(character.id);
    //                     const next = useStore.getState().suspectStatuses[character.id] ?? "neutral";
    //                     setAnnouncement(`${character.name}: ${statusLabels[next]}`);
    //                 }}
    //             >
    //                 <Image
    //                     src={`/assets/characters/${character.name}/${character.name.toLowerCase()}-polaroid.png`}
    //                     width={355}
    //                     height={413}
    //                     alt={`Foto segnaletica di ${character.name}`}
    //                     draggable={false}
    //                 />
    //                 {status === "suspected" && <span className="suspected-mark" aria-hidden="true" />}
    //             </button>
    //             <div className="suspected-file-heading">
    //                 <span className="suspected-file-number">Fascicolo {String(index + 1).padStart(2, "0")}</span>
    //                 <ArcadeText Tag="h3">{character.name}</ArcadeText>
    //                 <span className="suspected-file-rule" />
    //                 <span className={`suspected-status is-${status}`}>{statusLabels[status]}</span>
    //             </div>
    //         </div>

    //         <div className="suspected-notes">
    //             <div className="suspected-description">
    //                 {character.description
    //                     ? character.description.split(/<br\s*\/?>/i).map((line, lineIndex) => <span key={lineIndex}>{line}<br /></span>)
    //                     : "Nessuna nota disponibile."}
    //             </div>
    //             <button
    //                 type="button"
    //                 className={`suspected-annotation is-${status}`}
    //                 aria-label={`Annotazione: ${statusLabels[status]}. Clicca per ${nextLabels[status]}.`}
    //                 onClick={() => {
    //                     cycleSuspect(character.id);
    //                     const next = useStore.getState().suspectStatuses[character.id] ?? "neutral";
    //                     setAnnouncement(`${character.name}: ${statusLabels[next]}`);
    //                 }}
    //             >
    //                 <span>Annotazione</span>
    //                 <strong>{statusLabels[status]}</strong>
    //                 <span aria-hidden="true">↻</span>
    //             </button>
    //         </div>
    //     </article>
}