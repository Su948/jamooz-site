import CatalogData from "@/components/CatalogData";
import { neckModels, price } from "@/lib/neck-catalog";
import NeckCompliance from "@/components/NeckCompliance";
import { coreAlternates } from "@/lib/core-alternates";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { jmzCspl005 } from "@/lib/preview-products/november-products";

const pagePath = "/guides/neck-shoulder-massager-selection";

export const metadata: Metadata = {
  title: "Compare Neck Massage Pillows | Battery, Heat & Fit | JAMOOZ",
  description: "Compare nine JAMOOZ neck massagers by battery voltage, capacity, heat levels, dimensions, net weight and fit. Review U-shaped wearables and pillows.",
  alternates: coreAlternates(pagePath),
  robots: { index: true, follow: true },
  openGraph: {
    title: "Compare Neck Massage Pillows | Battery, Heat & Fit | JAMOOZ",
    description: "Compare neck and shoulder massage-device formats for wholesale and OEM/ODM projects.",
    url: pagePath,
    type: "article",
    images: [{ url: "/products/jmz-706h/01-home-card-wide.png", width: 1200, height: 630, alt: "JAMOOZ neck and shoulder massage devices" }],
  },
};

const products = [
  { model: "JMZ-706H", name: "Cordless 4-Point Heated Neck Massage Pillow", image: "/products/jmz-706h/01-hero.webp", href: "/products/jmz-706h", tags: ["4-point kneading", "Heating", "3500mAh", "Type-C"] },
  { model: "JMZ-706W", name: "4-Point Heated Neck & Trapezius Massage Pillow", image: "/products/jmz-706w/01-hero.webp", href: "/products/jmz-706w", tags: ["4 modes", "3 speeds", "2 heat levels", "3500mAh"] },
  { model: "JMZ-729S", name: "Contoured Electric Neck Massage Pillow", image: "/products/jmz-729s/01-hero.webp", href: "/products/jmz-729s", tags: ["3 massage modes", "2 heat levels", "2000mAh", "Removable cover"] },
  { model: "JMZ-801", name: "Cloud Neck Support Pillow", image: "/products/jmz-801/01-hero.webp", href: "/products/jmz-801", tags: ["3 modes", "Cordless", "15-min auto-off", "Foldable"] },
  { model: "JMZ-807P", name: "Cloud Plus Heated Neck Massage Pillow", image: "/products/jmz-807p/01-hero.webp", href: "/products/jmz-807p", tags: ["3 massage modes", "3 heat levels", "2600mAh", "1kg"] },
  { model: "JMZ-CSPL002", name: "Neck Pinch Massage Pillow", image: "/products/jmz-cspl002/01-hero.webp", href: "/products/jmz-cspl002", tags: ["Kneading & pinching", "Heating", "2000mAh", "1.4kg"] },
  { model: "JMZ-CSPL003", name: "Mini Kneading Neck Massage Pillow", image: "/products/jmz-cspl003/01-hero.webp", href: "/products/jmz-cspl003", tags: ["4-point kneading", "2 intensity levels", "2000mAh", "1.1kg"] },
  { model: "JMZ-R006", name: "3D Kneading Neck & Shoulder Massager", image: "/products/jmz-r006/JMZ-R006-01-home-card.webp", href: "/products/jmz-r006", tags: ["3D kneading", "Heating", "Type-C", "USB rechargeable"] },
  { model: jmzCspl005.model, name: jmzCspl005.name, image: jmzCspl005.gallery[0].src, href: `/products/${jmzCspl005.slug}`, tags: jmzCspl005.badges },
] as const;


const comparisonFields = [
  { label: "Fit", field: /^Format$/ },
  { label: "Battery voltage & capacity", field: /^Battery( Voltage| Capacity| \/ Charging)?$/i },
  { label: "Heat settings", field: /^(Heating|Warming)$/i },
  { label: "Dimensions", field: /^Product (Size|Dimensions)$/i },
  { label: "Net weight¹", field: /^(Net Weight|Approximate Weight|Product Weight)$/i },
  { label: "Modes & controls", field: /^(Massage Modes|Modes|Massage Programs|Massage Intensity|Kneading|Controls?|Control Method)/i },
];

const rows = products.map(product => {
  const source = neckModels.find(p => p.model === product.model)!;
  const confirmed = source.specs.filter(s => s.status === "Confirmed");
  const cells = comparisonFields.map(({field, label}) => {
    if (label === "Fit") return [{item:"Format", value:product.model === "JMZ-R006" ? "Wearable U-shape" : "Pillow"}];
    const matches = confirmed.filter(s => field.test(s.item));
    if (label === "Heat settings" && !matches.length) {
      const heat = confirmed.find(s => /Functions$/.test(s.item) && /heat/i.test(s.value));
      if (heat) return [{item:"Heating", value:heat.value.match(/\d+-level heating/i)?.[0] ?? "Heating"}];
    }
    return matches.map(s => {
      if (product.model === "JMZ-706H" && s.item === "Product dimensions" && s.value === "33 × 17 × 32 cm") {
        return { item: s.item, value: "330 × 170 × 320 mm" };
      }
      return {item:s.item, value:(s.item === "Massage Intensity" ? "Intensity: " : "") + s.value.replace(/(\d)(mAh|kg|mm)\b/g, "$1 $2")};
    });
  });
  return {...product, slug:source.slug, price:price(source), cells, specs:cells.flat()};
});

const faqs = [
  ["How does a wearable U-shape differ from a massage pillow?", "JMZ-R006 rests on the shoulders. Use its two lanyards to adjust contact. For a pillow, check the backrest height, strap position and where the massage heads meet the neck."],
  ["Which neck massage pillow has three heat settings?", "JMZ-807P has three nominal settings of 38°C, 40°C and 45°C. JMZ-706W and JMZ-706H each have two heat settings."],
  ["How do the JMZ-706W and JMZ-807P batteries compare?", "JMZ-706W has a 7.4 V, 3,500 mAh battery. JMZ-807P has a 3.7 V, 2,600 mAh battery. Compare runtime with the same heat and massage settings."],
  ["What should I send to request samples?", "Send your shortlisted models, intended seating position, destination market and estimated quantity. Standard orders start at 50 units per model."],
] as const;

const buyerChecks = [
  ["Format", "Decide whether your channel needs a pillow, compact neck support or wearable U-shaped massager."],
  ["Contact style", "Compare kneading-head layout, intensity options and how the product sits against the neck or trapezius."],
  ["Power & charging", "Confirm battery, charging interface and rated input for the exact model before ordering."],
  ["Warming options", "Check whether heat is independent, how many levels are available and how it is controlled."],
  ["Packaging & branding", "Confirm logo method, color, retail box, accessories and the minimum quantity for each custom item."],
  ["Market documents", "Match each certificate or report to the model, configuration and destination market."],
] as const;

export default function NeckShoulderSelectionGuidePage() {
  return (
    <div data-jmz-catalog="" className="bg-[#fbfaff] text-[#2d2047]">
      <CatalogData path={pagePath} name="Compare Neck Massage Pillows and Wearable Massagers" models={rows} questions={faqs} />

      <section className="border-b border-violet-100 bg-[radial-gradient(circle_at_90%_10%,#e5d6ff_0%,transparent_34%),linear-gradient(135deg,#ffffff,#f1ebff)]">
        <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-8 sm:px-8 lg:pb-24 lg:pt-10">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Neck & Shoulder Selection Guide", href: pagePath }]} />
          <div className="mt-5 max-w-5xl sm:mt-10">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-violet-700">Product selection guide</p>
            <h1 className="mt-4 text-[34px] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-6xl lg:text-[68px]">Compare Neck Massage Pillows and Wearable Massagers</h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-600 sm:text-lg">Compare eight pillows and one U-shaped wearable by fit, battery voltage and capacity, heat settings, dimensions and net weight.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {[`${products.length} available models`, "MOQ from 50 pcs"].map((item) => <span key={item} className="rounded-full border border-violet-200 bg-white px-4 py-2.5 text-sm font-bold text-violet-800">{item}</span>)}
            </div>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row-reverse sm:justify-end">
              <Link href="/rfq?product=Neck%20massage%20pillow%20selection" className="inline-flex min-h-12 items-center justify-center rounded-full border border-violet-300 bg-white px-5 py-3 text-sm font-bold text-violet-800 hover:bg-violet-50">Request a recommendation</Link>
              <a href="#model-comparison" className="inline-flex min-h-12 items-center justify-center rounded-full bg-violet-700 px-6 py-3 text-sm font-bold text-white hover:bg-violet-800">Compare all 9 models</a>
            </div>
          </div>
        </div>
      </section>


      <section id="model-comparison" aria-labelledby="comparison-title" className="scroll-mt-28 border-y border-violet-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <h2 id="comparison-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Compare specifications side by side</h2>
          <p id="comparison-help" className="mt-5 max-w-4xl text-base leading-8 text-zinc-700">Compare the published specifications for all {products.length} models. Speed, intensity and massage modes describe different controls. Battery capacity does not establish runtime. A dash marks an unpublished specification.</p>
          <p className="mt-3 text-sm leading-7 text-zinc-600">Open a model for its full specifications.<span className="hidden md:inline lg:hidden"> Scroll the table horizontally to compare all fields.</span></p>
          <div tabIndex={0} role="region" aria-label="Neck massager specification comparison" aria-describedby="comparison-help" className="mt-8 hidden md:block max-w-full overflow-x-auto rounded-2xl border border-violet-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700">
            <table className="w-full min-w-[960px] table-fixed border-collapse text-left text-xs leading-5 [overflow-wrap:anywhere]">
              <caption className="sr-only">Confirmed neck and shoulder massager specifications by model</caption>
              <colgroup>
                <col className="w-[17%]" />
                <col className="w-[10%]" />
                <col className="w-[15%]" />
                <col className="w-[12%]" />
                <col className="w-[14%]" />
                <col className="w-[12%]" />
                <col className="w-[20%]" />
              </colgroup>
              <thead className="bg-violet-50 text-violet-950">
                <tr>
                  <th scope="col" className="sticky left-0 z-20 border-b border-violet-200 bg-violet-50 px-3 py-3">Model &amp; format</th>
                  {comparisonFields.map((column) => <th key={column.label} scope="col" className="border-b border-violet-200 px-3 py-3">{column.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((product) => (
                  <tr key={product.model}>
                    <th scope="row" className="sticky left-0 z-10 border-b border-violet-100 bg-white px-3 py-3 align-top">
                      <Link href={product.href} className="inline-block py-1 font-bold text-violet-800 underline underline-offset-4">{product.model}</Link>
                      <span className="mt-1 block font-normal text-zinc-700">{product.name}</span>
                    </th>
                    {comparisonFields.map((column, i) => (
                      <td key={column.label} className="border-b border-violet-100 px-3 py-3 align-top text-zinc-700">
                        {product.cells[i].length ? product.cells[i].map(s => <p key={s.item} className="mb-1 last:mb-0">{/approximate weight|product weight/i.test(s.item) && s.item + ": "}{s.value}</p>) : "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 space-y-4 md:hidden">
            {rows.map(row => <article key={row.model} className="rounded-2xl border border-violet-200 bg-white p-4">
              <div className="flex items-center gap-3">
                <Image src={row.image} alt="" width={76} height={76} className="size-[76px] rounded-xl bg-violet-50 object-contain" />
                <div><h3><Link className="font-bold text-violet-800 underline underline-offset-4" href={row.href}>{row.model}</Link></h3>
                  <p className="mt-1 text-sm leading-5">{row.name}</p></div>
              </div>
              <dl className="mt-3 divide-y divide-violet-100 text-sm">
                {row.cells.map((cell,i) => <div key={i} className="grid grid-cols-[40%_1fr] gap-3 py-2.5">
                  <dt className="font-medium text-zinc-600">{comparisonFields[i].label}</dt>
                  <dd>{cell.length ? cell.map(s => <p key={s.item}>{/approximate weight|product weight/i.test(s.item) && s.item + ": "}{s.value}</p>) : "—"}</dd>
                </div>)}
              </dl>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-violet-100 pt-3 text-sm font-semibold text-violet-800">
                <span>{row.price}</span>
                <Link className="rounded-full bg-violet-700 px-4 py-3 text-white" href={`/rfq?product=${encodeURIComponent(row.model)}`}>Get a quote</Link>
              </div>
            </article>)}
          </div>
          <p className="mt-4 text-sm leading-6 text-zinc-600">¹ JMZ-706H and JMZ-CSPL005 list approximate product weights. Other published weights in this column are net weights.</p>
          <NeckCompliance />
        </div>
      </section>

      <section className="hidden py-16 md:block sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-violet-700">Compare the range</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Compare {products.length} models for different product lines</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rows.map((product) => (
              <article key={product.model} className="overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-950/8">
                <div className="relative aspect-[4/3] bg-[#f5f3f8]">
                  <Image src={product.image} alt={`${product.model} ${product.name}`} fill sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw" className="object-contain p-3" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-700">{product.model}</p>
                  <h3 className="mt-3 text-xl font-black leading-7">{product.name}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.tags.map((tag) => <span key={tag} className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-800">{tag}</span>)}
                  </div>
                  <p className="mt-4 text-sm font-semibold text-violet-800">{product.price}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <Link href={product.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-black text-violet-700 hover:text-violet-900">VIEW SPECIFICATIONS <span aria-hidden>→</span></Link>
                    <Link href={`/rfq?product=${encodeURIComponent(product.model)}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-black text-violet-700 hover:text-violet-900">QUOTE THIS MODEL <span aria-hidden>→</span></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-violet-100 bg-violet-50/50 py-16 sm:py-20" aria-labelledby="pillow-shortlist">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 id="pillow-shortlist" className="text-3xl font-semibold tracking-tight sm:text-4xl">Which neck massage pillow should you sample?</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-700">For wholesale and private-label projects, compare the physical format first. Then choose the controls and warming options your product range needs. Battery capacity alone does not establish runtime.</p>
          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            <article className="rounded-2xl border border-violet-200 bg-white p-6">
              <h3 className="text-xl font-semibold">Compare speed and intensity controls</h3>
              <p className="mt-4 text-base leading-7 text-zinc-700">JMZ-706W offers four-point kneading with three speeds. JMZ-706H uses three intensity levels and includes a chair strap. Review the difference with physical samples.</p>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-700">Planning your own packaging? <Link href="/cases/east-asia-jmz-706h-private-label-oem" className="font-semibold text-violet-800 underline underline-offset-4">See how the JMZ-706H project combined a device logo, retail box and localized manual</Link>.</p>
              <div className="mt-5 flex flex-wrap gap-5 text-sm font-bold text-violet-800"><Link href="/products/jmz-706w">Compare JMZ-706W →</Link><Link href="/products/jmz-706h">Compare JMZ-706H →</Link></div>
            </article>
            <article className="rounded-2xl border border-violet-200 bg-white p-6">
              <h3 className="text-xl font-semibold">Compare size and warming options</h3>
              <p className="mt-4 text-base leading-7 text-zinc-700">JMZ-807P measures 300 × 270 × 130 mm and offers three warming levels. JMZ-729S measures 580 × 440 × 120 mm with two warming levels and a removable cover.</p>
              <div className="mt-5 flex flex-wrap gap-5 text-sm font-bold text-violet-800"><Link href="/products/jmz-807p">Review JMZ-807P →</Link><Link href="/products/jmz-729s">Review JMZ-729S →</Link></div>
            </article>
            <article className="rounded-2xl border border-violet-200 bg-white p-6">
              <h3 className="text-xl font-semibold">Compare pillow and wearable formats</h3>
              <p className="mt-4 text-base leading-7 text-zinc-700">JMZ-R006 has a wearable U-shaped format and double lanyards. Compare its wearing position with the pillow models before choosing a neck and shoulder product for your channel.</p>
              <div className="mt-5 flex flex-wrap gap-5 text-sm font-bold text-violet-800"><Link href="/products/jmz-r006">Review JMZ-R006 →</Link><Link href="/products/neck-shoulder-massagers">See the full category →</Link></div>
            </article>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-6"><Link href="/rfq?product=Neck%20massage%20pillow%20sample%20shortlist" className="inline-flex min-h-12 items-center justify-center rounded-full bg-violet-700 px-7 py-3.5 text-base font-bold text-white">REQUEST SAMPLE OPTIONS</Link><Link href="/oem-odm" className="text-base font-bold text-violet-800">Review OEM / ODM development →</Link></div>
          <p className="mt-5 text-sm leading-7 text-zinc-600">Sample availability, customization minimums, documentation and delivery schedules are confirmed for the selected model and destination market.</p>
        </div>
      </section>

      <section className="border-y border-violet-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-violet-700">Buyer checklist</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">What should you compare before requesting a quote?</h2>
          <div className="mt-10 divide-y divide-violet-100 overflow-hidden rounded-3xl border border-violet-100">
            {buyerChecks.map(([title, copy], index) => (
              <article key={title} className="grid gap-3 bg-white p-6 sm:grid-cols-[44px_220px_1fr] sm:items-start sm:p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-xs font-black text-violet-800">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-black">{title}</h3>
                <p className="text-sm leading-7 text-zinc-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-[1180px] px-5 pt-12 sm:px-8">
        <h2 className="mb-5 text-3xl font-semibold">Neck massager comparison FAQ</h2>
        {faqs.map(([q,a]) => <details key={q} className="border-b border-violet-200 py-4">
          <summary className="cursor-pointer font-semibold">{q}</summary>
          <p className="mt-3 max-w-3xl leading-7 text-zinc-700">{a}</p>
        </details>)}
      </section>
      <section className="py-16 sm:py-20">
        <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-7 rounded-[32px] bg-[linear-gradient(135deg,#2d174d,#5f29a8)] px-7 py-10 text-white sm:px-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Need help narrowing the range?</h2>
            <p className="mt-4 max-w-3xl leading-7 text-white/72">Tell us your channel, target price, quantity, destination market and preferred massage format. We will help identify the models worth sampling.</p>
          </div>
          <Link href="/rfq?product=Neck%20massage%20pillow%20selection" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-black text-violet-800 transition hover:bg-violet-50">DISCUSS YOUR PRODUCT LINE</Link>
        </div>
      </section>
    </div>
  );
}
