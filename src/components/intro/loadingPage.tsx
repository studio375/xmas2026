"use client";
import { gsap } from "@/helpers/gsap";
import { useStore } from "@/store/useStore";
import { useEffect, useRef } from "react";
import ArcadeText from "../arcadeText";
import Button from "../button";
import { EventBus } from "@/game/EventBus";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import FullscreenButton from "../fullscreenButton";

const LANGUAGE_COOKIE = 'language-choice';
const LANGUAGE_COOKIE_MAX_AGE = 30; // 30 seconds

const hasLanguageCookie = () => document.cookie.split('; ').some(cookie => cookie.startsWith(`${LANGUAGE_COOKIE}=`));
const setLanguageCookie = (lang: 'it' | 'en') => {
    document.cookie = `${LANGUAGE_COOKIE}=${lang}; max-age=${LANGUAGE_COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
};

export default function LoadingPage() {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const {isSceneReady, setGameStep, setMusicEnabled, setEffectsEnabled, setLanguage} = useStore();
    const ref = useRef<HTMLDivElement | null>(null);
    const popupRef = useRef<HTMLDivElement | null>(null);
    const pointsRef = useRef<HTMLDivElement | null>(null);
    const langPopup = useRef<HTMLDivElement | null>(null);
    const languageChosenRef = useRef(false);

    const handleClickButton = (val:boolean) => {
        setMusicEnabled(val);
        setEffectsEnabled(val);
        gsap.to(ref.current, { opacity: 0, duration: 1, onStart: () => { EventBus.emit('loading-page-skipped'); } }).then(() => {setGameStep('welcomePage');});
    };

    const handleChooseLanguage = (lang: 'it' | 'en') => {
        if(!popupRef.current || !langPopup.current) return;
        setLanguageCookie(lang);
        var urlPar = new URLSearchParams(window.location.search);
        var langParam = urlPar.get('lang');
        if(lang === 'it' && (langParam && langParam !== 'it') ) {
            urlPar.delete('lang');
            window.location.search = urlPar.toString();
            return;
        }
        if(lang === 'en' && (!langParam || langParam !== 'en')) {
            urlPar.set('lang', 'en');
            window.location.search = urlPar.toString();
            return;
        }

        setLanguage(lang);
        
        var tml = gsap.timeline();
        tml.to(langPopup.current, { opacity: 0, duration: 0 })
           .to(popupRef.current, { opacity: 1, duration: 0 }).then(() => {if(popupRef.current) popupRef.current.style.pointerEvents='all'});
    };

    useEffect(() => {
        if (!hasLanguageCookie()) return;
        // The language was already chosen within the last hour: the URL param is the source of truth (see handleChooseLanguage).
        setLanguage(new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'it');
        languageChosenRef.current = true;
    }, [setLanguage]);

    useEffect(() => {
        if (!isSceneReady || !ref.current) return;
        if (languageChosenRef.current) {
            gsap.to(popupRef.current, { opacity: 1, duration: 1, delay: 2, onStart: () => { if(popupRef.current) popupRef.current.style.pointerEvents='all'; } });
        } else {
            gsap.to(langPopup.current, { opacity: 1, duration: 1, delay: 2 });
        }
    }, [isSceneReady]);

    useEffect(() => {
        if(!pointsRef.current) return;
        var tml = gsap.timeline({ repeat: -1});
        tml.to(pointsRef.current.querySelectorAll("span"), { opacity: 1, duration: 0.5, stagger: 0.5 })
           .to(pointsRef.current.querySelectorAll("span"), { opacity: 0, duration: 0.5 });

        return () => {
            tml.kill();
        }
    }, []);

    
   
    return (
        <div ref={ref} className="absolute z-110 w-full h-full bg-black flex items-center justify-center">
            <FullscreenButton force={true} />
            <div className="flex flex-col items-center justify-center">
                <ArcadeText addClassName="text-xl">{GAME_DATA.ui.loading.title}</ArcadeText>
                <ArcadeText addClassName="text-xl [&_span]:opacity-0" ref={pointsRef}><span>.</span><span>.</span><span>.</span></ArcadeText>
            </div>
            <div ref={langPopup} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 classic-window p-5 flex items-center gap-3 opacity-0">
                <Button onClick={() => handleChooseLanguage('it')}>Italiano</Button>
                <Button onClick={() => handleChooseLanguage('en')}>English</Button>
            </div>
            <div ref={popupRef} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 classic-window p-5 flex flex-col items-center opacity-0 pointer-events-none">
                <ArcadeText addClassName="text-l text-black text-center">{GAME_DATA.ui.loading.ready}</ArcadeText>
                <ArcadeText addClassName="text-s text-black text-center mt-3">{GAME_DATA.ui.loading.askAudioLine1}<br></br>{GAME_DATA.ui.loading.askAudioLine2}</ArcadeText>
                <div className="flex items-center justify-center gap-3 mt-3">
                    <Button onClick={() => handleClickButton(true)}>{GAME_DATA.ui.buttons.yes}</Button>
                    <Button onClick={() => handleClickButton(false)}>{GAME_DATA.ui.buttons.no}</Button>
                </div>
            </div>
        </div>
    );
}