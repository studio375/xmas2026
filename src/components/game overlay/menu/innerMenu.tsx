import { EventBus } from "@/game/EventBus";
import { useStore } from "@/store/useStore";
import ArcadeText from "../../arcadeText";
import Button from "../../button";
import FullscreenButton from "../../fullscreenButton";

export default function InnerMenu(){
    const {setMenuOpen, resetGame, musicEnabled, effectsEnabled, setMusicEnabled, setEffectsEnabled } = useStore();
    const handleRestart = () => {
        EventBus.emit('reset-game');
        resetGame();
    };
   
    return <div role="dialog" aria-modal="true" aria-label="Menu di gioco" className="fixed inset-0 z-10 bg-[#000000c9] pointer-events-auto flex items-center justify-center">
        <div className="flex flex-col items-center justify-start gap-3 classic-window w-auto px-10 py-7 max-m:py-3">
            <ArcadeText addClassName="text-[35px] max-xl:text-l text-black">Menu</ArcadeText>
            <Button className={musicEnabled ? '' : 'opacity-50'} onClick={() => setMusicEnabled(!musicEnabled)}>Musica: {musicEnabled ? 'On' : 'Off'}</Button>
            <Button className={effectsEnabled ? '' : 'opacity-50'} onClick={() => setEffectsEnabled(!effectsEnabled)} >Effetti: {effectsEnabled ? 'On' : 'Off'}</Button>
            <FullscreenButton />
            <Button onClick={handleRestart}>Ricomincia</Button>
            <Button autoFocus onClick={() => setMenuOpen(false)}>Chiudi</Button>
        </div>
    </div>
}