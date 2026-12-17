import { useStore } from "@/store/useStore";
import { GAME_CONFIG } from "@/helpers/gameConfig";
import type { Difficulty } from "@/helpers/gameConfig";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import ArcadeText from "../arcadeText";
const DIFFICULTY_VALUES: Difficulty[] = ["easy", "medium", "hard"];
export default function SetDifficulty() {
    const difficulty = useStore(state => state.difficulty);
    const setDifficulty = useStore(state => state.setDifficulty);
    const language = useStore(state => state.language);
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    return (
        <div className="flex items-center gap-5 w-full max-xl:my-[clamp(12px,3dvh,26px)]">
            {DIFFICULTY_VALUES.map(value => (
                <button
                    key={value}
                    type="button"
                    aria-pressed={difficulty === value}
                    className={`difficulty-option cursor-pointer bg-white rounded-[8px] flex-1 w-30 py-3 px-[12px] font-press${difficulty === value ? " is-selected" : ""}`}
                    onClick={() => setDifficulty(value)}
                >
                    <ArcadeText Tag={'span'} addClassName="block text-s text-black mt-[6px]">{GAME_DATA.ui.choosePlayer.difficultyLabels[value]}</ArcadeText>
                </button>
            ))}
        </div>
    );
}
