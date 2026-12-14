import { useStore } from "@/store/useStore";
import { GAME_CONFIG } from "@/helpers/gameConfig";
import type { Difficulty } from "@/helpers/gameConfig";
import ArcadeText from "../arcadeText";
const difficulties: { value: Difficulty; label: string }[] = [
    { value: "easy", label: "Facile" },
    { value: "medium", label: "Media" },
    { value: "hard", label: "Difficile" },  
];
export default function SetDifficulty() {
    const difficulty = useStore(state => state.difficulty);
    const setDifficulty = useStore(state => state.setDifficulty);
    return (
        <div className="flex items-center gap-5 w-full max-xl:my-[clamp(12px,3dvh,26px)]">
            {difficulties.map(option => (
                <button
                    key={option.value}
                    type="button"
                    aria-pressed={difficulty === option.value}
                    className={`difficulty-option cursor-pointer bg-white rounded-[8px] flex-1 w-30 py-3 px-[12px] font-press${difficulty === option.value ? " is-selected" : ""}`}
                    onClick={() => setDifficulty(option.value)}
                >
                    <ArcadeText Tag={'span'} addClassName="block text-s text-black mt-[6px]">{option.label}</ArcadeText>
                    {/* <ArcadeText Tag={'span'} addClassName="block text-xs">
                        {
                            option.value !== "hard" ? 'Si aggiungerà una pallina da schivare ogni ' + GAME_CONFIG.bombEveryX[option.value] + ' collezionabili raccolti' : 'Si aggiungerà una pallina da schivare ogni collezionabile raccolto'
                        }
                    </ArcadeText> */}
                    {}
                </button>
            ))}
        </div>
    );
}
