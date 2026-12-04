import Image from "next/image";

export default function Background() {
    return <div className="w-screen h-screen absolute left-0 top-0 -z-1">
        <Image src="/assets/sfondo.png" width={1920} height={1080} className="w-full h-full object-cover" alt="Sfondo" />
        <div className="w-full h-full absolute top-0 left-0 bg-[#00000050]"></div> 
    </div>;
}