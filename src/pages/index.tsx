import Head from "next/head";
import dynamic from "next/dynamic";
import { Press_Start_2P } from 'next/font/google';
import { useState, useSyncExternalStore } from 'react';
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

const GAME_LINK = 'https://xmas.375.studio/';
const noopSubscribe = () => () => {};
function isInAppBrowser() {
    return /Instagram|LinkedInApp/i.test(navigator.userAgent);
}

async function copyGameLink(): Promise<boolean> {
    try {
        await navigator.clipboard.writeText(GAME_LINK);
        return true;
    } catch {
        // Instagram's in-app browser can reject the async Clipboard API, so fall back to execCommand.
        const textarea = document.createElement('textarea');
        textarea.value = GAME_LINK;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(textarea);
        return copied;
    }
}

export default function Home() {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const blocked = useSyncExternalStore(subscribeToOrientation, () => window.matchMedia(portraitTouch).matches, () => false);
    const inInAppBrowser = useSyncExternalStore(noopSubscribe, isInAppBrowser, () => false);
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        setCopied(await copyGameLink());
    }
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
                    {inInAppBrowser && (
                        <div className="instagram-banner" role="note">
                            <p>Per giocare copia il link e aprilo sul tuo browser</p>
                            <p>To play, copy the link and open it in your browser</p>
                            <button type="button" onClick={handleCopy}>
                                {copied ? 'Copiato! / Copied!' : 'Copia link / Copy link'}
                            </button>
                        </div>
                    )}
                </aside>
            </main>
        </>
    );
}
