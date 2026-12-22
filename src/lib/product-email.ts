import { companyFacts, contactLinks } from "./company";

export function productEmail(path: string) {
  const match = path.match(/^\/(?:(de|it)\/)?products\/(jmz-[a-z0-9]+)\/?$/i);
  if (!match) return contactLinks.email;
  const model = match[2].toUpperCase();
  const [subject, body] = match[1] === "de"
    ? ["Angebotsanfrage", "Guten Tag JAMOOZ, bitte senden Sie mir ein Angebot für"]
    : match[1] === "it"
    ? ["Richiesta di preventivo", "Buongiorno JAMOOZ, vorrei un preventivo per"]
    : ["Quote request", "Hello JAMOOZ, please send me a quote for"];
  const url = companyFacts.website + path.replace(/\/$/, "");
  return contactLinks.email + "?subject=" + encodeURIComponent(subject + " – " + model)
    + "&body=" + encodeURIComponent(body + " " + model + ".\r\n\r\n" + url);
}
