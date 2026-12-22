type Locale = "de" | "it";

const requests = [
  ["Massage device catalog consultation", "Beratung und Angebot zu Massagegeräten aus dem Katalog", "Consulenza e preventivo per i massaggiatori del catalogo"],
  ["Neck & Shoulder Massagers — sample and quotation request", "Nacken- und Schultermassagegeräte – Muster und Angebot", "Massaggiatori per collo e spalle – campioni e preventivo"],
  ["Product documentation request — please confirm model and target market", "Produktunterlagen für mein Modell und meinen Zielmarkt", "Documentazione per il mio modello e mercato di destinazione"],
] as const;

export function inquiryLinks(markup: string, locale: Locale) {
  const key = locale === "de" ? "modell" : "modello";
  for (const [source, de, it] of requests) {
    markup = markup.replaceAll(
      'href="/' + locale + '/contact?product=' + encodeURIComponent(source) + '"',
      'href="/' + locale + '/contact?' + key + '=' + encodeURIComponent(locale === "de" ? de : it) + '#rfq-page-form"'
    );
  }
  return markup;
}

// Older catalog links used the English product parameter in both languages.
export function inquirySelection(search: string, locale: Locale) {
  const query = new URLSearchParams(search);
  const value = query.get(locale === "de" ? "modell" : "modello") || query.get("product") || "";
  const request = requests.find(([source]) => source === value);
  return request ? request[locale === "de" ? 1 : 2] : value.slice(0, 180);
}
