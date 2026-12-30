import { readFileSync } from "node:fs";
import path from "node:path";
import { Html, Head, Main, NextScript, type DocumentProps } from "next/document";
import JsonLd from "@/components/JsonLd";
import { organization } from "@/lib/organization";

export default function Document(props: DocumentProps) {
  const page = props.__NEXT_DATA__.page;
  const lang = page.startsWith("/it") ? "it" : page.startsWith("/de") ? "de" : "en";
  // Inline at static generation only. Keep CSS out of the page props and client bundles.
  const english = props.__NEXT_DATA__.props.pageProps?.english;
  const theme = lang !== "en" && english?.startsWith("/products/jmz-")
    ? readFileSync(path.join(process.cwd(), "public", "product-theme.css"), "utf8")
    : "";
  const css = lang === "en" ? null : theme + "\n" + readFileSync(
    path.join(process.cwd(), "public", lang + "-assets", "site.css"), "utf8"
  );
  return (
    <Html lang={lang}>
      <Head>
        {css && <style data-locale={lang} dangerouslySetInnerHTML={{ __html: css.replace(/<\/style/gi, "<\\/style") }} />}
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
