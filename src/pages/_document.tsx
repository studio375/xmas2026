import Background from "@/components/background";
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
    return (
        <Html lang="it">
            <Head />
            <body>
                <Background />
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
