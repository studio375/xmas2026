import { useEffect, useState, useSyncExternalStore } from 'react';
import Button from './button';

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
    const mode = useSyncExternalStore(subscribe, getMode, () => 'unavailable');
    const [pending, setPending] = useState(false);
    const [message, setMessage] = useState('');
    if (mode === 'unavailable') return null;
    const toggle = async () => {
        setMessage('');
        setPending(true);
        try {
            if (mode === 'exit') await document.exitFullscreen();
            else await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
        } catch (error) {
            if (!(error instanceof DOMException || error instanceof TypeError)) throw error;
            setMessage(mode === 'exit'
                ? 'Per uscire dallo schermo intero, usa i comandi del browser.'
                : 'Schermo intero non disponibile. Prova ad aprire il link nel browser del telefono.');
        } finally {
            setPending(false);
        }
    };

    useEffect(() => {
        if(force){
            (async () => {
                try {
                    await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
                } catch (error) {
                    console.error('Failed to enter fullscreen mode:', error);
                }
            })();
        }
    }, [force]);

    if(force) return null;

    return <div className="flex flex-col items-center gap-1">
        <Button onClick={toggle} disabled={pending}>{mode === 'exit' ? 'Esci da schermo intero' : 'Schermo intero'}</Button>
        {message && <p role="status" className="max-w-[32ch] rounded bg-black/80 px-1 py-[4px] text-center text-xs text-white">{message}</p>}
    </div>;
}
