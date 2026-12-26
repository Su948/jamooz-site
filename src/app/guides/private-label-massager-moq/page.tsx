import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { companyFacts } from "@/lib/company";
import Planner from "./Planner";
import { faq } from "./content";

const canonical = `${companyFacts.website}/guides/private-label-massager-moq`;
const title = "Massager OEM/ODM Customization & MOQ Guide (50, 300, 500 Units) | JAMOOZ";
const description = "JAMOOZ is an OEM/ODM massager and personal care device manufacturer. Compare order minimums for custom logos, housing colors and packaging at 50, 300 and 500 units.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, siteName: "JAMOOZ", type: "website" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": canonical + "#faq",
  url: canonical,
  inLanguage: "en",
  name: title,
  description,
  publisher: { "@id": companyFacts.website + "/#organization" },
  isPartOf: { "@id": companyFacts.website + "/#website" },
  mainEntity: faq.map(({question, answer}) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function Guide() {
  return <div id="moq-guide" className="bg-[#fbfaff] text-[#2d2047]">
    <JsonLd data={schema} />
    <section className="border-b border-violet-100 bg-[radial-gradient(circle_at_90%_10%,#e5d6ff_0%,transparent_34%),linear-gradient(135deg,#ffffff,#f1ebff)] pt-36 pb-12 sm:pt-44 sm:pb-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        <h1 className="max-w-4xl text-[42px] font-bold leading-[1.03] tracking-[-0.045em] sm:text-6xl lg:text-[68px]">What can you customize at <span className="text-violet-700">50, 300 or 500 massagers?</span></h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-700">JAMOOZ is an OEM/ODM massager and personal care device manufacturer. Check the minimum order quantity (MOQ) for one model below.</p>
      </div>
    </section>
    <Planner />
  </div>;
}
