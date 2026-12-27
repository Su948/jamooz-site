import { coreAlternates } from "@/lib/core-alternates";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import InquiryForm from "@/components/InquiryForm";
import JsonLd from "@/components/JsonLd";
import { companyFacts, contactLinks } from "@/lib/company";
import { guideFaqs } from "@/lib/faq";
import { buildWhatsAppInquiryMessage } from "@/lib/whatsapp";

const pagePath = "/guides/choose-scalp-massager-supplier";
const pageTitle = "How to Choose a Scalp Massager Supplier | OEM Checklist for B2B Buyers | JAMOOZ";
const pageSummary =
  "Choose a scalp massager supplier by confirming five things in writing: the MOQ and volume price tiers, the customization scope and its minimum order per item, the sample process, the packaging specification, and the documentation provided for your destination market. Each answer should be traceable to a specification sheet or a quotation.";

export const metadata: Metadata = {
  title: pageTitle,
  description: "Compare scalp massager suppliers on minimum orders, volume pricing, customization, samples, packaging and model-specific documents before placing an order.",
  alternates: coreAlternates(pagePath),
  robots: { index: true, follow: true },
};

const shell = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const sectionLabel = "text-[11px] font-black uppercase tracking-[0.22em] text-[#5f29a8]";
const sectionTitle =
  "mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#2d174d] sm:text-4xl lg:text-[44px]";
const subTitle = "mt-12 text-2xl font-semibold tracking-[-0.03em] text-[#2d174d]";
const sectionLead = "mt-5 max-w-3xl leading-7 text-[#635673]";
const tableCard = "mt-8 max-w-full overflow-x-auto overscroll-x-contain rounded-3xl focus-visible:outline-[#5f29a8] border border-[#e3d9f1] bg-white";
const tableCls = "w-full border-collapse text-left text-sm";
const thCls =
  "border-b border-[#e3d9f1] bg-[#f7f3ff] px-4 py-4 text-xs font-black uppercase tracking-[0.08em] text-[#2d2047] sm:px-5";
const tdCls = "border-t border-[#eae2f3] px-4 py-4 align-top leading-7 text-[#554a65] sm:px-5";
const tdKey = "border-t border-[#eae2f3] px-4 py-4 align-top font-bold leading-7 text-[#2d2047] sm:px-5";
const noteCls =
  "mt-5 max-w-3xl rounded-2xl border border-[#e8def5] bg-[#f7f3ff] p-5 text-sm leading-7 text-[#554a65]";
const primaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#5f29a8] px-6 py-3.5 text-sm font-black tracking-[0.08em] text-white shadow-lg shadow-[#5f29a8]/20 transition hover:-translate-y-0.5 hover:bg-[#481b85]";
const secondaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#5f29a8] bg-white px-6 py-3.5 text-sm font-black tracking-[0.08em] text-[#5f29a8] transition hover:-translate-y-0.5 hover:bg-[#f7f3ff]";
const relatedLink =
  "text-sm font-bold text-[#5f29a8] underline decoration-[#c8aae9] underline-offset-4 transition hover:text-[#481b85]";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0">
      <path d="M2.5 8h10m0 0-4-4m4 4-4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

const sampleChecks = [
  [
    "Model and revision",
    "Match the model code, hardware revision and manual version to the supplier’s specification.",
    "All identifiers match the agreed version."
  ],
  [
    "Controls and levels",
    "Follow the manual and record what changes at each setting. Check speed, intensity and modes separately where available.",
    "Each control produces the response listed in the manual."
  ],
  [
    "Contact surfaces",
    "Inspect the housing, brush pads and any electrodes under good light. Photograph gaps, burrs or loose parts.",
    "Contact surfaces are intact and parts fit as specified."
  ],
  [
    "Charging and indicators",
    "For rechargeable models, use the charging method in the manual. Record the connector and indicator sequence.",
    "The connector and charging indicators match the specification."
  ],
  [
    "Box contents",
    "Compare the sample contents with the proposed production packing list. Flag any sample-only extras.",
    "The supplier confirms the items and quantities included in each production box."
  ],
  [
    "Color and finish",
    "Compare the finish with the agreed reference under the same lighting. Record the reference ID.",
    "The finish matches the reference within the agreed tolerance."
  ]
];

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "How to Choose a Scalp Massager Supplier", href: pagePath },
];

const whatsappUrl = contactLinks.whatsapp(
  buildWhatsAppInquiryMessage({
    sourcePage: pagePath,
    product: "Supplier selection guide (scalp massagers)",
  }),
);

const faqs = guideFaqs["choose-scalp-massager-supplier"] ?? [];

const guideUrl = companyFacts.website + pagePath;
const publisher = {
  "@type": "Organization",
  "@id": companyFacts.website + "/#organization",
  name: companyFacts.brandName,
};

export default function ChooseSupplierGuidePage() {
  return (
    <article className="max-md:[body:has(&)_footer]:pb-12 min-w-0 bg-[#fbfaff] text-[#40364e] [--accent:#5f29a8] [--accent-hover:#481b85] [--navy:#2d174d]">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": guideUrl + "#article",
        mainEntityOfPage: guideUrl,
        headline: "How to Choose a Scalp Massager Supplier",
        description: pageSummary,
        author: publisher,
        publisher,
        inLanguage: "en-US",
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": guideUrl + "#faq",
        inLanguage: "en-US",
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }} />
      <section className="border-b border-[#e8def5] bg-[linear-gradient(135deg,#fffeff_0%,#f1ebff_55%,#e5d6ff_100%)] py-10 sm:py-14 lg:py-20">
        <div className={shell}>
          <div className="[&_nav_a]:text-[#5f29a8] [&_nav_a:hover]:underline [&_nav_span]:text-[#514464]">
            <Breadcrumbs items={breadcrumbs} />
          </div>
          <div className="mt-8 max-w-4xl">
            <p className={sectionLabel}>Sourcing guide</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#2d174d] sm:text-5xl lg:text-[56px]">
              How to Choose a Scalp Massager Supplier
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#514464]">{pageSummary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#inquiry" className={primaryButton}>
                REQUEST A QUOTE
                <ArrowIcon />
              </a>
              <a href="#sample-testing" className={secondaryButton}>
                SAMPLE CHECKLIST
                <ArrowIcon />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 px-2 py-3.5 text-sm font-black tracking-[0.08em] text-[#5f29a8] underline decoration-[#c8aae9] underline-offset-4 transition hover:text-[#481b85]"
              >
                WHATSAPP US
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={shell}>
          <h2 className={sectionTitle}>What Should You Confirm Before Requesting a Quotation?</h2>
          <p className={sectionLead}>
            Eight items, all answerable in writing. The right-hand column shows JAMOOZ&apos;s current published
            position for its scalp massager.
          </p>
          <p className="mt-4 text-sm text-[#5f29a8] md:hidden">Swipe left on each table to see all columns.</p>
          <div role="region" aria-label="Quote checklist" tabIndex={0} className={tableCard}>
            <table className={tableCls + " min-w-[720px]"}>
              <thead>
                <tr>
                  <th scope="col" className={thCls}>#</th>
                  <th scope="col" className={thCls}>What to confirm</th>
                  <th scope="col" className={thCls}>Why it matters</th>
                  <th scope="col" className={thCls}>JAMOOZ terms</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdKey}>1</td>
                  <td className={tdKey}>Model and functions</td>
                  <td className={tdCls}>Sets the retail positioning and price band</td>
                  <td className={tdCls}>JMZ-901: 2 rotation speeds, 2 EMS levels, red LED, refillable 5 mL ampoule tank, two-button panel</td>
                </tr>
                <tr>
                  <td className={tdKey}>2</td>
                  <td className={tdKey}>MOQ</td>
                  <td className={tdCls}>Sets the cash tied up in the first order</td>
                  <td className={tdCls}>50 pcs</td>
                </tr>
                <tr>
                  <td className={tdKey}>3</td>
                  <td className={tdKey}>Volume price tiers</td>
                  <td className={tdCls}>Sets the margin structure</td>
                  <td className={tdCls}>
                    US$14.80–19.00 per piece: 50–499 $19.00, 500–2,999 $17.00, 3,000–4,999 $15.30, 5,000+ $14.80
                  </td>
                </tr>
                <tr>
                  <td className={tdKey}>4</td>
                  <td className={tdKey}>Customization scope and the minimum for each item</td>
                  <td className={tdCls}>Sets the packaging and branding budget</td>
                  <td className={tdCls}>Logo 500 pcs, color 500 pcs per color, color box 500 pcs and corrugated box 300 pcs</td>
                </tr>
                <tr>
                  <td className={tdKey}>5</td>
                  <td className={tdKey}>Sample policy and cost</td>
                  <td className={tdCls}>Sets the verification cost</td>
                  <td className={tdCls}>Sample US$30.00 (freight quoted separately, confirmed in the quotation)</td>
                </tr>
                <tr>
                  <td className={tdKey}>6</td>
                  <td className={tdKey}>Packaging specification</td>
                  <td className={tdCls}>Sets freight and storage cost</td>
                  <td className={tdCls}>Confirmed per order by box type (color box size, units/carton, G.W./N.W., and shipping marks)</td>
                </tr>
                <tr>
                  <td className={tdKey}>7</td>
                  <td className={tdKey}>Lead time and payment terms</td>
                  <td className={tdCls}>Sets cash flow and your listing schedule</td>
                  <td className={tdCls}>Standard schedule: sample 7 days after design approval; 50 pcs 15 days; 500 pcs 20 days; 3,000 pcs 35 days. Special cases and payment terms are confirmed separately.</td>
                </tr>
                <tr>
                  <td className={tdKey}>8</td>
                  <td className={tdKey}>Certificates and documentation</td>
                  <td className={tdCls}>Helps buyers check customs and retail listing requirements</td>
                  <td className={tdCls}>See the documentation section below</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={noteCls}>
            Items 6 and 7 are measured or agreed per order. Whoever the supplier is, ask for any figure they quote in
            advance to be written into the quotation, so it is not left as a verbal promise.
          </p>
        </div>
      </section>

      <section className="border-t border-[#e8def5] bg-white py-16 sm:py-20">
        <div className={shell}>
          <h2 className={sectionTitle}>OEM Customization Checklist</h2>
          <div role="region" aria-label="OEM customization options" tabIndex={0} className={tableCard}>
            <table className={tableCls + " min-w-[760px]"}>
              <thead>
                <tr>
                  <th scope="col" className={thCls}>Level</th>
                  <th scope="col" className={thCls}>What can be customized</th>
                  <th scope="col" className={thCls}>Standard minimum</th>
                  <th scope="col" className={thCls}>What the supplier has to confirm</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdKey}>Packaging and marking (standard OEM)</td>
                  <td className={tdCls}>Custom logo</td>
                  <td className={tdCls}>500 pcs</td>
                  <td className={tdCls}>Printing method and position; artwork approval flow</td>
                </tr>
                <tr>
                  <td className={tdKey}>Packaging and marking (standard OEM)</td>
                  <td className={tdCls}>Custom color (body or housing)</td>
                  <td className={tdCls}>500 pcs per color</td>
                  <td className={tdCls}>How the color reference is confirmed; whether a minimum mix applies</td>
                </tr>
                <tr>
                  <td className={tdKey}>Packaging and marking (standard OEM)</td>
                  <td className={tdCls}>Color box</td>
                  <td className={tdCls}>500 pcs</td>
                  <td className={tdCls}>Box type, material, print process, dimensions</td>
                </tr>
                <tr>
                  <td className={tdKey}>Packaging and marking (standard OEM)</td>
                  <td className={tdCls}>Corrugated box</td>
                  <td className={tdCls}>300 pcs</td>
                  <td className={tdCls}>Carton size and marks, which tie back to the packaging specification above</td>
                </tr>
                <tr>
                  <td className={tdKey}>Product-level customization (ODM)</td>
                  <td className={tdCls}>Structure, levels, tank, color combinations</td>
                  <td className={tdCls}>Quoted per project after structural &amp; tooling review</td>
                  <td className={tdCls}>Whether it is accepted, the development cycle, tooling and sampling cost, minimum quantity — assessed project by project</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={noteCls}>
            <strong>Three things worth asking at the same time</strong>, to avoid rework later:
            <br />1. The approval order — is the color box approved before the body color, or the other way around?
            <br />2. How many rounds of artwork revision are included, and how extra rounds are charged.
            <br />3. The tolerance agreed for color and finish between production batches.
            <br />
            These are sourcing suggestions, not internal factory data; the rules themselves are set by the quotation
            and the contract.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={shell}>
          <h2 id="sample-testing" className={sectionTitle + " scroll-mt-28"}>What should a brand check before approving an electric scalp massager sample?</h2>
          <p className={sectionLead}>
            Match the sample to the exact model and revision you plan to order. Check the controls, contact surfaces,
            charging, box contents and finish against the written specification. Before production, agree with the
            supplier on a reference sample and resolve any differences in writing.
          </p>
          <a href="/downloads/scalp-massager-sample-checklist.csv" download className={`${secondaryButton} mt-6 text-center`}>
            Download sample checklist (CSV)
          </a>
          <h3 className={subTitle}>Six checks when the sample arrives</h3>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {sampleChecks.map(([title, method, expected], index) => (
              <li key={title} className="rounded-2xl border border-[#e3d9f1] bg-white p-5 sm:p-6">
                <h4 className="flex items-center gap-3 text-lg font-semibold text-[#2d174d]">
                  <span className={sectionLabel}>0{index + 1}</span>{title}
                </h4>
                <p className="mt-3 text-sm leading-6 text-[#554a65]">{method}</p>
                <p className="mt-3 border-t border-[#eae2f3] pt-3 text-sm leading-6 text-[#5f29a8]">
                  <strong>Pass if </strong>{expected.charAt(0).toLowerCase() + expected.slice(1)}
                </p>
              </li>
            ))}
          </ol>
          <h3 className={subTitle}>What should you request from the factory?</h3>
          <p className={sectionLead}>
            Ask for the inspection method, acceptance limits and a dated record for the same model and revision.
            For a battery runtime claim, request the mode, speed, test duration and measured result. If the report
            covers a different version, keep that check pending until the supplier confirms what applies.
          </p>
          <h3 className={subTitle}>When is the sample ready for sign-off?</h3>
          <p className={sectionLead}>
            Record each result as pass, fail, pending or not applicable. Explain any exclusions. For a failed check,
            attach a photo or video, assign a person to follow up and agree on a retest date.
            Once all applicable checks pass, both parties should keep the sample ID, dated specification and final packing list.
          </p>
          <p className={noteCls}>
            <strong>Example.</strong> The sample includes a spare brush head, but the packing list shows only one head.
            Keep box contents pending until the supplier confirms the quantity per retail box and updates the list if needed.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#inquiry" className={primaryButton}>
              REQUEST A SAMPLE
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e8def5] bg-white py-16 sm:py-20">
        <div className={shell}>
          <h2 className={sectionTitle}>Business Terms and Packaging: What to Pin Down</h2>
          <div role="region" aria-label="Business terms and packaging" tabIndex={0} className={tableCard}>
            <table className={tableCls + " min-w-[640px]"}>
              <thead>
                <tr>
                  <th scope="col" className={thCls}>Item</th>
                  <th scope="col" className={thCls}>JAMOOZ</th>
                  <th scope="col" className={thCls}>What to write into the quotation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdKey}>MOQ</td>
                  <td className={tdCls}>50 pcs (JMZ-901)</td>
                  <td className={tdCls}>MOQ per model; whether colors and models can be mixed</td>
                </tr>
                <tr>
                  <td className={tdKey}>Price tiers</td>
                  <td className={tdCls}>4 tiers (see item 3 above)</td>
                  <td className={tdCls}>Tier boundaries, validity, currency and trade term (FOB, CIF and so on)</td>
                </tr>
                <tr>
                  <td className={tdKey}>Lead time</td>
                  <td className={tdCls}>Sample 7 days; 50 pcs 15 days; 500 pcs 20 days; 3,000 pcs 35 days</td>
                  <td className={tdCls}>Design approval as the sample starting point; special configurations, tooling, peak periods and other exceptions are agreed separately</td>
                </tr>
                <tr>
                  <td className={tdKey}>Payment terms</td>
                  <td className={tdCls}>Confirmed per order terms (standard deposit + balance before shipment)</td>
                  <td className={tdCls}>Deposit share and the point at which the balance falls due</td>
                </tr>
                <tr>
                  <td className={tdKey}>Packaging specification</td>
                  <td className={tdCls}>Confirmed per order by box type (color box size, units/carton, G.W./N.W., and shipping marks)</td>
                  <td className={tdCls}>Color box size, units per carton, gross and net weight, carton marks</td>
                </tr>
                <tr>
                  <td className={tdKey}>Carton and freight calculation</td>
                  <td className={tdCls}>Outer-carton volume and weight are calculated from the standard measured carton specification</td>
                  <td className={tdCls}>The volumetric basis used for sea and air quotations</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={noteCls}>
            For a freight estimate, send the order quantity, box type and destination. Ask for the measured carton dimensions and gross weight so you can compare shipping quotes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#inquiry" className={primaryButton}>
              REQUEST A QUOTE
              <ArrowIcon />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className={secondaryButton}>
              WHATSAPP US
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={shell}>
          <h2 className={sectionTitle}>Documentation and Compliance: What to Ask For</h2>
          <p className={sectionLead}>
            You can ask any supplier for the documents below. The last column states where JAMOOZ stands today.
          </p>
          <div role="region" aria-label="Documentation and compliance" tabIndex={0} className={tableCard}>
            <table className={tableCls + " min-w-[720px]"}>
              <thead>
                <tr>
                  <th scope="col" className={thCls}>#</th>
                  <th scope="col" className={thCls}>Document</th>
                  <th scope="col" className={thCls}>What it is used for</th>
                  <th scope="col" className={thCls}>JAMOOZ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdKey}>1</td>
                  <td className={tdKey}>Product specification sheet / manual</td>
                  <td className={tdCls}>Checking functions, parameters, use and cleaning</td>
                  <td className={tdCls}>Provided with the product</td>
                </tr>
                <tr>
                  <td className={tdKey}>2</td>
                  <td className={tdKey}>Third-party test reports (EMC, LVD, RoHS and similar)</td>
                  <td className={tdCls}>Preparation for European Union market requirements</td>
                  <td className={tdCls}>Provided according to the model and destination market — contact us to confirm the applicable reports before ordering</td>
                </tr>
                <tr>
                  <td className={tdKey}>3</td>
                  <td className={tdKey}>North America filing documents (FCC- and FDA-related)</td>
                  <td className={tdCls}>Preparation for North American market requirements</td>
                  <td className={tdCls}>Provided according to the model and destination market — contact us to confirm the applicable files before ordering</td>
                </tr>
                <tr>
                  <td className={tdKey}>4</td>
                  <td className={tdKey}>Packaging and carton data</td>
                  <td className={tdCls}>Freight and storage calculation</td>
                  <td className={tdCls}>Measured and provided per order</td>
                </tr>
                <tr>
                  <td className={tdKey}>5</td>
                  <td className={tdKey}>Artwork and color approval sheets</td>
                  <td className={tdCls}>Keeping the brand consistent</td>
                  <td className={tdCls}>Provided per project</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={noteCls}>
            JAMOOZ’s manufacturing partner, Xiamen Rvcheir Electronic Technology Co., Ltd., operates an ISO 13485-certified quality management system. We support CE, FCC and RoHS documentation based on the model and destination market. See{" "}
            <a href="/compliance" className={relatedLink}>Quality Assurance &amp; Global Compliance</a>.
          </p>
        </div>
      </section>

      <section className="border-t border-[#e8def5] bg-white py-16 sm:py-20">
        <div className={shell}>
          <h2 className={sectionTitle}>How Do You Compare Two Suppliers Fairly?</h2>
          <div role="region" aria-label="Supplier comparison" tabIndex={0} className={tableCard}>
            <table className={tableCls + " min-w-[640px]"}>
              <thead>
                <tr>
                  <th scope="col" className={thCls}>Dimension</th>
                  <th scope="col" className={thCls}>Why it separates suppliers</th>
                  <th scope="col" className={thCls}>What to put in the comparison sheet</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdKey}>Completeness of the specification</td>
                  <td className={tdCls}>Whether they will hand over a specification you can check</td>
                  <td className={tdCls}>Whether the sheet covers size, power, water resistance, net weight and so on</td>
                </tr>
                <tr>
                  <td className={tdKey}>Customization thresholds and process</td>
                  <td className={tdCls}>Sets the branding spend and how controllable the schedule is</td>
                  <td className={tdCls}>Each threshold, the artwork flow, the number of revisions</td>
                </tr>
                <tr>
                  <td className={tdKey}>How open items are handled</td>
                  <td className={tdCls}>A clear follow-up date helps buyers distinguish estimates from agreed terms</td>
                  <td className={tdCls}>Whether there is a stated date for filling each gap</td>
                </tr>
                <tr>
                  <td className={tdKey}>Certificates and documentation</td>
                  <td className={tdCls}>Helps buyers check customs and retail listing requirements</td>
                  <td className={tdCls}>The document types they can supply (numbers and bodies confirmed by the supplier)</td>
                </tr>
                <tr>
                  <td className={tdKey}>Packaging and carton data</td>
                  <td className={tdCls}>Sets the freight cost</td>
                  <td className={tdCls}>Whether they provide carton data measured per order</td>
                </tr>
                <tr>
                  <td className={tdKey}>Sample terms</td>
                  <td className={tdCls}>Sets the upfront cost and how quickly you can verify</td>
                  <td className={tdCls}>Sample price, freight, whether it is deductible from the bulk order</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={noteCls}>
            One general test: compare a supplier who is willing to leave a field open and say when it will be filled
            with one who answers every field immediately but cannot produce a specification sheet. The first is
            noticeably easier to verify.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={shell}>
          <h2 className={sectionTitle}>How Do I Request a Quote or a Sample?</h2>
          <p className={sectionLead}>
            Tell us your target market, estimated quantity, whether the project is OEM or ODM, and whether you need a
            sample. We will confirm the model, customization scope, packaging and the commercial terms that are still
            open in one reply.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#inquiry" className={primaryButton}>
              REQUEST A QUOTE
              <ArrowIcon />
            </a>
            <a href="#inquiry" className={secondaryButton}>
              REQUEST A SAMPLE
              <ArrowIcon />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 px-2 py-3.5 text-sm font-black tracking-[0.08em] text-[#5f29a8] underline decoration-[#c8aae9] underline-offset-4 transition hover:text-[#481b85]"
            >
              WHATSAPP US
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e8def5] bg-[#f7f3ff] py-14">
        <div className={shell}>
          <p className={sectionLabel}>Related reading</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            <li>
              <Link href="/guides/ems-vs-vibration-scalp-massager" className={relatedLink}>
                EMS vs vibration scalp massagers: how the mechanisms differ
              </Link>
            </li>
            <li>
              <Link href="/products/scalp-massagers" className={relatedLink}>
                Custom scalp massagers — category overview
              </Link>
            </li>
            <li>
              <Link href="/products/jmz-901" className={relatedLink}>
                JMZ-901 rotating EMS scalp massager
              </Link>
            </li>
            <li>
              <Link href="/custom" className={relatedLink}>
                OEM &amp; ODM customization services
              </Link>
            </li>
            <li>
              <Link href="/rfq" className={relatedLink}>
                Request a quote with the RFQ form
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <div id="faq" className="[&_section]:border-[#e8def5] [&_h2]:text-[#2d174d] [&_p]:text-[#5f29a8] [&_details]:border-[#e8def5] [&_details_p]:text-[#554a65] [&_summary]:text-[#2d2047] [&_summary]:outline-[#5f29a8] [&_summary_span]:text-[#5f29a8]">
        <FaqBlock items={faqs} title="Scalp Massager Supplier: Frequently Asked Questions" />
      </div>

      <section id="inquiry" className="scroll-mt-24 bg-[#2b1852] py-20 text-white sm:py-24">
        <div className={`${shell} grid gap-12 lg:grid-cols-[.82fr_1.18fr]`}>
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#e5d6ff]">Factory inquiry</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              Comparing suppliers for your scalp range?
            </h2>
            <p className="mt-5 max-w-lg leading-7 text-white/70">
              Send your target market and estimated quantity, and we will confirm the specification, customization
              scope, packaging and the commercial terms in one reply.
            </p>
            <div className="mt-8 rounded-3xl border border-white/15 bg-white/[0.06] p-6">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#e5d6ff]">Guide</p>
              <p className="mt-3 text-2xl font-black">Supplier selection guide (scalp massagers)</p>
              <p className="mt-2 text-sm leading-6 text-white/65">
                Current model: JMZ-901 rotating EMS scalp massager with LED light
              </p>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur sm:p-8">
            <InquiryForm
              id="choose-supplier-inquiry-form"
              sourcePage={pagePath}
              theme="dark"
              initialProduct="Supplier selection guide (scalp massagers)"
              submitLabel="REQUEST FACTORY QUOTE"
              detailsOpen
              includeTargetMarket
            />
          </div>
        </div>
      </section>
    </article>
  );
}
