export type FaqLink = {
  label: string;
  href: string;
};

export type FaqEntry = {
  question: string;
  answer: string;
  link?: FaqLink;
};

/**
 * Visible FAQ content, kept in one place so the same question cannot drift
 * between pages (D033 defines the questions; D020 §10.1 asks for a single
 * registry rather than per-page copies).
 *
 * Only answers backed by published facts belong here. Specifications that are
 * still unconfirmed are described as such instead of being given a value, and
 * no rating, review or medical wording is used.
 */
export const productFaqs: Record<string, readonly FaqEntry[]> = {
  "jmz-901": [
    {
      question: "Come pulisco un massaggiatore elettrico del cuoio capelluto?",
      answer:
        "Pulire la testa di contatto e i pennelli dopo ogni utilizzo, e mantenere l'area dell'elettrodo pulita e asciutta. Non risciacquare l'intero dispositivo: il grado di resistenza all'acqua è ancora da confermare. Pulire il serbatoio di fiala e il suo canale come descritto nelle istruzioni fornite.",
    },
    {
      question: "Come faccio a usare il serbatoio del siero?",
      answer:
        "Il JMZ-901 ha un serbatoio di fiala ricaricabile da 5 mL. Seguire i passaggi di riempimento e pulizia nelle istruzioni fornite.",
    },
    {
      question: "Qual è il MOQ e cosa può essere personalizzato?",
      answer:
        "MOQ inizia a 50 pezzi. I minimi standard di personalizzazione sono 500 pz per un logo, 500 pz per colore, 500 pz per una scatola di colore e 300 pz per una scatola ondulata. Le modifiche alla struttura del prodotto sono confermate dal progetto.",
    },
  ],
  "jmz-729s": [
    {
      question: "Come pulisco il cuscino di massaggio?",
      answer:
        "Il coperchio ha una chiusura con zip rimovibile e può essere tolto per la pulizia. Seguire le istruzioni fornite per il metodo di pulizia e la temperatura dell'acqua. Se la copertura è lavabile in lavatrice è ancora da confermare.",
    },
    {
      question: "Qual è il MOQ per un cuscino riscaldato massaggio collo?",
      answer:
        "MOQ è 50 pz, con prezzi di volume da 28,30–32.00 US$ per pezzo. Il programma di produzione standard è di 15 giorni per 50 pz, 20 giorni per 500 pz e 35 giorni per 3.000 pz; casi speciali e termini di pagamento sono confermati con la quotazione.",
    },
  ],
  "Jmz-807p": [
    {
      question: "Perché i livelli di calore sono importanti, e quanti hanno questo modello?",
      answer:
        "Il JMZ-807P ha 3 livelli di calore, misurati a circa 38°C, 40°C e 45°C, e si spegne automaticamente dopo 15 minuti. I livelli di calore sono specificati per modello, quindi gli acquirenti possono confrontare le impostazioni di calore in tutta la gamma prima di scegliere.",
    },
  ],
  "Jmz-706w": [
    {
      question: "Come è diverso dal modello a quattro punte cordless?",
      answer:
        "Il JMZ-706W ha 4 punti di massaggio (2 grandi, 2 piccoli), 4 modalità e 3 livelli di velocità, 2 livelli di calore e una batteria 7.4V / 3500 mAh. Il modello a quattro punti è confrontato con, JMZ-706H, ha 4 punti, 3 livelli di intensità e una cinghia elastica posteriore.",
      link: { label: "Vedere il modello a quattro punti JMZ-706H", href: "/products/jmz-706h" },
    },
  ],
  "Jmz-706h": [
    {
      question: "Come differisce JMZ-706H da JMZ-706W?",
      answer:
        "JMZ-706H combina quattro teste di massaggio, quattro modalità, tre livelli di intensità, due livelli di riscaldamento e una cinghia regolabile della sedia. JMZ-706W utilizza anche quattro punti di massaggio, ma i suoi controlli sono specificati come quattro modalità e tre livelli di velocità. Confrontare il formato fisico e il metodo di controllo prima di selezionare un modello.",
      link: { label: "Confrontare la gamma collo e spalla", href: "/guides/neck-shoulder-massager-selection" },
    },
    {
      question: "JMZ-706H è cordless, e come è carica?",
      answer:
        "Si'. Le attuali informazioni sul prodotto specificano una batteria ricaricabile di 3500mAh e la ricarica USB-C / Type-C. Ingresso nominale, tempo di ricarica e tempo di funzionamento devono essere confermati per la configurazione ordinata prima che l'imballaggio sia approvato.",
    },
    {
      question: "Possiamo richiedere un campione prima di un ordine di massa?",
      answer:
        "Si'. I campioni sono disponibili. Il prezzo del campione, il tempo di preparazione, il costo del corriere e l'esatta configurazione del campione sono confermati nella quotazione; non si assume una politica di rimborso fissa.",
    },
    {
      question: "Quali opzioni di branding e packaging sono disponibili?",
      answer:
        "Le opzioni di logo, colore e imballaggio al dettaglio possono essere discusse per ordini di marchio privato. Le quantità minime, il metodo d'arte, le dimensioni dell'imballaggio e il tempo di consegna sono confermate dall'opzione selezionata e dalla quotazione finale.",
    },
  ],
  "jmz-908": [
    {
      question: "Quanto tempo è una sessione di massaggiatori oculari?",
      answer: "Un ciclo di lavoro funziona per 15 minuti.",
    },
    {
      question: "Quanti livelli di riscaldamento ha?",
      answer:
        "Ha 2 livelli di riscaldamento, a circa 36°C e 42°C, e il riscaldamento può essere spento.",
    },
    {
      question: "Come pulisco la superficie di contatto?",
      answer:
        "Pulire la superficie di contatto come descritto nelle istruzioni fornite. Non immergere l'intero dispositivo in acqua: il grado di resistenza all'acqua è ancora da confermare.",
    },
  ],
  "jmz-802": [
    {
      question: "Come differiscono i livelli di pressione?",
      answer:
        "Ha 5 livelli di pressione dell'aria, da più dolce a più solida. Fornisce anche impastatura a due vie con 3 livelli di velocità, inversione direzione circa ogni 5 secondi.",
    },
    {
      question: "Quali dati di prodotto e cartone sono attualmente confermati?",
      answer:
        "Le specifiche attuali registrano una dimensione del prodotto di 170 × 110 × 140 mm e un peso netto di 660 g. La scatola di colore è 212 × 176 × 116 mm. Il cartone principale è 370 × 450 × 520 mm, imballato 16 unità per cartone con un peso lordo dichiarato di 17.04 kg.",
    },
    {
      question: "Come è alimentato e caricato JMZ-802?",
      answer:
        "La specifica corrente elenca una batteria ricaricabile 2000mAh, ingresso DC 5V / 1A, potenza nominale 5W e ricarica USB-C. Il tempo di ricarica specificato è inferiore a 3,5 ore alle condizioni di ricarica documentate.",
    },
    {
      question: "Quali documenti di conformità possono rivedere gli acquirenti?",
      answer:
        "I record archiviati includono i report CE EMC e FCC Part 15B per il modello e la configurazione testati. Prima di ordinare, inviare il mercato di destinazione e la configurazione richiesta in modo che il team possa confermare quale report si applica; un report per una configurazione non copre automaticamente ogni versione personalizzata.",
    },
    {
      question: "JMZ-802 può essere fornito come prodotto privato-etichetta?",
      answer:
        "Si'. I minimi standard di personalizzazione sono 500 pz per un logo, 500 pz per colore, 500 pz per una scatola di colore e 300 pz per una scatola ondulata. Metodo d'arte, tempistiche di campionamento e programma di produzione sono confermati con la citazione finale.",
    },
  ],
  "jmz-903": [
    {
      question: "Quanti livelli di aspirazione ci sono?",
      answer:
        "Ci sono livelli di aspirazione 0–12. Il riscaldamento ha anche 0–12 livelli a circa 41–48°C, e lo SME ha livelli 0–12. Il dispositivo si spegne automaticamente dopo 20 minuti.",
    },
    {
      question: "Qual è il prezzo e MOQ?",
      answer: "I prezzi del volume variano da 8,40 a 9,40 USD per pezzo, con MOQ 50 pz. Un campione è di 14 dollari.",
    },
    {
      question: "Cosa devo confermare prima di ordinare un campione?",
      answer: "Specificare JMZ-903, il vostro paese di consegna e qualsiasi tipo di marchio o requisiti di imballaggio. Chiedi al nostro team di confermare la configurazione del campione, inclusi accessori, imballaggi e spese di spedizione prima del pagamento. Il prezzo del campione pubblicato è di 14 US$; i termini finali sono confermati con la quotazione.",
      link: { label: "Richiedi un campione JMZ-903", href: "#inquiry" },
    },
    {
      question: "Posso personalizzare il logo, il colore e l'imballaggio?",
      answer: "La stampa del logo, il colore personalizzato e gli ordini della casella di colore partono da 500 pezzi; la personalizzazione della scatola corrugata parte da 300 pezzi. Invia la tua opera d'arte e la quantità di destinazione. Le modifiche alla struttura o alle funzioni richiedono una revisione e una citazione di fattibilità separate.",
      link: { label: "Recensione del processo OEM / ODM", href: "/oem-odm" },
    },
    {
      question: "Come posso richiedere documenti per il mio mercato di destinazione?",
      answer: "Invia il modello JMZ-903, la configurazione e il paese di destinazione previsti con la tua richiesta. Il nostro team confermerà le specifiche disponibili e i report applicabili per tale configurazione. Rivedere le nostre prove di fabbricazione come punto di partenza; ogni documento ha la sua portata.",
      link: { label: "Prova di produzione", href: "/oem-odm#manufacturing-evidence" },
    },
  ],
};

/**
 * FAQ content for the decision guides, keyed by guide slug.
 *
 * One question that the source brief marked as awaiting business confirmation
 * ("Do you also make vibration scalp massagers?") is deliberately absent, as
 * instructed: the capability is not confirmed, so the question is not published.
 */
export const guideFaqs: Record<string, readonly FaqEntry[]> = {
  "ems-vs-vibration-scalp-massager": [
    {
      question: "Quale attualmente produce JAMOOZ?",
      answer:
        "JMZ-901 — un massaggiatore rotante del cuoio capelluto con una funzione EMS di 2 livelli, luce LED rossa e un serbatoio di fiala ricaricabile di 5 mL.",
    },
    {
      question: "Un massaggiatore del cuoio capelluto EMS passa corrente attraverso la pelle?",
      answer:
        "Sì — la funzione EMS funziona attraverso elettrodi a contatto con la pelle, e l'intensità è selezionata dal livello (2 livelli su JMZ-901). I dispositivi di vibrazione non passano corrente alla pelle.",
    },
    {
      question: "Qual è il MOQ e il prezzo per il modello EMS?",
      answer: "50 pezzi; US$14.80-19.00 per pezzo, con livelli di volume da 50 a 5000+ pc.",
    },
    {
      question: "La struttura può essere personalizzata per il nostro marchio?",
      answer:
        "Il logo, il colore e il packaging al dettaglio sono disponibili opzioni di personalizzazione. I minimi standard sono 500 pz per un logo, 500 pz per colore, 500 pz per una scatola di colore e 300 pz per una scatola ondulata. I cambiamenti strutturali vengono valutati per progetto come ODM.",
    },
    {
      question: "Come dovrebbe essere pulito il dispositivo?",
      answer:
        "Seguire le istruzioni fornite. L'area dell'elettrodo deve essere tenuta pulita e asciutta; il serbatoio e i canali di fiala (quando presente) hanno bisogno di pulizia secondo il manuale. La resistenza all'acqua è TBC e non viene rivendicata in questa pagina.",
    },
  ],
  "scegliere-scalp-massager-fornitore": [
    {
      question: "Qual è il MOQ per un massaggiatore del cuoio capelluto?",
      answer: "50 pezzi per JMZ-901.",
    },
    {
      question: "Qual è l'ordine minimo per ogni personalizzazione?",
      answer:
        "I minimi standard sono 500 pz per un logo, 500 pz per colore, 500 pz per una scatola di colore e 300 pz per una scatola ondulata.",
    },
    {
      question: "Quanto costa un campione?",
      answer:
        "Il prezzo del campione JMZ-901 è di 30,00 US$; la spedizione è quotata separatamente e tutte le cifre sono confermate nella quotazione.",
    },
    {
      question: "Qual è il vostro termine di consegna e pagamento?",
      answer:
        "Il programma standard è di 7 giorni per i campioni dopo l'approvazione del progetto, 15 giorni per 50 pz, 20 giorni per 500 pz e 35 giorni per 3.000 pezzi. Configurazioni speciali, utensili, periodi di punta e altre eccezioni sono discusse separatamente. I termini di pagamento sono confermati con i termini dell'ordine.",
    },
    {
      question: "Quali documenti potete fornire?",
      answer:
        "Specifiche del prodotto fogli e manuali, più la documentazione secondo il modello e il mercato di destinazione. Si prega di contattarci per confermare i file applicabili prima dell'ordine.",
    },
    {
      question: "Accetti la personalizzazione ODM (livello prodotto)?",
      answer:
        "Personalizzazione strutturale e funzionale viene valutata per progetto - si prega di inviare il vostro requisito e confermeremo la fattibilità, l'utensile e la quantità minima.",
    },
    {
      question: "Posso ottenere le specifiche di imballaggio prima dell'ordine?",
      answer:
        "Il volume e il peso del cartone esterno sono misurati per ordine (Carton Spec) e utilizzati per le quotazioni di trasporto marittimo/aria, quindi la specifica esatta scatola viene confermata con l'ordine.",
    },
  ],
};

export const customFaqs: readonly FaqEntry[] = [
  {
    question: "Cosa può essere personalizzato senza nuove attrezzature?",
    answer:
      "Logo, colore e imballaggio possono essere personalizzati senza cambiare la struttura del prodotto. I minimi standard sono 500 pz per un logo, 500 pz per colore, 500 pz per una scatola di colore e 300 pz per una scatola ondulata. Le modifiche alla struttura del prodotto sono valutate dal progetto.",
  },
  {
    question: "È possibile un primo ordine più piccolo?",
    answer:
      "MOQ inizia a 50 pezzi per ordini standard. Se è possibile eseguire o miscelare un lotto più piccolo personalizzato, e qualsiasi costo relativo, è confermato per la configurazione selezionata con la quotazione.",
  },
];
