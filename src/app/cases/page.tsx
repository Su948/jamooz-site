import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { companyFacts } from "@/lib/company";

const pagePath = "/cases";
const caseStudyPath = "/cases/south-korea-jmz-706h-private-label-oem";
const caseStudyTitle = "JMZ-706H Private Label Case Study: 15,000+ Units Shipped to South Korea";

export const metadata: Metadata = {
  title: "Case Studies & Customisation Examples | JAMOOZ",
  description:
    "Read JAMOOZ OEM/ODM case studies and see real private-label packaging examples. Some brand projects are covered by confidentiality agreements and shared only on request.",
  alternates: { canonical: pagePath },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Case Studies & Customisation Examples | JAMOOZ",
    description:
      "Private-label OEM case studies and real JAMOOZ packaging examples from production.",
    url: pagePath,
    type: "website",
    siteName: companyFacts.brandName,
    images: [
      {
        url: "/cases/south-korea-jmz-706h/case-kr-706h-40hq-loading.jpg",
        width: 1152,
        height: 864,
        alt: "40HQ full-container OEM massager shipment loaded at JAMOOZ factory",
      },
    ],
  },
};

const sectionLabel = "text-[11px] font-black uppercase tracking-[0.22em] text-[#315b8d]";
const sectionTitle = "mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#17243a] sm:text-4xl";
const shell = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";

const customisationExamples = [
  {
    model: "JMZ-901",
    title: "JMZ-901 — branded retail color box",
    description:
      "Custom-printed JAMOOZ retail box shown with the JMZ-901 portable EMS scalp massager — a production example of color-box branding for private-label orders.",
    image: "/products/jmz-901/jamooz-packaging.png",
    alt: "JMZ-901 portable EMS scalp massager with a red JAMOOZ branded retail color box",
    href: "/products/jmz-901",
    linkLabel: "View JMZ-901",
  },
  {
    model: "JMZ-702",
    title: "JMZ-702 — retail packaging and set contents",
    description:
      "JMZ-702 egg massage chair shown with its Type-C cable and user manual. Confirmed retail box size: 520 × 340 × 210 mm.",
    image: "/products/jmz-702/JMZ-702-09-set-contents.webp",
    alt: "JMZ-702 egg massage chair set with Type-C cable and user manual",
    href: "/products/jmz-702",
    linkLabel: "View JMZ-702",
  },
] as const;

export default function CasesPage() {
  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "JAMOOZ Case Studies",
    url: `${companyFacts.website}${pagePath}`,
    description:
      "OEM/ODM case studies and real private-label packaging examples from JAMOOZ.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          url: `${companyFacts.website}${caseStudyPath}`,
          name: caseStudyTitle,
        },
      ],
    },
  };

  return (
    <main className="overflow-x-hidden bg-[#fbfcfe] text-[#334055]">
      <JsonLd data={listJsonLd} />

      <section className="border-b border-[#dfe5ee] bg-[linear-gradient(135deg,#fbfdff_0%,#eef3f8_55%,#e6edf5_100%)]">
        <div className={`${shell} pb-14 pt-8 sm:pb-16 lg:pb-20`}>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Case Studies", href: pagePath },
            ]}
          />
          <div className="mt-8 max-w-4xl">
            <p className={sectionLabel}>Case Studies</p>
            <h1 className="mt-4 text-[38px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#17243a] sm:text-5xl lg:text-[58px]">
              Case studies &amp; customisation examples
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-7 text-[#546379] sm:text-lg sm:leading-8">
              How B2B buyers work with JAMOOZ on private-label and OEM/ODM programs, plus real examples of the branding
              and packaging we produce in-house. Client names are withheld where confidentiality applies.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#dfe5ee] bg-white py-16 sm:py-20">
        <div className={shell}>
          <p className={sectionLabel}>Private-label programs</p>
          <h2 className={sectionTitle}>OEM/ODM Case Studies</h2>

          <article className="mt-10 grid gap-8 rounded-3xl border border-[#dfe5ee] bg-[#fbfcfe] p-5 shadow-[0_18px_50px_rgba(38,67,105,0.06)] sm:p-7 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10">
            <Link
              href={caseStudyPath}
              className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#e8eef5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244f82]"
            >
              <Image
                src="/cases/south-korea-jmz-706h/case-kr-706h-40hq-loading.jpg"
                alt="40HQ full-container OEM massager shipment loaded at JAMOOZ factory"
                width={1152}
                height={864}
                unoptimized
                className="h-full w-full object-cover"
                sizes="(min-width: 1024px) 600px, 100vw"
              />
            </Link>

            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#315b8d]">
                South Korea <span aria-hidden className="px-1 text-[#9fb0c4]">·</span> Private Label OEM{" "}
                <span aria-hidden className="px-1 text-[#9fb0c4]">·</span> 15,000+ Units
              </p>
              <h3 className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.025em] text-[#17243a] sm:text-[30px]">
                <Link href={caseStudyPath} className="transition hover:text-[#244f82]">
                  {caseStudyTitle}
                </Link>
              </h3>
              <p className="mt-4 text-base leading-7 text-[#546379]">
                A South Korean personal care brand launched a private-label cordless heated neck massager with a custom
                logo, retail color box and Korean manual — then added more JAMOOZ massage models to its line.
              </p>
              <Link
                href={caseStudyPath}
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-black tracking-[0.06em] text-[#244f82] transition hover:text-[#193d69]"
              >
                Read the case study
                <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-2">
                  <path d="M4 10h12M11 5l5 5-5 5" />
                </svg>
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="border-b border-[#dfe5ee] bg-[#fbfcfe] py-16 sm:py-20">
        <div className={shell}>
          <p className={sectionLabel}>Branding and packaging</p>
          <h2 className={sectionTitle}>Customisation Examples</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#607086]">
            Real JAMOOZ samples and production examples — not client case studies. They show the type of branding and
            packaging work we produce for private-label orders.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {customisationExamples.map((example) => (
              <article
                key={example.model}
                className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#dfe5ee] bg-white shadow-[0_16px_40px_rgba(38,67,105,0.05)]"
              >
                <div className="relative aspect-[4/3] bg-[#f1f5f9]">
                  <Image
                    src={example.image}
                    alt={example.alt}
                    width={1152}
                    height={864}
                    unoptimized
                    className="h-full w-full object-cover"
                    sizes="(min-width: 768px) 560px, 100vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-[#dfe5ee] bg-white/95 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.12em] text-[#315b8d] shadow-sm">
                    JAMOOZ Sample / Production Example
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#718097]">{example.model}</p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#17243a] sm:text-2xl">
                    {example.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#607086]">{example.description}</p>
                  <Link
                    href={example.href}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-black tracking-[0.06em] text-[#244f82] transition hover:text-[#193d69]"
                  >
                    {example.linkLabel}
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-2">
                      <path d="M4 10h12M11 5l5 5-5 5" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className={shell}>
          <div className="grid gap-8 rounded-3xl border border-[#dfe5ee] bg-[#17243a] p-7 text-white sm:p-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#a9c4e4]">Confidentiality</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">Projects Under NDA</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                Some brand projects are covered by confidentiality agreements and are not shown publicly. Send us your
                target model and market, and our team will describe the closest matching project or prepare a proposal
                for your requirements.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/rfq"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-black tracking-[0.04em] text-[#17243a] transition hover:bg-[#e8eef5]"
              >
                Send your target model &amp; market
              </Link>
              <Link
                href="/oem-odm"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Review the OEM/ODM process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
