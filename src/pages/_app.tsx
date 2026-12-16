import "@/styles/globals.scss";
import '@/addons/effect-carousel/effect-carousel.css';
import Background from "@/components/background";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <>
    {/* <Background /> */}
    <Component {...pageProps} />
  </>;
}
