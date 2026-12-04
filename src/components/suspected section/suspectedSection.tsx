import Image from "next/image";
import { useRef, useState } from "react";
import { GAME_DATA } from "@/helpers/gameData";
import { useStore, type SuspectStatus } from "@/store/useStore";
import Button from "../button";
import ChooseGuiltyPopup from "../chooseGuiltyPopup";
import ArcadeText from "../arcadeText";
import SingleFile from "./singleFile";
import { Swiper, SwiperSlide } from "swiper/react"
import EffectCarousel from '@/addons/effect-carousel/effect-carousel.esm';
import { A11y, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const statusLabels: Record<SuspectStatus, string> = {
	neutral: "Da valutare",
	excluded: "Escluso",
	suspected: "Sospettato",
};

const nextLabels: Record<SuspectStatus, string> = {
	neutral: "escludi",
	excluded: "segna come sospettato",
	suspected: "rimuovi annotazione",
};

export default function SuspectedSection({ onClose }: { onClose: () => void }) {
	const selectedPlayer = useStore(state => state.selectedPlayer);
	const statuses = useStore(state => state.suspectStatuses);
	const cycleSuspect = useStore(state => state.cycleSuspect);
	const section = useRef<HTMLDivElement>(null);
	const cards = useRef<Array<HTMLElement | null>>([]);
	const [activeIndex, setActiveIndex] = useState(0);
	const [announcement, setAnnouncement] = useState("");
	const [popUpOpen, setPopUpOpen] = useState(false);
	const characters = GAME_DATA.characters.filter(character => character.id !== selectedPlayer?.id);

	const scrollToCard = (index: number) => {
		cards.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
	};

	return <>
		<div ref={section} className="bg-[var(--black-overlay)] fixed w-screen h-screen flex items-center justify-center z-12" >
			<div className="relative flex flex-col items-center bg-[var(--beige)] rounded-[30px] w-[min(94vw,1100px)] max-h-[94dvh] overflow-y-auto py-4">
				
                <header className="suspected-heading px-4 mb-3">
					<ArcadeText Tag="span" addClassName="text-xxs text-black">Archivio investigativo</ArcadeText>
					<ArcadeText Tag="h2" addClassName="text-m text-black">Fascicoli dei sospettati</ArcadeText>
				</header>

                {/* <SingleFile character={characters[0]} /> */}
                <Swiper
                    className="!w-full"
                    modules={[A11y, Navigation, Pagination, EffectCarousel]}
                    effect="carousel" 
                    grabCursor={true}
                    loop={true} 
                    slidesPerView={1}
                    navigation={true}
                >
                    {characters.map((character, index) => (
                        <SwiperSlide key={character.id} className="px-[5%]">
                            <SingleFile character={character} />
                        </SwiperSlide>
                    ))}
                </Swiper>
				{/* <div
					className="suspected-carousel"
					onScroll={event => {
						const track = event.currentTarget;
						setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
					}}
				>
					{characters.map((character, index) => {
						const status = statuses[character.id] ?? "neutral";
						return <SingleFile key={character.id} character={character} />;
					})}
				</div> */}

				<button type="button" autoFocus aria-label="Chiudi fascicoli" onClick={onClose} className="suspected-close">
					<Image src="/assets/close.svg" width={32} height={32} alt="" />
				</button>
				<span className="sr-only" role="status">{announcement}</span>
			</div>
		</div>
		{popUpOpen && <ChooseGuiltyPopup fromSuspected={true} onClickClose={() => setPopUpOpen(false)} />}
	</>;
}
