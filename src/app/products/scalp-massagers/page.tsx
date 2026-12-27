import { coreAlternates } from "@/lib/core-alternates";
import CatalogData from "@/components/CatalogData";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import { contactLinks } from "@/lib/company";
import { buildWhatsAppInquiryMessage } from "@/lib/whatsapp";

const pagePath = "/products/scalp-massagers";

const pageSummary =
  "The JMZ-901 combines two rotation speeds, two EMS levels, red LED light and a refillable 5 mL tank. Wholesale prices range from US$14.80 to US$19.00 per unit. Order from 50 units or customize the logo and color box at 500 units.";

export const metadata: Metadata = {
  title: "Custom Scalp Massagers | JMZ-901 Wholesale Pricing & MOQ | JAMOOZ",
  description: "Explore the JMZ-901 scalp massager with rotating heads, EMS and a refillable 5 mL tank. Compare volume prices from 50 units and private label options.",
  alternates: coreAlternates(pagePath),
  robots: { index: true, follow: true },
};

const shell = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const sectionLabel = "text-[11px] font-black uppercase tracking-[0.22em] text-violet-700";
const sectionTitle = "mt-3 text-3xl font-semibold tracking-[-0.035em] text-violet-950 sm:text-4xl lg:text-[44px]";
const primaryButton = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-violet-700 px-6 py-3.5 text-sm font-black tracking-[0.08em] text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5 hover:bg-violet-800";
const secondaryButton = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-violet-700 bg-white px-6 py-3.5 text-sm font-black tracking-[0.08em] text-violet-700 transition hover:-translate-y-0.5 hover:bg-violet-50";
const bodyCopy = "leading-7 text-zinc-600";
const guideLinkCls =
  "font-bold text-violet-700 underline decoration-violet-700/30 underline-offset-4 transition hover:decoration-violet-700";


function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-2"><path d="M4 10h12M11 5l5 5-5 5" /></svg>;
}

const whatsappUrl = contactLinks.whatsapp(
  buildWhatsAppInquiryMessage({ sourcePage: pagePath, product: "JMZ-901 scalp massager — category inquiry" }),
);

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Scalp & Hair Care", href: pagePath },
];

const retailChecks = [
  {
    title: "Power",
    copy: "The 2,000 mAh battery charges via USB-C in approximately 3.5–4 hours.",
  },
  {
    title: "Contact head and build",
    copy: "JMZ-901 has a rotating contact head with two rotation speeds, two EMS levels and red LED light, plus a refillable 5 mL ampoule tank. Test the grip and button placement with a sample.",
  },
  {
    title: "Retail packaging",
    copy: "Standard private-label minimums are 500 pcs for color boxes, brand logos and each product color, and 300 pcs for corrugated cartons.",
  },
  {
    title: "Repeat supply",
    copy: "The current model is quoted from MOQ 50 pcs, so a first retail run can start small and scale later.",
  },
];

const confirmedSpecs = [
  { item: "Rotation", value: "2 speeds" },
  { item: "EMS", value: "2 levels" },
  { item: "Light", value: "Red LED" },
  { item: "Ampoule tank", value: "Refillable 5 mL tank" },
  { item: "Controls", value: "Two-button panel" },
  { item: "Battery", value: "2000 mAh rechargeable battery" },
  { item: "Charging", value: "USB-C rechargeable (approx. 3.5–4 hours full charge)" },
] as const;

const customizationOptions = [
  { option: "Custom logo", minimum: "500 pcs" },
  { option: "Custom color", minimum: "500 pcs per color" },
  { option: "Color box", minimum: "500 pcs" },
  { option: "Corrugated box", minimum: "300 pcs" },
];

const supplierChecks = [
  "Confirm that the functions and structure match your retail positioning — power, contact head and controls.",
  "Confirm the customization thresholds and packaging feasibility — logo, color, color box and corrugated box.",
  "Confirm the commercial terms — MOQ, volume tiers, lead time and payment terms.",
  "Confirm the compliance documents — certificates and test reports per model and destination market.",
  "Validate with a sample first — sample cost and freight are confirmed with the quotation.",
];

const faqs = [
  {
    question: "Is JMZ-901 an electric scalp massager or a manual scalp brush?",
    answer: "JMZ-901 is an electric, rechargeable scalp massager with two rotation speeds, two EMS levels, red LED light and a refillable 5 mL tank.",
  },
  {
    question: "What should buyers confirm about a red light scalp massager?",
    answer: "JMZ-901 includes red LED light. The published specifications do not establish wavelength, irradiance or hair-growth efficacy. If your product brief requires those characteristics or claims, request model-specific evidence before selecting a sample or preparing packaging.",
  },
  {
    question: "Can a 50-piece scalp massager order include my custom logo?",
    answer: "The standard JMZ-901 product MOQ is 50 pcs. Custom logos, product colors and color boxes have separate minimums of 500 pcs; custom colors are counted per color. Corrugated-box customization starts from 300 pcs. Confirm the exact configuration and quotation before ordering.",
  },
  {
    question: "What makes a portable scalp massager suitable for retail?",
    answer: "Four checks: how it is powered, whether the contact head suits daily home use, whether the packaging can carry retail branding, and whether the supplier supports repeat orders.",
  },
  {
    question: "How much does the JMZ-901 cost at wholesale?",
    answer: "The standard price per unit is US$19.00 for 50–499 units, US$17.00 for 500–2,999, US$15.30 for 3,000–4,999 and US$14.80 for 5,000 or more. For a custom quote, include your quantity, destination and packaging requirements.",
  },
  {
    question: "What is the minimum order for a custom logo or color?",
    answer: "The standard minimum is 500 pcs for a custom logo and 500 pcs per custom color.",
  },
  {
    question: "Is the ampoule tank refillable?",
    answer: "Yes — JMZ-901 has a refillable 5 mL ampoule tank.",
  },

  {
    question: "Do you provide certificates for the scalp massager?",
    answer: "Documentation is provided according to the model and destination market; contact us to confirm the applicable certificates and test reports before ordering.",
  },
];

const specificationFigures = [
  {
    src: "/products/jmz-901/05-detail.webp",
    alt: "Close-up of the JMZ-901 brush and contact head",
    caption: "JMZ-901 contact head and 5 mL refillable ampoule tank",
  },
  {
    src: "/products/jmz-901/07-detail.webp",
    alt: "Two-button control of the JMZ-901",
    caption: "Two-button control panel with charging port",
  },
];

export default function ScalpMassagersPage() {
  return (
    <div data-jmz-catalog="" className="overflow-x-hidden bg-white text-zinc-800">
      <CatalogData path={pagePath} name="Custom Scalp Massagers for B2B Brands and Distributors"
        questions={faqs.map(({ question, answer }) => [question, answer] as const)}
        models={[{ model: "JMZ-901", name: "Rotating EMS Scalp Massager with LED Light", slug: "jmz-901",
          price: "US$14.80–19.00 / pc", specs: confirmedSpecs }]} />
      <section className="border-b border-violet-100 bg-gradient-to-br from-white to-violet-100 py-10 sm:py-14 lg:py-20">
        <div className={shell}>
          <Breadcrumbs items={breadcrumbItems} />
          <div className="mt-6 max-w-3xl">
            <p className={sectionLabel}>Scalp &amp; Hair Care</p>
            <h1 className="mt-4 text-[34px] font-semibold leading-[1.05] tracking-[-0.045em] text-violet-950 sm:text-5xl lg:text-[58px]">Custom Scalp Massagers for B2B Brands and Distributors</h1>
            <p className="mt-6 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">{pageSummary}</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a href="#inquiry" className={primaryButton}>REQUEST A QUOTE <ArrowIcon /></a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className={secondaryButton}>WHATSAPP US <ArrowIcon /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Retail requirements</p>
          <h2 className={sectionTitle}>What Makes a Portable Scalp Massager Suitable for Retail?</h2>
          <p className={`mt-4 max-w-3xl ${bodyCopy}`}>Retail buyers usually assess a scalp massager on four points: how it is powered, whether the contact head suits daily home use, whether the packaging can carry retail branding, and whether the supplier can support repeat orders.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {retailChecks.map((check, index) => (
              <article key={check.title} className="rounded-3xl border border-violet-100 bg-white p-6 shadow-[0_16px_40px_rgba(38,67,105,0.05)]">
                <span className="text-xs font-black text-violet-700">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-lg font-black text-violet-950">{check.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{check.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-violet-100 bg-violet-50 py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Current range</p>
          <h2 className={sectionTitle}>Which Scalp Massagers Does JAMOOZ Currently Manufacture?</h2>

          <article className="mt-10 grid gap-6 rounded-3xl border border-violet-200 bg-white p-6 sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)] sm:p-8">
            <Link href="/products/jmz-901" aria-label="View JMZ-901 Rotating EMS Scalp Massager with LED Light" className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700">
              <Image src="/products/jmz-901/01-hero.webp" alt="JMZ-901 white handheld rotating scalp massager actual product sample" fill sizes="(min-width: 640px) 240px, 100vw" className="object-contain" />
            </Link>
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600">JMZ-901 · Handheld</p>
              <h3 className="mt-3 text-2xl font-black leading-tight tracking-tight text-violet-950">
                <Link href="/products/jmz-901" className="transition hover:text-violet-700">Rotating EMS Scalp Massager with LED Light</Link>
              </h3>
              <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">Price range</dt><dd className="mt-1 font-black text-violet-950">US$14.80–19.00 / pc</dd></div>
                <div><dt className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">Minimum order</dt><dd className="mt-1 font-black text-violet-950">MOQ 50 pcs</dd></div>
              </dl>
              <Link href="/products/jmz-901" className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-black tracking-[0.06em] text-violet-700 transition hover:text-violet-800">View Product <ArrowIcon /></Link>
            </div>
          </article>

          <p className="mt-10 text-[11px] font-black uppercase tracking-[0.2em] text-violet-700">Confirmed specification (JMZ-901)</p>
          <div className="mt-4 overflow-x-auto rounded-3xl border border-violet-200 bg-white">
            <table className="w-full table-fixed border-collapse text-left text-sm">
              <thead className="bg-violet-700 text-white"><tr><th scope="col" className="w-2/5 p-4">Item</th><th scope="col" className="p-4">Confirmed value</th></tr></thead>
              <tbody>
                {confirmedSpecs.map((spec, index) => (
                  <tr key={spec.item} className={index % 2 === 0 ? "bg-white" : "bg-violet-50"}>
                    <th scope="row" className="break-words border-t border-violet-100 px-3 py-4 font-bold text-violet-950 sm:px-5">{spec.item}</th>
                    <td className="break-words border-t border-violet-100 px-3 py-4 leading-6 text-zinc-600 sm:px-5">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href="#inquiry" className={primaryButton}>REQUEST A QUOTE <ArrowIcon /></a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className={secondaryButton}>WHATSAPP US <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Customization</p>
          <h2 className={sectionTitle}>What Can Be Customized on a Scalp Massager?</h2>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-violet-200 bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-violet-700 text-white"><tr><th className="px-3 py-4 font-bold sm:px-5">Customization</th><th className="px-3 py-4 font-bold sm:px-5">Standard minimum order</th></tr></thead>
              <tbody>
                {customizationOptions.map((option, index) => (
                  <tr key={option.option} className={index % 2 === 0 ? "bg-white" : "bg-violet-50"}>
                    <th scope="row" className="break-words border-t border-violet-100 px-3 py-4 font-bold text-violet-950 sm:px-5">{option.option}</th>
                    <td className="break-words border-t border-violet-100 px-3 py-4 leading-6 text-zinc-600 sm:px-5">{option.minimum}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-zinc-600">These standard customization minimums apply across the current product range. Product-level structural changes remain subject to project review and quotation.</p>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-700"><Link href="/guides/private-label-massager-moq" className="font-semibold text-violet-700 underline underline-offset-4">Check logo, color and packaging minimums for your order quantity</Link>.</p>
          <p className={`mt-4 max-w-3xl ${bodyCopy}`}>OEM projects normally cover logo and packaging customization; ODM projects cover product-level changes such as structure, color and function combinations. The process and feasibility are described on the <Link href="/custom" className="font-bold text-violet-700 underline decoration-violet-700/30 underline-offset-4 transition hover:decoration-violet-700">OEM &amp; ODM services page</Link>.</p>
        </div>
      </section>

      <section className="border-y border-violet-100 bg-violet-50 py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Product views</p>
          <h2 className={sectionTitle}>How Is the JMZ-901 Specified?</h2>
          <p className={`mt-4 max-w-3xl ${bodyCopy}`}>These views show the contact head, the refillable ampoule tank and the two-button control panel of JMZ-901, next to the confirmed values listed above.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {specificationFigures.map((figure) => (
              <figure key={figure.src} className="overflow-hidden rounded-3xl border border-violet-200 bg-white">
                <div className="relative aspect-[4/3] bg-violet-50">
                  <Image src={figure.src} alt={figure.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-contain" />
                </div>
                <figcaption className="border-t border-violet-100 px-5 py-4 text-sm leading-6 text-zinc-600">{figure.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Supplier selection</p>
          <h2 className={sectionTitle}>How Do You Choose a Scalp Massager Supplier?</h2>
          <ol className="mt-10 grid gap-4">
            {supplierChecks.map((check, index) => (
              <li key={check} className="flex gap-4 rounded-3xl border border-violet-100 bg-white p-5 sm:p-6">
                <span className="text-xs font-black text-violet-700">{String(index + 1).padStart(2, "0")}</span>
                <p className="text-sm leading-6 text-zinc-600">{check}</p>
              </li>
            ))}
          </ol>
          <p className={`mt-8 max-w-3xl ${bodyCopy}`}>
            Use the{" "}
            <Link href="/guides/choose-scalp-massager-supplier" className={guideLinkCls}>
              scalp massager supplier checklist
            </Link>{" "}
            to shortlist factories, then compare{" "}
            <Link href="/guides/ems-vs-vibration-scalp-massager" className={guideLinkCls}>
              EMS and vibration
            </Link>{" "}
            before ordering samples.
          </p>
          <p className={`mt-4 max-w-3xl ${bodyCopy}`}>
            For models with an oil applicator, see{" "}
            <Link href="/blog/red-light-ems-scalp-massager-applicator-b2b-sourcing-guide" className={guideLinkCls}>
              how to check a red light and EMS scalp massager for leaks, clogs and hair tangling
            </Link>.
          </p>
        </div>
      </section>

      <section className="border-y border-violet-100 bg-violet-50 py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Compliance</p>
          <h2 className={sectionTitle}>Quality and Compliance</h2>
          <p className={`mt-4 max-w-3xl ${bodyCopy}`}>JAMOOZ’s manufacturing entity, Xiamen Rvcheir Electronic Technology Co., Ltd., holds ISO 13485:2016 certification for the products within its certified scope. For JMZ-901, JAMOOZ can help review CE, FCC and RoHS documentation for your configuration and destination market.</p>
          <p className="mt-5"><Link className={guideLinkCls} href="/compliance">Quality Assurance &amp; Global Compliance</Link></p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Quotation and samples</p>
          <h2 className={sectionTitle}>How Do I Request a Quote or a Sample?</h2>
          <p className={`mt-4 max-w-3xl ${bodyCopy}`}>Tell us your target market, estimated quantity, whether the project is OEM or ODM, and whether you need a sample. We will confirm the model, customization scope, packaging and commercial terms in one reply.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
            <a href="#inquiry" className={primaryButton}>REQUEST A QUOTE <ArrowIcon /></a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className={secondaryButton}>WHATSAPP US <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="border-t border-violet-100 bg-white py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Buyer questions</p>
          <h2 id="faq" className={sectionTitle}>Scalp Massager FAQ</h2>
          <div className="mt-10 grid gap-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-3xl border border-violet-100 bg-white p-5 sm:p-6">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-violet-950">
                  <h3 className="text-base font-black">{faq.question}</h3>
                  <span aria-hidden className="text-lg text-violet-700 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-6 text-zinc-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry" className="scroll-mt-24 bg-violet-950 py-20 text-white sm:py-24">
        <div className={`${shell} grid gap-12 lg:grid-cols-[.82fr_1.18fr]`}>
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-violet-200">Factory inquiry</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[44px]">Interested in custom scalp massagers?</h2>
            <p className="mt-5 max-w-lg leading-7 text-white/68">Send your target market and estimated quantity, and we will come back with the model, customization scope, packaging and commercial terms.</p>
            <div className="mt-8 rounded-3xl border border-white/12 bg-white/[0.06] p-6">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-violet-200">Selected category</p>
              <p className="mt-3 text-2xl font-black">Scalp &amp; Hair Care</p>
              <p className="mt-2 text-sm leading-6 text-white/65">Current model: JMZ-901 Rotating EMS Scalp Massager with LED Light</p>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-white/12 bg-white/[0.07] p-5 backdrop-blur sm:p-8">
            <InquiryForm id="scalp-massagers-inquiry-form" sourcePage={pagePath} theme="dark" initialProduct="JMZ-901 scalp massager — category inquiry" submitLabel="REQUEST FACTORY QUOTE" detailsOpen includeTargetMarket />
          </div>
        </div>
      </section>
    </div>
  );
}
