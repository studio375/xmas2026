import { useStore } from "@/store/useStore";
import ArcadeText from "./arcadeText";
import { useRef } from "react";
import { gsap } from "@/helpers/gsap";
import { Character } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import Button from "./button";
import { EventBus } from "@/game/EventBus";
import { characterPolaroidSrc } from "@/helpers/assets";


export default function ChooseGuiltyPage() {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const selectedPlayer = useStore(state => state.selectedPlayer);
    const { selectedGuilty, setSelectedGuilty, guilty, restartGame, setShowComponents } = useStore();
    const characters = GAME_DATA.characters.filter(character => character.id !== selectedPlayer?.id);
    const handleClickCharacted = (character:Character) => {
        if(selectedGuilty?.id === character.id) {
            setSelectedGuilty(null);
        } else {
            setSelectedGuilty(character);
        }
    }
    const ref = useRef<HTMLDivElement>(null);
    const firstSectionRef = useRef<HTMLDivElement>(null);
    const secondSectionRef = useRef<HTMLDivElement>(null);
    const fadeText = useRef<HTMLHeadingElement>(null);
    const handleConfirm = () => {
        if(!selectedGuilty || !guilty) return;
        setShowComponents([]);
        var tml = gsap.timeline();

        //faccio un preload dell'immagine di arresto che arriverà dopo
        const isWin = selectedGuilty === guilty;
        const portrait = new window.Image();
        portrait.fetchPriority = "low";
        portrait.src = `/assets/characters/${selectedGuilty?.name}/${selectedGuilty?.name.toLocaleLowerCase()}-${isWin ? "win" : "lose"}.webp`;

        tml.to(firstSectionRef.current, { opacity: 0, duration: 1 })
            .to(secondSectionRef.current, { opacity: 1, duration: 1, delay: 0.5 })
            .to(fadeText.current, { opacity: 1, duration: 2 })
            .to(ref.current, { opacity: 0, duration: 1 })
            .then(() => {
                EventBus.emit('reaveal-guilty', guilty);
                restartGame();
            });
    }
    return <div ref={ref} className="absolute top-0 left-0 w-full h-full ">
        <div ref={firstSectionRef} className="classic-window flex flex-col items-center justify-between px-15 py-5 max-xl:px-4 max-xl:py-2 max-xl:gap-1 absolute top-1/2 left-1/2 -translate-1/2 -translate-x-1/2 w-[80%] h-[80%] z-10">
            <ArcadeText addClassName="text-black text-m">{GAME_DATA.ui.chooseGuilty.title}</ArcadeText>
            <div className="accusation-grid flex flex-wrap justify-center gap-x-15 gap-y-3">
                {characters.map(character => (
                    <div key={character.id} className={`w-[calc((100%-450px)/4)] flex items-center justify-center relative cursor-pointer shadow-[1px_1px_20px_0px_#00000021]`} onClick={() => handleClickCharacted(character)}>
                        <img src={characterPolaroidSrc(character.name)} alt={character.name} className="w-full h-full object-cover" />
                        <ArcadeText addClassName="absolute bottom-1 text-black" Tag="span">{character.name}</ArcadeText>
                        <svg className={`suspected-circle ${selectedGuilty?.id === character.id ? 'selected' : ''}`} viewBox="0 0 100 100" aria-hidden="true">
                            <path d="M 75,12 C 40,-2 3,21 7,53 C 10,91 69,99 89,70 C 111,36 82,5 49,9" />
                        </svg>
                    </div>
                ))}
            </div>
            <Button onClick={handleConfirm} className={`${selectedGuilty ? '' : 'opacity-50 pointer-events-none'}`}>{GAME_DATA.ui.buttons.confirm}</Button>
        </div>
        <div ref={secondSectionRef} className="classic-window absolute top-1/2 left-1/2 -translate-1/2 -translate-x-1/2 w-[80%] h-[80%] p-10 flex flex-col items-center justify-center gap-5 opacity-0">
            <ArcadeText addClassName="text-[50px] max-xl:text-l text-black text-center">{GAME_DATA.ui.chooseGuilty.concluded}</ArcadeText>
            <ArcadeText ref={fadeText} addClassName="text-[50px] max-xl:text-l text-black text-center opacity-0">{GAME_DATA.ui.chooseGuilty.footage}</ArcadeText>
        </div>
    </div>
}