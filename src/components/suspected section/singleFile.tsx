import { Character } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { useStore, type SuspectStatus } from "@/store/useStore";
import Image from "next/image";
import parse from "html-react-parser";
import ArcadeText from "../arcadeText";

interface FileProps {
    character: Character;
    status: SuspectStatus;
    onStatusChange: () => void;
}

export const getSuspectStatusLabels = (gameData: typeof GAME_DATA_IT): Record<SuspectStatus, string> => ({
    neutral: gameData.ui.suspected.statusNeutral,
    excluded: gameData.ui.suspected.statusExcluded,
    suspected: gameData.ui.suspected.statusSuspect,
});


export default function SingleFile({ character, status, onStatusChange }: FileProps) {
    const { language } = useStore();
    console.log(language);
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const statusLabels = getSuspectStatusLabels(GAME_DATA);
    return <article className="suspected-file relative flex max-l:flex-col max-l:max-w-[680px] mx-auto l:max-xl:h-[46dvh] xl:min-h-[45vh] w-full my-1.5 rounded-[5px]">
        <div className="suspected-file-identity w-1/2 max-l:w-full max-l:py-3 flex flex-col items-center justify-center gap-[25px] relative overflow-hidden">
            <button className={`polaroid cursor-pointer relative w-22 is-${status}`} onClick={onStatusChange}>
                <Image src={`/assets/characters/${character.name}/${character.name.toLowerCase()}-polaroid.png`} width={355} height={413} alt={GAME_DATA.ui.labels.mugshot(character.name)} draggable={false} />
                <svg className="suspected-circle" viewBox="0 0 100 100" aria-hidden="true">
                    <path d="M 75,12 C 40,-2 3,21 7,53 C 10,91 69,99 89,70 C 111,36 82,5 49,9" />
                </svg>
            </button>
            <div className="suspected-file-name border-b-1 border-b-solid border-b-[#795b3b99] text-center pb-[5px] w-25">
                <ArcadeText Tag="h3" addClassName="text-m">{character.name}</ArcadeText>
            </div>
            <div className={`suspected-label is-${status} absolute top-4 -left-5 w-20 h-3 bg-black -rotate-45 flex items-center justify-center`}>
                <ArcadeText Tag="span" addClassName="text-xs">{statusLabels[status]}</ArcadeText>
            </div>
        </div>
        <div className="suspected-file-paper w-1/2 max-l:w-full py-[35px] pt-[3px] px-[30px]">
            <div className="suspected-notes">
                <ArcadeText Tag="span" addClassName="absolute text-xs top-[15px] w-full text-center left-1/2 -translate-x-1/2 block"><strong>{character.role}</strong></ArcadeText>
                <ArcadeText Tag="div" addClassName="suspected-description">{character.description ? parse(character.description) : GAME_DATA.ui.suspected.noNotes}</ArcadeText>
            </div>
        </div>
    </article>
}