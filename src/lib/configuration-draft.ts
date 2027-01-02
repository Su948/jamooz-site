import { companyFacts, contactLinks } from "./company";

type Options = {
  product: string;
  colors: { value: string }[];
  finishes: string[];
  nodes: string[];
  branding: string[];
  packaging: string[];
};

const messages = {
  en: ["Scalp massager quote request", "Hello JAMOOZ, please quote the following configuration.", "/custom"],
  de: ["Anfrage für ein Kopfhautmassagegerät", "Guten Tag JAMOOZ, bitte senden Sie mir ein Angebot für folgende Konfiguration.", "/de/custom"],
  it: ["Preventivo per un massaggiatore per il cuoio capelluto", "Buongiorno JAMOOZ, vorrei un preventivo per la seguente configurazione.", "/it/custom"],
};

// Only include catalog selections, never arbitrary query parameters or form data.
export function configurationDraft(value: string, locale: keyof typeof messages, options: Options) {
  const [product, ...selections] = value.split(" / ");
  if (product !== options.product) return;
  const groups = [options.colors.map(c => c.value), options.finishes, options.nodes, options.branding, options.packaging];
  let previous = -1;
  for (const selection of selections) {
    const index = groups.findIndex(group => group.includes(selection));
    if (index <= previous) return;
    previous = index;
  }
  const [subject, intro, path] = messages[locale];
  const body = [intro, value, companyFacts.website + path].join("\r\n\r\n");
  return {
    email: contactLinks.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body),
    whatsapp: contactLinks.whatsapp(body),
  };
}

export function applyDraftLinks(draft: ReturnType<typeof configurationDraft>, signal: AbortSignal) {
  if (!draft) return;
  const scope = 'a[data-analytics-location="rfq_direct_contact"]';
  for (const [prefix, href] of [["mailto:", draft.email], ["https://wa.me/", draft.whatsapp]]) {
    const anchor = document.querySelector<HTMLAnchorElement>(scope + '[href^="' + prefix + '"]');
    if (!anchor) continue;
    const original = anchor.href;
    anchor.href = href;
    signal.addEventListener("abort", () => { anchor.href = original; }, { once: true });
  }
}
