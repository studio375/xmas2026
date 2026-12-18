import Head from "next/head";
import dynamic from "next/dynamic";
import { Press_Start_2P } from 'next/font/google';
import { useSyncExternalStore } from 'react';
import { GAME_DATA as GAME_DATA_IT } from '@/helpers/it/gameData';
import { GAME_DATA as GAME_DATA_EN } from '@/helpers/en/gameData_en';
import { useStore } from '@/store/useStore';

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
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const blocked = useSyncExternalStore(subscribeToOrientation, () => window.matchMedia(portraitTouch).matches, () => false);
    return (
        <>
            <Head>
                <title>{GAME_DATA.ui.site.pageTitle}</title>
                <meta name="description" content={GAME_DATA.ui.site.pageDescription} />
                <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
                <link rel="icon" href="/favicon.png" />
            </Head>
            <main className={`${press_start.variable}`}>
                {/* display:none keeps the app mounted (game state survives rotation) but stops its
                    off-screen elements from widening the mobile layout viewport, which made the
                    rotate-device screen load zoomed in. */}
                <div inert={blocked} hidden={blocked}>
                    <AppWithoutSSR orientationBlocked={blocked} />
                </div>
                <aside className="orientation-screen font-press">
                    <video
                        src={`/assets/rotatePhone.mp4`}
                        autoPlay
                        playsInline
                        loop
                        className="w-full h-full object-contain"
                        muted={true}
                    />
                </aside>
            </main>
        </>
    );
}
