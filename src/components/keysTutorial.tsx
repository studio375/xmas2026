import { gsap } from "@/helpers/gsap";
import { useRef } from "react";
import Button from "./button";
import Image from "next/image";

export default function KeysTutorial({ onClick, ready }: { onClick: () => void, ready: boolean }) {
    const ref = useRef<HTMLDivElement | null>(null);
    const handleClick = () => {
        gsap.to(ref.current, { opacity: 0, duration: 0.5 }).then(() => {
            onClick();
        });
    };
    return (
        <div ref={ref} className="bg-[#000000cc] flex flex-col gap-3 justify-center items-center absolute w-full h-full z-9999">
            <Image src="/assets/overlay-elements/comandi-pc.png" alt="Keys Tutorial" className="w-1/2 h-auto" width={400} height={300} />
            <Button onClick={handleClick} disabled={!ready}>Ho capito</Button>
        </div>
    );
}
