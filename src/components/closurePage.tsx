import { GAME_DATA as GAME_DATA_IT } from '../helpers/it/gameData';
import { GAME_DATA as GAME_DATA_EN } from '../helpers/en/gameData_en';
import { useStore } from '../store/useStore';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from '@/helpers/gsap';
import Button from './button';
import ArcadeText from './arcadeText';

export default function ClosurePage(){
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const text = GAME_DATA.clousureText;
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if(!ref.current) return;
        gsap.to(ref.current, { opacity: 1, duration: 1 });
    }, []);
    const handleRestart = () => {
        window.location.reload();
    }
    return <div ref={ref} className="absolute top-0 left-0 w-full h-full flex justify-center items-center opacity-0">
        <div className="classic-window w-2/3 max-m:w-[88%] py-7 px-3 flex flex-col items-center justify-center gap-2 [&_*]:text-center rounded-[var(--rounded-big)]">
            <ArcadeText addClassName="text-xl text-black" Tag="h2">{text.title}</ArcadeText>
            <ArcadeText Tag="span" addClassName="text-m text-black">{text.paragraph}</ArcadeText>
            <div className="flex items-center justify-center gap-2">
                <Button onClick={handleRestart}>{GAME_DATA.ui.buttons.restart}</Button>
                <Button><Link href="https://375.studio" target="_blank">{GAME_DATA.ui.buttons.visitSite}</Link></Button>
            </div>
        </div> 
    </div>
}