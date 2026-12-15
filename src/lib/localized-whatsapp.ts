/** Normalize imported static links at build time. The URL comes from the
 * validated route list, never a visitor's query string or form contents. */
export function localizedWhatsApp(markup: string, locale: "de" | "it", route: string, pageUrl: string) {
  const model = route.match(/^\/products\/(jmz-[a-z0-9]+)$/)?.[1].toUpperCase();
  const scalp = route.includes("scalp-massager");
  const german = locale === "de";
  const topic = model ?? (scalp
    ? (german ? "Kopfhautmassagegeräte" : "massaggiatori per il cuoio capelluto")
    : (german ? "Ihre Massagegeräte" : "massaggiatori"));
  const message = german
    ? `Guten Tag JAMOOZ, ich interessiere mich für ${topic}. Bitte senden Sie mir Informationen zu Mindestmenge, Preisen, Anpassungen und Lieferzeiten.\nSeite: ${pageUrl}`
    : `Buongiorno JAMOOZ, vorrei informazioni ${model ? "sul modello" : "sui"} ${topic}. Potete indicarmi quantità minima, prezzi, opzioni di personalizzazione e tempi di consegna?\nPagina di origine: ${pageUrl}`;
  return markup.replace(/href="(https:\/\/wa\.me\/8615659835571)\?text=[^"]*"/g,
    (_, number: string) => `href="${number}?text=${encodeURIComponent(message)}"`);
}
