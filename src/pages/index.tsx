import Head from "next/head";
import dynamic from "next/dynamic";
import { Press_Start_2P } from 'next/font/google';
import { useSyncExternalStore } from 'react';

const press_start = Press_Start_2P({
    weight: '400',
    variable: '--font-press',
    subsets: ['latin'],
});

const AppWithoutSSR = dynamic(() => import("@/App"), { ssr: false });

const portraitTouch = '(pointer: coarse) and (orientation: portrait)';
function subscribeToOrientation(notify: () => void) {
    const media = window.matchMedia(portraitTouch);
    media.addEventListener('change', notify);
    return () => media.removeEventListener('change', notify);
}

export default function Home() {
    const blocked = useSyncExternalStore(subscribeToOrientation, () => window.matchMedia(portraitTouch).matches, () => false);
    return (
        <>
            <Head>
                <title>Xmas 2026</title>
                <meta name="description" content="Scegli il tuo personaggio, raccogli gli indizi e scopri il colpevole." />
                <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
                <link rel="icon" href="/favicon.png" />
            </Head>
            <main className={`${press_start.variable}`}>
                <div inert={blocked}>
                    <AppWithoutSSR orientationBlocked={blocked} />
                </div>
                <aside className="orientation-screen font-press">
                    <h1>Ruota il dispositivo</h1>
                    <p>Per giocare, tienilo in orizzontale.</p>
                </aside>
            </main>
        </>
    );
}
