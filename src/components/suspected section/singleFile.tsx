import { Character } from "@/helpers/gameData";
import Image from "next/image";
import parse from "html-react-parser";
import ArcadeText from "../arcadeText";

interface FileProps{
    character: Character;
}

export default function SingleFile({ character }: FileProps) {
    return <article className="suspected-file relative flex max-xl:min-h-45 xl:min-h-[45vh] w-full mt-2 mb-1 rounded-[5px]">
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
}