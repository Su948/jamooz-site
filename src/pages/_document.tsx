import { Html, Head, Main, NextScript, type DocumentProps } from "next/document";
import JsonLd from "@/components/JsonLd";
import { organization } from "@/lib/organization";

export default function Document(props: DocumentProps) {
  const page = props.__NEXT_DATA__.page;
  const lang = page.startsWith("/it") ? "it" : page.startsWith("/de") ? "de" : "en";
  return (
    <Html lang={lang}>
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 64x64 128x128 256x256" />
        <link rel="apple-touch-icon" href="/brand/apple-touch-icon.png" sizes="180x180" />
        <JsonLd data={{ "@context": "https://schema.org", ...organization }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
