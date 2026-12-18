import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useStore } from '@/store/useStore';
import { GAME_DATA as GAME_DATA_IT } from '@/helpers/it/gameData';
import { GAME_DATA as GAME_DATA_EN } from '@/helpers/en/gameData_en';
import Button from './button';

// Browsers only allow requestFullscreen() inside a user gesture, so forced mode waits for the first tap.
const gestureEvents = ['pointerup', 'touchend', 'keydown'] as const;

const touchPointer = '(pointer: coarse)';

function getMode() {
    if (!window.matchMedia(touchPointer).matches || !document.fullscreenEnabled ||
        typeof document.documentElement.requestFullscreen !== 'function' || typeof document.exitFullscreen !== 'function') {
        return 'unavailable';
    }
    return document.fullscreenElement ? 'exit' : 'enter';
}

function subscribe(notify: () => void) {
    const pointer = window.matchMedia(touchPointer);
    pointer.addEventListener('change', notify);
    document.addEventListener('fullscreenchange', notify);
    return () => {
        pointer.removeEventListener('change', notify);
        document.removeEventListener('fullscreenchange', notify);
    };
}

export default function FullscreenButton({force=false}) {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const mode = useSyncExternalStore(subscribe, getMode, () => 'unavailable');
    const [pending, setPending] = useState(false);
    const [message, setMessage] = useState('');
    const ref = useRef<HTMLDivElement>(null);
    const autoEnterAttempted = useRef(false);

    useEffect(() => {
        if (!force || mode !== 'enter' || autoEnterAttempted.current) return;
        // Single automatic attempt: if the user leaves fullscreen later, we don't force it again.
        const enter = () => {
            autoEnterAttempted.current = true;
            gestureEvents.forEach(event => window.removeEventListener(event, enter));
            document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
        };
        gestureEvents.forEach(event => window.addEventListener(event, enter));
        return () => gestureEvents.forEach(event => window.removeEventListener(event, enter));
    }, [force, mode]);

    if (mode === 'unavailable') return null;
    const toggle = async () => {
        setMessage('');
        setPending(true);
        try {
            if (mode === 'exit') await document.exitFullscreen();
            else await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
        } catch (error) {
            if (!(error instanceof DOMException || error instanceof TypeError)) throw error;
            setMessage(mode === 'exit' ? GAME_DATA.ui.fullscreen.exitHint : GAME_DATA.ui.fullscreen.unavailable);
        } finally {
            setPending(false);
        }
    };

    if (force) return null;

    return <div ref={ref} className="flex flex-col items-center gap-1">
        <Button onClick={toggle} disabled={pending}>{mode === 'exit' ? GAME_DATA.ui.fullscreen.exit : GAME_DATA.ui.fullscreen.enter}</Button>
        {message && <p role="status" className="max-w-[32ch] rounded bg-black/80 px-1 py-[4px] text-center text-xs text-white">{message}</p>}
    </div>;
}
