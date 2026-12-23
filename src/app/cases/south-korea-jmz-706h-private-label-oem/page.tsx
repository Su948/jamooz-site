import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { companyFacts } from "@/lib/company";

const pagePath = "/cases/south-korea-jmz-706h-private-label-oem";
const pageUrl = `${companyFacts.website}${pagePath}`;
const publishedAt = "2026-12-23";
const modifiedAt = "2026-12-23";

const title = "JMZ-706H Private Label Case Study: 15,000+ Units Shipped to South Korea";
const description =
  "A South Korean personal care brand worked with JAMOOZ to launch a private-label cordless heated neck massager (JMZ-706H), shipping 15,000+ units across repeat orders and expanding to multiple models.";

const images = {
  loading: "/cases/south-korea-jmz-706h/case-kr-706h-40hq-loading.jpg",
  palletized: "/cases/south-korea-jmz-706h/case-kr-706h-palletized-cargo.jpg",
  multiModel: "/cases/south-korea-jmz-706h/case-kr-multi-model-shipment.jpg",
} as const;

export const metadata: Metadata = {
  title: "JMZ-706H Private Label Case Study: 15,000+ Units Shipped to South Korea | JAMOOZ",
  description,
  alternates: { canonical: pagePath },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    title: "JMZ-706H Private Label Case Study: 15,000+ Units Shipped to South Korea | JAMOOZ",
    description,
    url: pagePath,
    siteName: companyFacts.brandName,
    publishedTime: publishedAt,
    modifiedTime: modifiedAt,
    images: [{ url: images.loading, width: 1152, height: 864, alt: "40HQ full-container OEM massager shipment loaded at JAMOOZ factory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JMZ-706H Private Label Case Study: 15,000+ Units Shipped to South Korea | JAMOOZ",
    description,
    images: [images.loading],
  },
};

const linkClass = "font-semibold text-[#244f82] underline decoration-[#9fb6d0] underline-offset-4 transition hover:text-[#193d69]";
const faqs: ReadonlyArray<{ question: string; answer: string; answerNode: ReactNode }> = [
  {
    question: "Can I test the market with a smaller order before doing full private label?",
    answer:
      "Yes. Standard orders start at 50 units. When you are ready for custom branding, standard minimums are 300 units for custom corrugated boxes and 500 units for custom logos, custom shell colors (per color), or custom retail color boxes. Full details are on our OEM/ODM page.",
    answerNode: (
      <>
        Yes. Standard orders start at <strong>50 units</strong>. When you are ready for custom branding, standard
        minimums are <strong>300 units for custom corrugated boxes</strong> and{" "}
        <strong>500 units for custom logos, custom shell colors (per color), or custom retail color boxes</strong>. Full
        details are on our <Link href="/oem-odm" className={linkClass}>OEM/ODM page</Link>.
      </>
    ),
  },
  {
    question: "How do you avoid errors on localized manuals and retail boxes?",
    answer:
      "We do not print until you review and sign off on the final artwork and manual layout. Mass production and packing follow that approved version.",
    answerNode: (
      <>
        We do not print until you review and sign off on the final artwork and manual layout. Mass production and
        packing follow that approved version.
      </>
    ),
  },
  {
    question: "How long does sampling take before bulk production?",
    answer:
      "We support 7-day rapid sampling so your team can check build quality, heating comfort, and exterior finishes before placing a bulk order.",
    answerNode: (
      <>
        We support <strong>7-day rapid sampling</strong> so your team can check build quality, heating comfort, and
        exterior finishes before placing a bulk order.
      </>
    ),
  },
  {
    question: "Do you support both palletized shipments and full containers?",
    answer:
      "Yes. Depending on your freight forwarder and warehouse rules, we can ship standard export cartons, corner-protected plastic pallets with stretch wrap, or full 20GP/40HQ containers.",
    answerNode: (
      <>
        Yes. Depending on your freight forwarder and warehouse rules, we can ship standard export cartons,
        corner-protected plastic pallets with stretch wrap, or full 20GP/40HQ containers.
      </>
    ),
  },
];

const shell = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const sectionLabel = "text-[11px] font-black uppercase tracking-[0.22em] text-[#315b8d]";
const h2Class = "text-2xl font-semibold tracking-[-0.03em] text-[#17243a] sm:text-[30px]";
const pClass = "mt-4 text-base leading-8 text-[#4a5a70]";
const thClass = "whitespace-nowrap px-5 py-3.5 text-left text-[11px] font-black uppercase tracking-[0.1em] text-[#315b8d]";
const tdClass = "border-t border-[#e6ecf3] px-5 py-4 align-top text-sm leading-6 text-[#4a5a70]";

export default function SouthKoreaJmz706hCasePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline: title,
    description,
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    url: pageUrl,
    image: [`${companyFacts.website}${images.loading}`, `${companyFacts.website}${images.palletized}`, `${companyFacts.website}${images.multiModel}`],
    datePublished: publishedAt,
    dateModified: modifiedAt,
    author: { "@type": "Organization", name: "JAMOOZ", url: companyFacts.website },
    publisher: {
      "@type": "Organization",
      name: companyFacts.legalName,
      logo: { "@type": "ImageObject", url: `${companyFacts.website}/favicon.ico` },
    },
    articleSection: "Case Studies",
    inLanguage: "en",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main className="overflow-x-hidden bg-[#fbfcfe] text-[#334055]">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />

      <article>
        <header className="border-b border-[#dfe5ee] bg-[linear-gradient(135deg,#fbfdff_0%,#eef3f8_55%,#e6edf5_100%)]">
          <div className={`${shell} pb-14 pt-8 sm:pb-16 lg:pb-20`}>
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Case Studies", href: "/cases" },
                { name: "JMZ-706H Private Label Case Study", href: pagePath },
              ]}
            />
            <div className="mt-8 max-w-4xl">
              <p className={sectionLabel}>Case Study · South Korea · Private Label OEM</p>
              <h1 className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#17243a] sm:text-5xl lg:text-[56px]">
                {title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-[#4a5a70] sm:text-lg">
                A South Korean personal care brand worked with JAMOOZ to launch a private-label cordless heated neck
                massager (JMZ-706H). Across multiple repeat orders, total shipments for this model passed 15,000 units,
                and the client has since added other JAMOOZ massage models to their line.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["South Korea", "Private Label OEM", "15,000+ Units"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#d4dde8] bg-white px-4 py-2 text-xs font-bold text-[#244f82]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[920px] px-5 py-14 sm:px-8 sm:py-16">
          {/* Client Profile */}
          <section aria-labelledby="client-profile">
            <h2 id="client-profile" className={h2Class}>
              Client Profile
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#dfe5ee] bg-white">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead className="bg-[#f1f5f9]">
                  <tr>
                    <th scope="col" className={`${thClass} w-[32%]`}>
                      Field
                    </th>
                    <th scope="col" className={thClass}>
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Client
                    </th>
                    <td className={tdClass}>South Korean personal care &amp; massage brand (name withheld by request)</td>
                  </tr>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Market
                    </th>
                    <td className={tdClass}>South Korea</td>
                  </tr>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Channel
                    </th>
                    <td className={tdClass}>Retail and e-commerce</td>
                  </tr>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Core Model
                    </th>
                    <td className={tdClass}>
                      <Link href="/products/jmz-706h" className={linkClass}>
                        JMZ-706H Cordless Heated Neck &amp; Shoulder Massager
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Cooperation Type
                    </th>
                    <td className={tdClass}>Private Label OEM (Logo, Custom Color Box, Localized Manual)</td>
                  </tr>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      JMZ-706H Volume
                    </th>
                    <td className={tdClass}>15,000+ units delivered</td>
                  </tr>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Current Status
                    </th>
                    <td className={tdClass}>Ongoing repeat orders across multiple models</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <hr className="my-12 border-[#dfe5ee]" />

          {/* 01 Background */}
          <section aria-labelledby="background">
            <h2 id="background" className={h2Class}>
              01 | Background &amp; Requirements
            </h2>
            <p className={pClass}>
              South Korean retail buyers expect clean packaging, accurate local-language manuals, and stable product
              quality. For this brand, printing a logo on a massager was the easy part. Their real priorities were
              getting the retail color box and Korean manual right on the first print run, keeping build quality
              consistent across repeat shipments, and working with a factory that could supply additional massage
              models later so they would not have to manage separate suppliers.
            </p>
          </section>

          <hr className="my-12 border-[#dfe5ee]" />

          {/* 02 What We Did */}
          <section aria-labelledby="what-we-did">
            <h2 id="what-we-did" className={h2Class}>
              02 | What We Did
            </h2>
            <ol className="mt-5 grid list-decimal gap-4 pl-6 text-base leading-8 text-[#4a5a70] marker:font-bold marker:text-[#244f82]">
              <li>
                <strong className="text-[#1f3048]">Core model setup:</strong>{" "}
                The project started with our{" "}
                <Link href="/products/jmz-706h" className={linkClass}>
                  JMZ-706H
                </Link>
                , a cordless 4-node heated neck and shoulder massager with a 3500mAh rechargeable battery, 3 intensity
                levels, and 2 heat settings.
              </li>
              <li>
                <strong className="text-[#1f3048]">Logo and retail color box:</strong>{" "}We applied the client&apos;s
                brand logo to the unit and produced custom retail color boxes to match their brand design and store
                display needs.
              </li>
              <li>
                <strong className="text-[#1f3048]">Korean manual production:</strong> The client finalized and approved
                the Korean manual layout. Our production team printed and packed the manuals strictly according to the
                confirmed files.
              </li>
              <li>
                <strong className="text-[#1f3048]">Export packing and container loading:</strong> For overseas delivery,
                bulk cartons were either stacked on plastic pallets with corner guards and stretch wrap for warehouse
                receiving, or loaded directly into 40HQ containers for full-container replenishment.
              </li>
            </ol>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <figure className="min-w-0">
                <div className="overflow-hidden rounded-2xl border border-[#dfe5ee] bg-[#eef3f8]">
                  <Image
                    src={images.loading}
                    alt="40HQ full-container OEM massager shipment loaded at JAMOOZ factory"
                    width={1152}
                    height={864}
                    unoptimized
                    className="h-auto w-full"
                    sizes="(min-width: 640px) 440px, 100vw"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-[#66758a]">
                  40HQ full-container loading of export-ready master cartons for bulk OEM replenishment.
                </figcaption>
              </figure>

              <figure className="min-w-0">
                <div className="overflow-hidden rounded-2xl border border-[#dfe5ee] bg-[#eef3f8]">
                  <Image
                    src={images.palletized}
                    alt="Palletized and stretch-wrapped export cartons for overseas warehouse receiving"
                    width={1152}
                    height={864}
                    unoptimized
                    className="h-auto w-full"
                    sizes="(min-width: 640px) 440px, 100vw"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-6 text-[#66758a]">
                  Palletized, corner-protected, and stretch-wrapped cargo prepared for streamlined overseas warehouse
                  receiving.
                </figcaption>
              </figure>
            </div>
          </section>

          <hr className="my-12 border-[#dfe5ee]" />

          {/* 03 Results */}
          <section aria-labelledby="results">
            <h2 id="results" className={h2Class}>
              03 | Results
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#dfe5ee] bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead className="bg-[#f1f5f9]">
                  <tr>
                    <th scope="col" className={thClass}>
                      Stage
                    </th>
                    <th scope="col" className={thClass}>
                      Outcome
                    </th>
                    <th scope="col" className={thClass}>
                      What It Shows
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Private-label setup
                    </th>
                    <td className={tdClass}>Custom logo, retail color box, and approved Korean manual</td>
                    <td className={tdClass}>Packaging and manuals delivered to client sign-off</td>
                  </tr>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Repeat volume
                    </th>
                    <td className={tdClass}>15,000+ units of JMZ-706H shipped</td>
                    <td className={tdClass}>Consistent quality across multiple repeat batches</td>
                  </tr>
                  <tr>
                    <th scope="row" className={`${tdClass} font-bold text-[#1f3048]`}>
                      Line expansion
                    </th>
                    <td className={tdClass}>Added multiple other JAMOOZ massage models</td>
                    <td className={tdClass}>One supplier handling multi-SKU production and packing</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <figure className="mx-auto mt-8 max-w-[760px]">
              <div className="overflow-hidden rounded-2xl border border-[#dfe5ee] bg-[#eef3f8]">
                <Image
                  src={images.multiModel}
                  alt="Multi-model bulk export shipment of JAMOOZ massage devices"
                  width={1152}
                  height={864}
                  unoptimized
                  className="h-auto w-full"
                  sizes="(min-width: 760px) 760px, 100vw"
                />
              </div>
              <figcaption className="mt-3 text-center text-sm leading-6 text-[#66758a]">
                Multi-model bulk container loading demonstrating scalable production across additional JAMOOZ massage
                lines.
              </figcaption>
            </figure>
          </section>

          <hr className="my-12 border-[#dfe5ee]" />

          {/* 04 Takeaways */}
          <section aria-labelledby="takeaways">
            <h2 id="takeaways" className={h2Class}>
              04 | Takeaways for B2B Buyers
            </h2>
            <p className={pClass}>
              Most private-label headaches do not happen during sampling. They show up on the second or third reorder,
              when print colors drift, defect rates creep up, or launching a second SKU forces your team to qualify a
              new factory from scratch.
            </p>
            <p className={pClass}>
              Working with one ISO 13485-certified, SGS-audited manufacturer keeps your packaging specs, quality checks,
              and container loading under one roof as your product line grows.
            </p>
            <ul className="mt-5 grid list-disc gap-3 pl-6 text-base leading-8 text-[#4a5a70] marker:text-[#4f79a8]">
              <li>
                View full specs on the{" "}
                <Link href="/products/jmz-706h" className={linkClass}>
                  JMZ-706H Product Page
                </Link>
              </li>
              <li>
                Check customization MOQs and production steps on our{" "}
                <Link href="/oem-odm" className={linkClass}>
                  OEM/ODM Page
                </Link>
              </li>
              <li>
                Preview finishes and packaging options in the{" "}
                <Link href="/custom" className={linkClass}>
                  Custom Configurator
                </Link>
              </li>
              <li>
                Review factory audits and compliance documents on our{" "}
                <Link href="/certifications" className={linkClass}>
                  Quality &amp; Compliance Page
                </Link>
              </li>
            </ul>
          </section>

          <hr className="my-12 border-[#dfe5ee]" />

          {/* FAQ */}
          <section aria-labelledby="faq">
            <h2 id="faq" className={h2Class}>
              Frequently Asked Questions
            </h2>
            <div className="mt-7 grid gap-4">
              {faqs.map((item, index) => (
                <div key={item.question} className="rounded-2xl border border-[#dfe5ee] bg-white p-5 sm:p-6">
                  <h3 className="text-base font-black leading-7 text-[#1f3048] sm:text-lg">
                    {index + 1}. {item.question}
                  </h3>
                  <p className="mt-3 text-base leading-8 text-[#4a5a70]">{item.answerNode}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm italic leading-7 text-[#66758a]">
              Note: Client names and proprietary artwork are withheld for confidentiality. Order scope and shipment
              volumes reflect actual production records.
            </p>
          </section>

          {/* CTA */}
          <section className="mt-12 rounded-3xl bg-[#172b48] p-7 text-white sm:p-10">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              Planning a Private-Label Massager Order?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/70">
              Send us your target model, market, and estimated quantity. Our team will reply with pricing,
              customization options, and sampling lead times.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/rfq"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-black tracking-[0.04em] text-[#17243a] transition hover:bg-[#e8eef5]"
              >
                Request an OEM Quote →
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                View All Massagers →
              </Link>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
