import { Character } from "@/helpers/gameData";
import ArcadeText from "../arcadeText";

interface PlayerDescriptionData{
    character: Character
}
export default function PlayerDescription({character}:PlayerDescriptionData){
    return <div className="player-description w-full md:w-[35%] bg-white p-5">
        <ArcadeText addClassName="text-[#000] text-[28px] font-bold">{character.name}</ArcadeText>
        <ArcadeText Tag={'span'} addClassName="text-[#000] text-[20px] mt-0 block">{character.role}</ArcadeText>
        <ArcadeText Tag={'span'} addClassName="text-[#000] text-[15px] mt-1 block">{character.description}</ArcadeText>
    </div>
}