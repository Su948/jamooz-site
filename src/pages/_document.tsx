import { Html, Head, Main, NextScript, type DocumentProps } from "next/document";
import JsonLd from "@/components/JsonLd";
import { organization } from "@/lib/organization";

export default function Document(props: DocumentProps) {
  const page = props.__NEXT_DATA__.page;
  const lang = page.startsWith("/it") ? "it" : page.startsWith("/de") ? "de" : "en";
  return (
    <Html lang={lang}>
      <Head>
        <JsonLd data={{ "@context": "https://schema.org", ...organization }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
