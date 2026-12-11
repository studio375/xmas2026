import { useStore } from "@/store/useStore";
import ArcadeText from "../../arcadeText";
import Button from "../../button";

export default function InnerMenu(){
    const {setShowComponents, setMenuOpen, resetGame, musicEnabled, effectsEnabled, setMusicEnabled, setEffectsEnabled } = useStore();
   
    const handleOnClickClues = () => {
        setShowComponents(['clues']);
        setMenuOpen(false);
    }
    
    return <div role="dialog" aria-modal="true" aria-label="Menu di gioco" className=" fixed inset-0 z-10 bg-[#000000c9] py-10 overflow-y-auto pointer-events-auto flex items-center justify-center">
        <div className="flex flex-col items-center justify-start gap-3 classic-window w-auto px-10 py-7">
            <ArcadeText addClassName="text-[35px] text-black">Menu</ArcadeText>
            <Button onClick={handleOnClickClues}>Indizi</Button>
            <Button onClick={() => {
                setShowComponents(['suspected']);
                setMenuOpen(false);
            }}>Sospettati</Button>
            <Button className={musicEnabled ? '' : 'opacity-50'} onClick={() => setMusicEnabled(!musicEnabled)}>Musica: {musicEnabled ? 'On' : 'Off'}</Button>
            <Button className={effectsEnabled ? '' : 'opacity-50'} onClick={() => setEffectsEnabled(!effectsEnabled)} >Effetti: {effectsEnabled ? 'On' : 'Off'}</Button>
            <Button onClick={resetGame}>Ricomincia</Button>
            <Button autoFocus onClick={() => setMenuOpen(false)}>Chiudi</Button>
        </div>
    </div>
}