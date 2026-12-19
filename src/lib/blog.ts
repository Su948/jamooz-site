export type BlogFaq = {
  question: string;
  /** May contain **bold** and `code` markers; stripMarkup() gives the plain text. */
  answer: string;
};

export type BlogVideo = {
  title: string;
  src: string;
  poster: string;
  /** ISO 8601 duration used in VideoObject. */
  duration: string;
  description: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  tag: string;
  author: string;
  publishedAt: string;
  modifiedAt: string;
  video: BlogVideo;
};

const redLightEmsVideo: BlogVideo = {
  title: "JMZ-901 Hardware & Detachable Tank Walkthrough (30s)",
  src: "/videos/jmz901-hardware-walkthrough.mp4",
  poster: "/videos/jmz901-video-poster.webp",
  duration: "PT30S",
  description:
    "30-second walkthrough of the JMZ-901 covering the two-button layout (Power/EMS and M-key speed), 2-level EMS bottom blue indicator ring, recessed USB-C port with removable silicone cap, central Red LEDs, and rear push-release 5 mL liquid cartridge.",
};

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "red-light-ems-scalp-massager-applicator-b2b-sourcing-guide",
    title: "Sourcing Red Light & EMS Scalp Massagers with Oil Applicators: What to Check Before Ordering",
    seoTitle: "Red Light & EMS Scalp Massager Sourcing Guide for Hair Brands | JAMOOZ",
    description:
      "How hair-care brands avoid leaking tanks, clogged oil channels, and hair-tangle returns when sourcing red light & EMS scalp massagers with detachable 5 mL tanks.",
    category: "Scalp Care",
    tag: "B2B Sourcing Guide",
    author: "JAMOOZ Engineering Team",
    publishedAt: "2026-12-18",
    modifiedAt: "2026-12-18",
    video: redLightEmsVideo,
  },
];

export const redLightEmsFaqs: readonly BlogFaq[] = [
  {
    question: "What is the minimum order quantity (MOQ) for wholesale and private-label red light scalp massagers?",
    answer:
      "For the JMZ-901, standard wholesale starts at **50 pieces**, letting brands test demand without holding heavy stock. Private-label customization starts at **500 pieces** for custom brand logos, housing colors (per color), or retail color boxes, and **300 pieces** for custom corrugated outer cartons. Functional samples ship in **7 days**.",
  },
  {
    question: "How do you keep an oil-dispensing scalp massager from clogging with botanical oils?",
    answer:
      "Use a model with a **detachable, pop-out liquid tank**. Sealed internal tanks trap dried oils in tight channels after a few weeks. On the JMZ-901, pressing the rear release button ejects the **5 mL cartridge**, so users can refill easily and wash residue out thoroughly after every routine.",
  },
  {
    question: "How should brands test rotating scalp massagers for hair tangling before bulk production?",
    answer:
      "Run three timed checks on dry, detachable hair swatches matching your customers' hair types. Operate the unit on the lowest speed, **shut the motor off completely before lifting**, and film the lift-off at the roots. Only approve the sample if it reaches the scalp properly with zero strands caught under the shell rim.",
  },
  {
    question: "What marketing claims should brands avoid when selling red light and EMS scalp massagers in the US, UK, and EU?",
    answer:
      'Keep listings, boxes, and manuals in general personal-care and cosmetic territory. Focus on scalp comfort, massage relaxation, daily root care, and even serum application. Avoid medical claims like "cures hair loss" or "clinically regrows hair," which can trigger listing takedowns or medical-device reclassification. Always verify destination-market compliance reports with your factory beforehand.',
  },
];

/** Plain text for structured data: removes the ** and ` markers used on the page. */
export function stripMarkup(text: string) {
  return text.replace(/\*\*/g, "").replace(/`/g, "");
}

/** "18 December 2026" in UTC so the build machine timezone cannot shift the date. */
export function formatPostDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
