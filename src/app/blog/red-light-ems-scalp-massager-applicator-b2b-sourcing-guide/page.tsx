import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import WalkthroughVideo from "@/components/WalkthroughVideo";
import { blogPosts, formatPostDate, redLightEmsFaqs, stripMarkup } from "@/lib/blog";
import { companyFacts } from "@/lib/company";

const post = blogPosts[0];
const pagePath = `/blog/${post.slug}`;
const pageUrl = `${companyFacts.website}${pagePath}`;

export const metadata: Metadata = {
  title: post.seoTitle,
  description: post.description,
  alternates: { canonical: pagePath },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    title: post.seoTitle,
    description: post.description,
    url: pagePath,
    siteName: companyFacts.brandName,
    publishedTime: post.publishedAt,
    modifiedTime: post.modifiedAt,
    authors: [post.author],
    section: post.category,
    images: [{ url: post.video.poster, width: 1280, height: 720, alt: post.video.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: post.seoTitle,
    description: post.description,
    images: [post.video.poster],
  },
};

const articleJsonLd = {
  "@type": "Article",
  "@id": `${pageUrl}#article`,
  headline: post.title,
  description: post.description,
  datePublished: post.publishedAt,
  dateModified: post.modifiedAt,
  author: { "@type": "Organization", name: post.author },
  publisher: {
    "@type": "Organization",
    name: companyFacts.legalName,
    logo: { "@type": "ImageObject", url: `${companyFacts.website}/favicon.ico` },
  },
  image: [`${companyFacts.website}${post.video.poster}`],
  url: pageUrl,
  mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
  articleSection: post.category,
  inLanguage: "en",
};

const faqJsonLd = {
  "@type": "FAQPage",
  "@id": `${pageUrl}#faq`,
  mainEntity: redLightEmsFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: stripMarkup(faq.answer) },
  })),
};

const videoJsonLd = {
  "@type": "VideoObject",
  "@id": `${pageUrl}#video`,
  name: post.video.title,
  description: post.video.description,
  thumbnailUrl: [`${companyFacts.website}${post.video.poster}`],
  contentUrl: `${companyFacts.website}${post.video.src}`,
  duration: post.video.duration,
  uploadDate: post.publishedAt,
  publisher: { "@type": "Organization", name: companyFacts.legalName },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [articleJsonLd, faqJsonLd, videoJsonLd],
};

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Blog", href: "/blog" },
  { name: post.category, href: pagePath },
];

const container = "mx-auto w-full max-w-[840px] px-5";
const p = "mt-6 text-[17px] leading-[1.85] text-[#3f4f66]";
const h2 = "mt-12 text-[26px] font-semibold leading-tight tracking-[-0.03em] text-[#17243a] sm:text-[30px]";
const h3 = "mt-9 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-[#17243a] sm:text-[22px]";
const list = "mt-5 list-disc space-y-3 pl-5 text-[17px] leading-[1.8] text-[#3f4f66] marker:text-[#9fb6d0]";
const rule = "mt-12 border-0 border-t border-[#e6ebf2]";
const tableWrap = "mt-7 overflow-x-auto rounded-2xl border border-[#e2e8f0] bg-white";
const th =
  "border-b border-[#e2e8f0] px-4 py-4 text-left align-bottom text-[11px] font-black uppercase leading-4 tracking-[0.1em] text-[#334155] sm:px-5";
const td = "px-4 py-4 align-top text-sm leading-6 text-[#4b5a70] sm:px-5 sm:py-5";
const tdStrong = `${td} font-semibold text-[#17243a]`;
const inlineLink =
  "font-semibold text-[#244f82] underline decoration-[#9fb6d0] underline-offset-4 transition hover:text-[#193d69]";
const primaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#244f82] px-6 py-3.5 text-sm font-black tracking-[0.08em] text-white shadow-lg shadow-[#244f82]/20 transition hover:-translate-y-0.5 hover:bg-[#193d69]";
const secondaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#244f82] bg-white px-6 py-3.5 text-sm font-black tracking-[0.08em] text-[#244f82] transition hover:-translate-y-0.5 hover:bg-[#f4f8fc]";

const highlightCards = ["50 pcs MOQ", "7-Day Sample", "5 mL Detachable Tank", "500 pcs Private Label"];

const marketRows = [
  {
    market: "United States & United Kingdom",
    usage:
      "Lightweight rosemary oils, water-based peptide serums, and weekly scalp routines across many hair textures",
    positioning:
      "**Bundle Kits:** Pair existing serums with a branded applicator to lift average order value (AOV) and repeat use",
    failure:
      "Snagging on curly, coily, or thick hair; leaks with thin water-based serums; medical claims that get listings removed",
  },
  {
    market: "Middle East (UAE, Saudi Arabia & GCC)",
    usage:
      "Regular hair-oiling routines where buyers want even root coverage without messy fingers or wasted oil",
    positioning:
      "**Gift Sets:** Pair the device with botanical oils in sturdy rigid boxes built for year-round gifting",
    failure: "Nozzles clogging with thicker oil blends; thin retail boxes that feel cheap for gift buyers",
  },
  {
    market: "Germany & Western Europe",
    usage: "Daily scalp massage and upkeep, with buyers expecting durable parts that are easy to wash",
    positioning:
      "**Everyday Care:** Clean, minimalist hardware backed by complete safety documents and simple maintenance",
    failure:
      "Fixed reservoirs that trap oil residue and cannot be washed properly; missing destination-market compliance paperwork",
  },
];

const checklistRows = [
  {
    checkpoint: "Detachable 5 mL Tank",
    bench:
      "Fill with your actual oil or serum; run an overnight inverted leak check, flow test, and full pop-out rinse",
    pass: "Zero seepage at seams; smooth removal and re-seating; controlled flow at applicator tips",
  },
  {
    checkpoint: "Contact & Clean Release",
    bench: "Film 3 consecutive motor-off lift tests on matched dry hair swatches",
    pass: "Clear scalp contact visible on camera; zero strands caught under the rotating rim",
  },
  {
    checkpoint: "Controls & Port Seal",
    bench: "Cycle through Power/EMS and M-key rotation speeds with one hand; check charging port cover",
    pass: "Distinct change between modes; clear status light; snug silicone cap on the charging port",
  },
  {
    checkpoint: "Market Compliance",
    bench: "List every target country (US, UK, EU, Middle East) before confirming the order",
    pass: "Model-level certificates and test reports verified for each destination before production starts",
  },
];

const specItems = [
  "**Hardware setup:** **2-speed controlled rotation** (`M` key), **2-level EMS** (Power button with bottom blue indicator ring), central **Red LED output**, a **rear push-release detachable 5 mL liquid tank** for easy refilling and rinsing, and a **bottom USB-C port with a removable silicone cap**.",
  "**Small-batch wholesale:** Standard orders start at **50 pcs MOQ**, so DTC, Amazon, TikTok Shop, and regional retail buyers can test bundle conversion before committing to heavy volume.",
  "**Lead times:** **7 days for functional samples** after confirmation; bulk production runs **15 days for 50 pcs**, **20 days for 500 pcs**, and **35 days for 3,000 pcs**.",
];

const privateLabelItems = [
  "Brand logo printing: **500 pcs MOQ**",
  "Custom shell color: **500 pcs per color MOQ**",
  "Custom retail color box: **500 pcs MOQ**",
  "Custom corrugated outer carton: **300 pcs MOQ**",
];

const trailingSpecItems = [
  "**Compliance:** Applicable model-level certificates and test reports are confirmed for your exact configuration and destination countries before order placement.",
  "**Pricing:** Quoted in volume tiers based on order quantity and customization scope. Contact our team directly for the current price sheet.",
];

/** Renders the article copy as written: only **bold** and `code` markers are interpreted. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-[#17243a]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={index}
              className="rounded-md border border-[#dfe5ee] bg-[#f4f8fc] px-1.5 py-0.5 font-mono text-[0.88em] font-semibold text-[#17243a]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0">
      <path d="M2.5 8h10m0 0-4-4m4 4-4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

export default function RedLightEmsSourcingGuidePage() {
  return (
    <article className="bg-white font-sans text-[#3f4f66]">
      <JsonLd data={structuredData} />

      <header className="border-b border-[#e8edf3] bg-white pb-10 pt-8 sm:pb-12 sm:pt-10">
        <div className={container}>
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#546379]">
            <span className="text-[11px] font-black uppercase tracking-[0.18em] text-[#315b8d]">{post.category}</span>
            <span aria-hidden="true" className="text-[#b9c6d6]">/</span>
            <span className="rounded-full border border-[#dbe4ee] bg-[#f4f8fc] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#244f82]">
              {post.tag}
            </span>
            <span aria-hidden="true" className="text-[#b9c6d6]">|</span>
            <span className="font-semibold text-[#334155]">{post.author}</span>
            <span aria-hidden="true" className="text-[#b9c6d6]">·</span>
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
          </div>
          <h1 className="mt-5 text-[32px] font-semibold leading-[1.15] tracking-[-0.035em] text-[#17243a] sm:text-[42px]">
            {post.title}
          </h1>
        </div>
      </header>

      <div className={`${container} pb-20 pt-10 sm:pb-24 sm:pt-12`}>
        <p className="text-[19px] leading-[1.8] text-[#2f4159]">
          A lot of hair-care brands spend months perfecting a rosemary oil or peptide scalp serum. Once repeat orders
          pick up, bundling the bottle with a handheld red light scalp massager seems like the natural next step.
        </p>
        <p className={p}>
          Then the first bulk shipment lands, and the 2-star reviews start coming in. Most of the time, customers
          aren&apos;t complaining about the formula. They&apos;re returning the kit because oil leaked inside the gift
          box during shipping, the nozzles gummed up after two weeks, or the rotating head caught their curls the
          second they pulled it off their head.
        </p>
        <p className={p}>
          In the US, UK, Europe, and the Middle East, oil-dispensing scalp massagers have caught on fast as a smaller,
          easier alternative to wearable LED helmets. On paper, most models look identical. In real use, whether a unit
          drives repeat bundle sales or turns into a return headache usually comes down to four mechanical details
          that factory spec sheets skip.
        </p>
        <p className={p}>Here is what we tell sourcing teams to test on their own desk before paying a deposit.</p>

        <hr className={rule} />

        <h2 className={h2}>Different Markets Break Different Parts</h2>
        <p className={p}>
          One mistake we see often in private-label orders is treating every region like the same customer. How people
          actually use the applicator, what kind of packaging they expect, and what makes them return it vary a lot by
          market:
        </p>

        <div className={tableWrap} role="region" aria-label="Market comparison table" tabIndex={0}>
          <table className="w-full min-w-[840px] border-collapse text-left sm:min-w-full">
            <caption className="sr-only">
              How target markets use oil-dispensing scalp massagers and where generic devices fail first
            </caption>
            <thead className="bg-[#F8FAFC]">
              <tr>
                <th scope="col" className={`${th} w-[19%]`}>Target Market</th>
                <th scope="col" className={`${th} w-[26%]`}>How Consumers Actually Use It</th>
                <th scope="col" className={`${th} w-[26%]`}>Typical Positioning</th>
                <th scope="col" className={`${th} w-[29%]`}>Where Generic Devices Fail First</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8edf3]">
              {marketRows.map((row) => (
                <tr key={row.market}>
                  <th scope="row" className={tdStrong}>
                    {row.market}
                  </th>
                  <td className={td}>
                    <RichText text={row.usage} />
                  </td>
                  <td className={td}>
                    <RichText text={row.positioning} />
                  </td>
                  <td className={td}>
                    <RichText text={row.failure} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <hr className={rule} />

        <h2 className={h2}>Four Things to Test Before You Place a PO</h2>
        <p className={p}>
          Studio photos and short demo clips are fine for checking button layout and shell finish, but they won&apos;t
          tell you how a device holds up after oil sits in the tank overnight, or what happens when a rotating head
          lifts off thick hair. Before you approve a golden sample, run these four checks yourself:
        </p>

        <h3 className={h3}>1. Shipping Leaks vs. Week-Three Buildup</h3>
        <p className={p}>
          Any built-in liquid tank is a balancing act. Make the seal too loose so liquid flows easily, and thin
          water-based serums will seep inside cartons during air freight or warm warehouse storage. Seal the tank
          permanently inside the head, and heavier botanical oils dry into a sticky film inside the channels after two
          or three weeks, leaving no good way to wash them out.
        </p>
        <ul className={list}>
          <li>
            <RichText text="**What to check:** Look for a **detachable, pop-out liquid tank** rather than a fixed internal chamber. Being able to pop the cartridge out lets users refill without making a mess and rinse oil residue out properly between uses. Don't test samples with tap water alone. Fill the tank with your actual serum or oil, leave it upside down overnight, and check the seams in the morning." />
          </li>
        </ul>

        <h3 className={h3}>2. Hair Tangling at Lift-Off (Scalp Contact vs. Clean Release)</h3>
        <p className={p}>
          Rotating heads rarely tangle hair while running smoothly in one spot. Most snagging happens in the{" "}
          <strong className="font-semibold text-[#17243a]">two seconds after someone finishes and pulls the device away</strong>.
          As the head lifts off, loose strands either slip off the nodes, wrap around a tip, or get pulled into the gap
          under the rotating head.
        </p>
        <p className={p}>When you test for tangling, check two separate things:</p>
        <ul className={list}>
          <li>
            <RichText text="**Scalp contact:** Do the nodes actually part thick or curly hair to reach the scalp, or do they just sit on top?" />
          </li>
          <li>
            <RichText text="**Housing clearance:** Is the gap between the moving head and the outer shell tight enough to stop stray hairs from getting drawn into the drive assembly?" />
          </li>
        </ul>

        <aside className="mt-8 rounded-r-2xl border-l-4 border-[#244f82] bg-[#eef4fa] px-5 py-5 sm:px-7 sm:py-6">
          <p className="text-[15px] font-bold leading-6 text-[#17243a]">
            3-Trial Bench Test (Worth Adding to Your Sample Agreement):
          </p>
          <p className="mt-3 text-[16px] leading-[1.8] text-[#33475f]">
            Set up dry, detachable hair swatches that match your target buyers (include curly or dense hair if you sell
            in the US or UK). Run the unit in one spot on the lowest speed,{" "}
            <strong className="font-semibold text-[#17243a]">turn the motor off completely before lifting</strong>, and
            film the lift-off up close at the roots. A sample that comes off easily only because the tips never touched
            the scalp doesn&apos;t pass. Require visible scalp contact and zero trapped strands across three tries in a
            row, and note in your agreement that any later tooling change to the head or shell triggers a re-test.
          </p>
        </aside>

        <h3 className={h3}>3. Motor Speed vs. Massage Feel (Why EMS Matters Here)</h3>
        <p className={p}>
          When a brand tells a factory they want a rotating massager to &quot;feel stronger,&quot; the easiest shortcut
          is turning up the motor RPM. On long or curly hair, faster spinning just adds friction and tangling risk. Slow
          a basic rotary head down too much, though, and buyers complain it barely feels like anything.
        </p>
        <p className={p}>
          Pairing <strong className="font-semibold text-[#17243a]">2-speed controlled rotation with 2-level EMS</strong>{" "}
          solves that problem without cranking up motor speed. A steadier spin parts hair safely, while adjustable
          microcurrent gives users a noticeable sensation at the scalp.
        </p>

        <h3 className={h3}>4. Red LED Placement and Listing Compliance</h3>
        <p className={p}>
          Red LEDs only make sense when the emitters sit right in the middle of the parted hair zone instead of shining
          onto the surface of thick hair. How your team writes about those lights on the box and product page matters
          just as much.
        </p>
        <p className={p}>
          For US, UK, and EU listings, stick strictly to{" "}
          <strong className="font-semibold text-[#17243a]">personal-care and cosmetic wording</strong>: scalp comfort,
          relaxing massage, daily root care, and even serum application. Stay away from medical claims like &quot;cures
          hair loss&quot; or &quot;clinically regrows hair.&quot; One careless line printed on a retail box can hold up
          customs or get an active listing suspended.
        </p>

        <hr className={rule} />

        <h2 className={h2}>Pre-Order Sample Checklist for Sourcing &amp; QA</h2>
        <p className={p}>
          Before wiring a deposit, grade every supplier sample against the same sheet so bulk production stays locked to
          what you approved:
        </p>

        <div className={tableWrap} role="region" aria-label="Pre-order sample checklist table" tabIndex={0}>
          <table className="w-full min-w-[720px] border-collapse text-left sm:min-w-full">
            <caption className="sr-only">Pre-order sample checklist: checkpoint, bench check and pass standard</caption>
            <thead className="bg-[#F8FAFC]">
              <tr>
                <th scope="col" className={`${th} w-[20%]`}>Checkpoint</th>
                <th scope="col" className={`${th} w-[40%]`}>Bench Check</th>
                <th scope="col" className={`${th} w-[40%]`}>Pass Standard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8edf3]">
              {checklistRows.map((row) => (
                <tr key={row.checkpoint}>
                  <th scope="row" className={tdStrong}>
                    {row.checkpoint}
                  </th>
                  <td className={td}>{row.bench}</td>
                  <td className={td}>{row.pass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <hr className={rule} />

        <h2 className={h2}>
          Starting Small Without Locking Up Cash: JAMOOZ{" "}
          <span className="whitespace-nowrap">JMZ-901</span>
        </h2>
        <p className={p}>
          Adding an electronic SKU is a big jump for a brand built around liquid hair care. Ordering 3,000 units before
          you know how your customers react to a serum-and-device bundle ties up way too much cash.
        </p>
        <p className={p}>
          We build the{" "}
          <strong className="font-semibold text-[#17243a]">JMZ-901 Rotating EMS Scalp Massager with LED Light</strong>{" "}
          directly at our Xiamen factory, where our team has spent over 20 years manufacturing personal-care and massage
          devices. We set up the order terms so brands can test real sell-through in small batches first, then move into
          full private-label packaging once the numbers work.
        </p>

        <aside className="mt-10 rounded-3xl border border-[#dfe5ee] bg-[#f7f9fc] p-5 sm:p-8">
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {highlightCards.map((label) => (
              <li
                key={label}
                className="rounded-xl border border-[#dbe4ee] bg-white px-3 py-3 text-center text-[12px] font-bold leading-5 text-[#17243a] sm:text-[13px]"
              >
                {label}
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#17243a] sm:text-[26px]">
            JMZ-901 Hardware &amp; Pop-Out Tank Walkthrough (30s)
          </h3>
          <div className="mt-5">
            <WalkthroughVideo src={post.video.src} poster={post.video.poster} title={post.video.title} />
          </div>
          <p className="mt-4 text-sm italic leading-6 text-[#607086]">
            Caption: 30-second walkthrough of the JMZ-901 covering the two-button layout (Power/EMS and M-key speed),
            2-level EMS bottom blue indicator ring, recessed USB-C port with removable silicone cap, central Red LEDs,
            and rear push-release 5 mL liquid cartridge.
          </p>

          <h3 className="mt-10 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-[#17243a] sm:text-[23px]">
            JMZ-901 Specs &amp; Order Terms
          </h3>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-[16px] leading-[1.8] text-[#3f4f66] marker:text-[#9fb6d0]">
            {specItems.map((item) => (
              <li key={item}>
                <RichText text={item} />
              </li>
            ))}
            <li>
              <RichText text="**Private-label MOQs:**" />
              <ul className="mt-2.5 list-[circle] space-y-2 pl-5 marker:text-[#a9bbd0]">
                {privateLabelItems.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
                <li>
                  <em className="text-[#607086]">
                    Structural or functional modifications are reviewed and quoted separately with our OEM/ODM engineers.
                  </em>
                </li>
              </ul>
            </li>
            {trailingSpecItems.map((item) => (
              <li key={item}>
                <RichText text={item} />
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#e3e9f0] pt-7 sm:flex-row sm:flex-wrap">
            <Link href="/products/jmz-901" className={primaryButton}>
              VIEW JMZ-901 DETAILS
              <ArrowIcon />
            </Link>
            <Link href="/rfq" className={secondaryButton}>
              REQUEST A QUOTE
              <ArrowIcon />
            </Link>
          </div>
        </aside>

        <hr className={rule} />

        <h2 className={h2}>Frequently Asked Questions for Scalp Massager Buyers</h2>
        <div className="mt-6 divide-y divide-[#e6ebf2] border-y border-[#e6ebf2]">
          {redLightEmsFaqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[17px] font-semibold leading-7 text-[#17243a] sm:text-[18px]">{faq.question}</h3>
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-[#d4dde8] bg-white text-lg leading-none text-[#244f82] transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="pb-6 pr-10">
                <p className="text-[16px] leading-[1.8] text-[#4b5a70]">
                  <RichText text={faq.answer} />
                </p>
              </div>
            </details>
          ))}
        </div>

        <hr className={rule} />

        <h3 className={h3}>Put a Sample on Your Desk</h3>
        <p className={p}>
          Photos and short clips only show so much. Take a look at the{" "}
          <Link href="/products/jmz-901" className={inlineLink}>
            JMZ-901 Rotating EMS Scalp Massager
          </Link>{" "}
          or our{" "}
          <Link href="/oem-odm" className={inlineLink}>
            OEM/ODM Development Process
          </Link>
          , then message our team if you want{" "}
          <strong className="font-semibold text-[#17243a]">close-up underside photos</strong>, an{" "}
          <strong className="font-semibold text-[#17243a]">on-request bench test clip</strong> for your target hair type,
          or a <strong className="font-semibold text-[#17243a]">7-day sample</strong> to test with your own serum.
        </p>
      </div>
    </article>
  );
}
