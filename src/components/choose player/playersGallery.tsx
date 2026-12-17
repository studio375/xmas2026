import { Character } from "@/helpers/it/gameData"
import { characterPortraitSrc } from "@/helpers/assets"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import ArcadeText from "../arcadeText"
import EffectCarousel from '@/addons/effect-carousel/effect-carousel.esm';
import { A11y, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import 'swiper/css/pagination';
import 'swiper/css/navigation';

interface PlayersGalleryProps{
    characters:Character[],
    onSlideChange(char:Character):void
    onPortraitLoad(id: number): void
    onPortraitError(): void
}
export default function PlayersGallery({characters, onSlideChange, onPortraitLoad, onPortraitError}:PlayersGalleryProps){
    return <Swiper 
                className="player-gallery !w-full [&_.swiper-pagination-bullet]:!bg-white"
                modules={[A11y, Navigation, Pagination, EffectCarousel]}
                effect="carousel" 
                grabCursor={true}
                loop={true} 
                loopAdditionalSlides={1}
                slidesPerView={1.5}
                breakpoints={{ 1025: { slidesPerView: 2 } }}
                navigation={true}
                //pagination={true}
                onSlideChange={(swiper) => {
                    onSlideChange(characters[swiper.realIndex]);
                }}
            >
        {
            characters.map((character) => {
                return <SwiperSlide key={character.id} className="[&:not(.swiper-slide-active)]:!opacity-50">
                    <div className="relative flex flex-col items-center gap-3">
                        <Image className="h-25 w-auto" src={characterPortraitSrc(character.name)} width={400} height={100}
                            alt={character.name} loading="eager" onLoad={() => onPortraitLoad(character.id)} onError={onPortraitError} />
                        <ArcadeText Tag="span" addClassName="text-black">{character.name}</ArcadeText>
                    </div>
                </SwiperSlide>
            })
        }
    </Swiper>
}