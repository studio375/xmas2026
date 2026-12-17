import { EventBus } from "@/game/EventBus";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { useStore } from "@/store/useStore";
import ArcadeText from "../../arcadeText";
import Button from "../../button";
import FullscreenButton from "../../fullscreenButton";

export default function InnerMenu(){
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const {setMenuOpen, resetGame, musicEnabled, effectsEnabled, setMusicEnabled, setEffectsEnabled } = useStore();
    const handleRestart = () => {
        EventBus.emit('reset-game');
        resetGame();
    };
   
    return <div role="dialog" aria-modal="true" aria-label={GAME_DATA.ui.labels.menuDialog} className="fixed inset-0 z-10 bg-[#000000c9] pointer-events-auto flex items-center justify-center">
        <div className="flex flex-col items-center justify-start gap-3 classic-window w-auto px-10 py-7 max-m:py-3">
            <ArcadeText addClassName="text-[35px] max-xl:text-l text-black">{GAME_DATA.ui.labels.menuTitle}</ArcadeText>
            <Button className={musicEnabled ? '' : 'opacity-50'} onClick={() => setMusicEnabled(!musicEnabled)}>{GAME_DATA.ui.menu.music}: {musicEnabled ? GAME_DATA.ui.menu.on : GAME_DATA.ui.menu.off}</Button>
            <Button className={effectsEnabled ? '' : 'opacity-50'} onClick={() => setEffectsEnabled(!effectsEnabled)} >{GAME_DATA.ui.menu.effects}: {effectsEnabled ? GAME_DATA.ui.menu.on : GAME_DATA.ui.menu.off}</Button>
            <FullscreenButton />
            <Button onClick={handleRestart}>{GAME_DATA.ui.buttons.restart}</Button>
            <Button onClick={() => setMenuOpen(false)}>{GAME_DATA.ui.buttons.close}</Button>
        </div>
    </div>
}