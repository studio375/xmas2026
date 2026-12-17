import { useState } from "react";
import { GAME_DATA as GAME_DATA_IT } from "@/helpers/it/gameData";
import { GAME_DATA as GAME_DATA_EN } from "@/helpers/en/gameData_en";
import { useStore } from "@/store/useStore";
import Button from "../button";
import ChooseGuiltyPopup from "../chooseGuiltyPopup";
import ArcadeText from "../arcadeText";
import SingleFile, { getSuspectStatusLabels } from "./singleFile";
import { Swiper, SwiperSlide } from "swiper/react"
import EffectCarousel from '@/addons/effect-carousel/effect-carousel.esm';
import { A11y, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function SuspectedSection({ onClose, handleOpenClueBoard }: { onClose: () => void, handleOpenClueBoard: () => void }) {
    const { language } = useStore();
    const GAME_DATA = language === 'en' ? GAME_DATA_EN : GAME_DATA_IT;
    const statusLabels = getSuspectStatusLabels(GAME_DATA);
	const selectedPlayer = useStore(state => state.selectedPlayer);
	const statuses = useStore(state => state.suspectStatuses);
	const cycleSuspect = useStore(state => state.cycleSuspect);
	const [announcement, setAnnouncement] = useState("");
	const [popUpOpen, setPopUpOpen] = useState(false);
	const characters = GAME_DATA.characters.filter(character => character.id !== selectedPlayer?.id);

	return <>
		<div className="bg-[var(--black-overlay)] fixed inset-0 flex items-center justify-center z-12" >
			<div className="classic-window relative flex flex-col items-center w-[90%] h-[90%] max-m:w-[96%] max-m:h-[96%] py-4 max-m:py-2">
				
                <header className="suspected-heading px-4 mb-auto">
					{/* <ArcadeText Tag="span" addClassName="text-xxs text-black">Archivio investigativo</ArcadeText> */}
					<ArcadeText Tag="h2" addClassName="text-m text-black">{GAME_DATA.ui.suspected.title}</ArcadeText>
					<div className="flex flex-col mt-2">
						<ArcadeText Tag="span" addClassName="text-xs text-black">{GAME_DATA.ui.suspected.hint}</ArcadeText>
						<ArcadeText Tag="span" addClassName="flex block flex-wrap justify-center items-center gap-x-[12px] gap-y-[4px] mt-[6px] text-xs text-black">
							<span>{GAME_DATA.ui.suspected.statusPending}</span><span>→</span>
							<span className="text-[#777] line-through">{GAME_DATA.ui.suspected.statusExcluded}</span><span>→</span>
							<span className="text-[var(--red)] border-[2px] border-solid border-[var(--red)] rounded-[50%] p-[8px] rotate-[-4deg]">{GAME_DATA.ui.suspected.statusSuspect}</span>
						</ArcadeText>
					</div>
					
				</header>

				<div className="w-full px-0">
					<Swiper
						className="suspect-gallery"
						modules={[A11y, Navigation, Pagination, EffectCarousel]}
						effect="carousel" 
						grabCursor={true}
						loop={true} 
						slidesPerView={1}
						breakpoints={{ 1250: { slidesPerView: 1.3 } }}
						navigation={true}
					>
						{characters.map(character => (
							<SwiperSlide key={character.id} className="px-[5%] max-m:px-[7%] [&:not(.swiper-slide-active):not(.swiper-slide-next):not(.swiper-slide-prev)]:!opacity-0 [&.swiper-slide-next]:!opacity-50 [&.swiper-slide-prev]:!opacity-50">
								<SingleFile 
									character={character} 
									status={statuses[character.id] ?? "neutral"}
									onStatusChange={() => {
										cycleSuspect(character.id);
										const nextStatus = useStore.getState().suspectStatuses[character.id] ?? "neutral";
										setAnnouncement(`${character.name}: ${statusLabels[nextStatus]}`);
									}}
								/>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
				<div className="flex flex-wrap items-center gap-3 max-m:gap-2 w-full justify-center mt-auto px-1">
					<Button type="button" onClick={handleOpenClueBoard}>{GAME_DATA.ui.buttons.clueBoard}</Button>
					<Button onClick={() => setPopUpOpen(true)}>{GAME_DATA.ui.buttons.solvedMystery}</Button>
					<Button type="button" onClick={onClose}>{GAME_DATA.ui.buttons.continueSearch}</Button>
				</div>
				<span className="sr-only" role="status">{announcement}</span>
			</div>
		</div>
		{popUpOpen && <ChooseGuiltyPopup fromSuspected={true} onClickClose={() => setPopUpOpen(false)} />}
	</>;
}
