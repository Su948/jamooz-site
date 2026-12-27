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
      question: "How do I clean an electric scalp massager?",
      answer:
        "Clean the contact head and the brush pads after each use, and keep the electrode area clean and dry. Do not rinse the whole device: the water resistance rating is still to be confirmed. Clean the ampoule tank and its channel as described in the supplied instructions.",
    },
    {
      question: "How do I use the serum tank?",
      answer:
        "The JMZ-901 has a refillable 5 mL ampoule tank. Follow the filling and cleaning steps in the supplied instructions.",
    },
    {
      question: "What is the MOQ and what can be customised?",
      answer:
        "MOQ starts at 50 pcs. Standard customisation minimums are 500 pcs for a logo, 500 pcs per colour, 500 pcs for a colour box and 300 pcs for a corrugated box. Changes to the product structure are confirmed project by project.",
    },
  ],
  "jmz-729s": [
    {
      question: "How do I clean the massage pillow cover?",
      answer:
        "The cover has a removable zip closure and can be taken off for cleaning. Follow the supplied instructions for the cleaning method and water temperature. Whether the cover is machine washable is still to be confirmed.",
    },
    {
      question: "What is the MOQ for a heated neck massage pillow?",
      answer:
        "MOQ is 50 pcs, with volume prices from US$28.30–32.00 per piece. The standard production schedule is 15 days for 50 pcs, 20 days for 500 pcs and 35 days for 3,000 pcs; special cases and payment terms are confirmed with the quotation.",
    },
  ],
  "jmz-807p": [
    {
      question: "Why do heat levels matter, and how many does this model have?",
      answer:
        "The JMZ-807P has 3 heat levels, measured at approximately 38°C, 40°C and 45°C, and it switches off automatically after 15 minutes. Heat levels are specified per model, so buyers can compare the warmth settings across the range before choosing.",
    },
  ],
  "jmz-706w": [
    {
      question: "How is this different from the cordless four-point model?",
      answer:
        "The JMZ-706W has 4 massage points (2 large, 2 small), 4 modes and 3 speed levels, 2 heat levels and a 7.4V / 3500 mAh battery. The four-point model it is compared with, JMZ-706H, has 4 points, 3 intensity levels and an elastic back strap.",
      link: { label: "See the JMZ-706H four-point model", href: "/products/jmz-706h" },
    },
  ],
  "jmz-706h": [
    {
      question: "How does JMZ-706H differ from JMZ-706W?",
      answer:
        "JMZ-706H combines four massage heads, four modes, three intensity levels, two warming levels and an adjustable chair strap. JMZ-706W also uses four massage points, but its controls are specified as four modes and three speed levels. Compare the physical format and control method before selecting a model.",
      link: { label: "Compare the neck and shoulder range", href: "/guides/neck-shoulder-massager-selection" },
    },
    {
      question: "Is JMZ-706H cordless, and how is it charged?",
      answer:
        "Yes. The 3500 mAh battery charges via USB-C with a 5 V DC / 2 A input. Confirm charging time and runtime for your configuration before printing the packaging.",
    },
    {
      question: "Can we request a sample before a bulk order?",
      answer:
        "Yes. Samples are available. Sample price, preparation time, courier cost and the exact sample configuration are confirmed in the quotation; a fixed refund policy is not assumed.",
    },
    {
      question: "What branding and packaging options are available?",
      answer:
        "Logo, colour and retail-packaging options can be discussed for private-label orders. Minimum quantities, artwork method, packaging dimensions and lead time are confirmed against the selected option and final quotation.",
    },
  ],
  "jmz-908": [
    {
      question: "How long is one eye massager session?",
      answer: "One working cycle runs for 15 minutes.",
    },
    {
      question: "How many heating levels does it have?",
      answer:
        "It has 2 heating levels, at approximately 36°C and 42°C, and heating can be switched off.",
    },
    {
      question: "How do I clean the contact surface?",
      answer:
        "Clean the contact surface as described in the supplied instructions. Do not immerse the whole device in water: the water resistance rating is still to be confirmed.",
    },
  ],
  "jmz-802": [
    {
      question: "How do I choose between a hand and wrist massager and an elbow massager?",
      answer: "Choose the contact area and functions before comparing prices. JMZ-802 is a hand and wrist device combining air pressure, bidirectional kneading and warming. JMZ-722 is an elbow wrap combining air compression, EMS and warming. They serve different product formats; compare the intended contact area and a physical sample before selecting a model for your range.",
      link: { label: "Compare the JMZ-722 elbow format", href: "/products/jmz-722" },
    },
    {
      question: "What should I confirm before ordering a JMZ-802 sample?",
      answer: "Specify JMZ-802, your destination country and whether you need a standard or customised sample. Confirm the control settings, hand and wrist fit, included accessories, packaging, applicable documentation and shipping cost. The published standard sample price is US$18.50; availability and final terms are confirmed with the quotation.",
      link: { label: "Request a JMZ-802 sample quotation", href: "#inquiry" },
    },
    {
      question: "How do the pressure levels differ?",
      answer:
        "It has 5 air pressure levels, from gentler to firmer. It also provides two-way kneading with 3 speed levels, reversing direction approximately every 5 seconds.",
    },
    {
      question: "What product and carton data are currently confirmed?",
      answer:
        "The current specification records a product size of 170 × 110 × 140 mm and a net weight of 660 g. The colour box is 212 × 176 × 116 mm. The master carton is 370 × 450 × 520 mm, packed 16 units per carton with a stated gross weight of 17.04 kg.",
    },
    {
      question: "How is JMZ-802 powered and charged?",
      answer:
        "The current specification lists a 2000mAh rechargeable battery, DC 5V / 1A input, 5W rated power and USB-C charging. The specified charging time is under 3.5 hours under the documented charging conditions.",
    },
    {
      question: "Which compliance documents can buyers review?",
      answer:
        "Archived records include CE EMC and FCC Part 15B reports for the tested model and configuration. Before ordering, send the target market and required configuration so the team can confirm which report applies; a report for one configuration does not automatically cover every customised version.",
    },
    {
      question: "Can JMZ-802 be supplied as a private-label product?",
      answer:
        "Yes. The standard product MOQ is 50 pcs, while customisation has separate minimums: 500 pcs for a logo, 500 pcs per colour, 500 pcs for a colour box and 300 pcs for a corrugated box. A 50-piece standard order does not establish eligibility for those custom options. Artwork method, sample timing and production schedule are confirmed with the final quotation.",
    },
  ],
  "jmz-903": [
    {
      question: "How many suction levels are there?",
      answer:
        "There are 0–12 suction levels. Heating also has 0–12 levels at approximately 41–48°C, and EMS has 0–12 levels. The device switches off automatically after 20 minutes.",
    },
    {
      question: "What is the price and MOQ?",
      answer: "Volume prices range from US$8.40–9.40 per piece, with MOQ 50 pcs. A sample is US$14.",
    },
    {
      question: "What should I confirm before ordering a sample?",
      answer: "Specify JMZ-903, your delivery country and any branding or packaging requirements. Ask our team to confirm the sample configuration, included accessories, packaging and shipping cost before payment. The published sample price is US$14; final terms are confirmed with your quotation.",
      link: { label: "Request a JMZ-903 sample", href: "#inquiry" },
    },
    {
      question: "Can I customize the logo, color and packaging?",
      answer: "Logo printing, custom color and color-box orders start from 500 pcs; corrugated-box customization starts from 300 pcs. Send your artwork and target quantity. Changes to the structure or functions require a separate feasibility review and quotation.",
      link: { label: "Review the OEM / ODM process", href: "/oem-odm" },
    },
    {
      question: "How can I request documents for my destination market?",
      answer: "Send the JMZ-903 model, intended configuration and destination country with your inquiry. Our team will confirm the available specifications and applicable reports for that configuration. Review our manufacturing evidence as a starting point; each document has its own scope.",
      link: { label: "Review manufacturing evidence", href: "/oem-odm#manufacturing-evidence" },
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
      question: "Which one does JAMOOZ currently manufacture?",
      answer:
        "JMZ-901 — a rotating scalp massager with a 2-level EMS function, red LED light and a refillable 5 mL ampoule tank.",
    },
    {
      question: "Does an EMS scalp massager pass current through the skin?",
      answer:
        "Yes — the EMS function works through electrodes in contact with the skin, and intensity is selected by level (2 levels on JMZ-901). Vibration devices do not pass current to the skin.",
    },
    {
      question: "What is the MOQ and price for the EMS model?",
      answer: "50 pcs; US$14.80–19.00 per piece, with volume tiers from 50 to 5,000+ pcs.",
    },
    {
      question: "Can the structure be customised for our brand?",
      answer:
        "Logo, colour and retail packaging are available customisation options. Standard minimums are 500 pcs for a logo, 500 pcs per colour, 500 pcs for a colour box and 300 pcs for a corrugated box. Structural changes are evaluated per project as ODM.",
    },
    {
      question: "How should the device be cleaned?",
      answer:
        "Follow the supplied instructions. The electrode area should be kept clean and dry; the ampoule tank and channels (when present) need cleaning according to the manual. Water resistance is TBC and is not claimed on this page.",
    },
  ],
  "choose-scalp-massager-supplier": [
    {
      question: "What is the MOQ for a scalp massager?",
      answer: "The standard JMZ-901 minimum order is 50 pcs. Customization minimums vary by option.",
    },
    {
      question: "What is the minimum order for each customization?",
      answer:
        "Standard minimums are 500 pcs for a logo, 500 pcs per color, 500 pcs for a color box and 300 pcs for a corrugated box.",
    },
    {
      question: "How much does a sample cost?",
      answer:
        "The JMZ-901 sample price is US$30.00; shipping is quoted separately and all figures are confirmed in the quotation.",
    },
    {
      question: "What are your lead times and payment terms?",
      answer:
        "The standard schedule is 7 days for samples after design approval, 15 days for 50 pcs, 20 days for 500 pcs and 35 days for 3,000 pcs. Special configurations, tooling, peak periods and other exceptions are discussed separately. We confirm payment terms for each order. The standard arrangement is a deposit with the balance due before shipment.",
    },
    {
      question: "What documents can you provide?",
      answer:
        "Product specification sheets and manuals, plus documentation according to the model and destination market. Please contact us to confirm the applicable files before ordering.",
    },
    {
      question: "Do you accept ODM (product-level) customization?",
      answer:
        "Yes. We review the proposed design and tooling requirements before quoting the project and confirming the minimum quantity.",
    },
    {
      question: "Can I get the packaging specification before ordering?",
      answer:
        "Request the specifications for your chosen box type with your quote. We confirm the color box dimensions, units per carton, gross and net weights, and shipping marks for each order.",
    },
  ],
};

export const customFaqs: readonly FaqEntry[] = [
  {
    question: "What can be customised without new tooling?",
    answer:
      "Logo, colour and packaging can be customised without changing the product structure. Standard minimums are 500 pcs for a logo, 500 pcs per colour, 500 pcs for a colour box and 300 pcs for a corrugated box. Changes to the product structure are assessed project by project.",
  },
  {
    question: "Is a smaller first order possible?",
    answer:
      "MOQ starts at 50 pcs for standard orders. Whether a smaller customised run or mixed batch is feasible, and any related cost, is confirmed for the selected configuration with the quotation.",
  },
];
