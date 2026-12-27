import NeckCompliance from "@/components/NeckCompliance";
import CatalogData from "@/components/CatalogData";
import { jmz807p } from "@/lib/preview-products/planned-products";
import Image from 'next/image';
import Link from 'next/link';
import { neckModels as products, price } from "@/lib/neck-catalog";
import Breadcrumbs from '@/components/Breadcrumbs';

const previewImages: Record<string, string> = {
  'jmz-r006': '/products/category-preview/r006-studio-v1.jpg',
  'jmz-807p': '/products/category-preview/807p-studio-v1.jpg',
  'jmz-801': '/products/category-preview/801-studio-v1.jpg',
  'jmz-cspl002': '/products/category-preview/cspl002-studio-v1.jpg',
  'jmz-cspl003': '/products/category-preview/cspl003-studio-v1.jpg',
};
const breadcrumbItems = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Neck & Shoulder Massagers', href: '/products/neck-shoulder-massagers' },
];
const faqs = [
  ["How much do wholesale neck massagers cost?", "Published prices range from US$13.80 to US$32.00 per unit across seven models. JMZ-CSPL003 and JMZ-CSPL005 are quoted individually. Send your model, quantity and packaging requirements for a unit quote."],
  ['Which model should I start with?', 'Start with the wearing position and contact structure. R006 offers a U-shaped wearable format; the pillow models provide different contact layouts, sizes and controls. Compare a physical sample before final selection.'],
  ['What is the minimum order quantity?', 'All standard product orders start from 50 pieces. Custom logos and printed color boxes start at 500 units, custom housing colors at 500 units per color and corrugated boxes at 300 units.'],
  ['Can I order samples?', 'Samples are available. Tell us the model and delivery destination so we can confirm sample cost, shipping and availability.'],
  ['Can I add my brand and packaging?', 'Custom branding and packaging are available. Send your model, logo file, preferred housing color, box artwork and manual language for a quote.'],
  ['Which certificates and reports can you provide?', 'Available documentation depends on the model, configuration and destination market. Tell us where you plan to sell so we can confirm the relevant certificate scope and test reports.'],
  ['What is the delivery time?', 'The standard schedule is 7 days for samples after design approval, 15 days for 50 pcs, 20 days for 500 pcs and 35 days for 3,000 pcs. Special configurations, tooling, peak periods and other exceptions are discussed separately.'],
] as const;

export default function NeckCategoryPreview({ showPreviewNotice = true }: { showPreviewNotice?: boolean } = {}) {
  return <div data-jmz-catalog="" className="bg-[#faf9fd] text-[#3d2758]">
    {showPreviewNotice && <div className="bg-violet-100 px-5 py-2 text-center text-xs text-violet-800">肩颈分类页预览 · 未上线 · 不改变正式导航及首页四款展示</div>}
    <section className="border-b border-violet-100 bg-white">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
        <div>
          <div className="mb-7">
            <CatalogData path="/products/neck-shoulder-massagers" name="Neck & Shoulder Massager Manufacturer"
              questions={faqs} models={products.map(p => ({
                model:p.model, name:p.name, slug:p.slug, price:price(p),
                specs:[{item:"Features",value:p.badges.slice(0,3).join(" · ")}],
              }))} />
          <Breadcrumbs items={breadcrumbItems} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-violet-600">Wholesale · Private label · OEM / ODM</p>
          <h1 className="mt-4 max-w-2xl text-[32px] font-semibold leading-[1.12] tracking-tight sm:text-[42px] lg:text-[48px]">Neck &amp; Shoulder<br/><span className="text-violet-600">Massager Manufacturer</span></h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-600 sm:text-base">Order from 50 units per model. Published wholesale prices range from US$13.80 to US$32.00 per unit, depending on the model and quantity. Choose a standard design or request OEM branding and ODM development.</p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">{['MOQ from 50 pcs','Samples available','Custom branding & packaging'].map(t=><span key={t} className="rounded-full border border-violet-200 bg-violet-50 px-3 py-2">{t}</span>)}</div>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#range" className="rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white">Explore Models ↓</a><a href="/guides/neck-shoulder-massager-selection#model-comparison" className="rounded-full border border-violet-200 px-5 py-3 text-sm font-semibold">Compare Models</a></div>
        </div>
        <div className="relative overflow-hidden rounded-[28px] bg-[#f1eff7] p-6"><Image src={previewImages['jmz-807p']} alt={jmz807p.gallery[0].alt} width={700} height={500} priority className="aspect-[7/5] w-full object-contain mix-blend-multiply"/><div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-violet-200 pt-4 text-xs"><span>JMZ-807P · Rechargeable heated pillow</span><Link href="/products/jmz-807p" className="font-bold text-violet-700">View model →</Link></div></div>
      </div>
    </section>

    <section id="range" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-widest text-violet-600">The collection</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Wholesale catalog and unit prices</h2></div><span className="text-sm text-zinc-500">{products.length} models · <Link className="font-semibold text-violet-800 underline underline-offset-4" href="/guides/neck-shoulder-massager-selection">Compare neck massage pillows</Link></span></div>
      <div className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-4">
        {products.map(p => (
          <article key={p.slug} className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-violet-100 bg-white">
            <Link href={`/products/${p.slug}`} className="block bg-[#f3f2f6] p-2 md:p-4">
              <Image src={previewImages[p.slug] ?? p.gallery[0].src} alt={p.gallery[0].alt} width={520} height={390} className="aspect-[4/3] w-full object-contain mix-blend-multiply"/>
            </Link>
            <div className="flex flex-1 flex-col p-2.5 pb-0 sm:p-4 sm:pb-0 md:p-5">
              <p className="text-[11px] font-bold tracking-wider text-violet-700">{p.model}</p>
              <h3 className="mt-1 text-sm font-semibold leading-5 md:mt-2 md:text-lg md:leading-6">{p.name}</h3>
              <p className="mt-2 text-xs leading-4 text-zinc-600 md:mt-3 md:leading-6">{p.badges.slice(0,3).join(' · ')}</p>
              <div className="mt-auto flex flex-col pt-3 md:pt-5">
                <p className="mb-2 text-xs font-semibold md:mb-4 md:text-sm">{price(p)}</p>
                <Link href={`/products/${p.slug}`} className="mt-auto flex min-h-11 items-center justify-between border-t border-violet-100 text-xs font-semibold text-violet-700 md:pt-3 md:text-sm">
                  View Product <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="border-y border-violet-100 bg-[#f0ebfa]"><div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8"><p className="text-xs font-bold uppercase tracking-widest text-violet-600">Start with the structure</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">Choose the fit. Then compare the functions.</h2><div className="mt-7 grid gap-6 md:grid-cols-3">{[
      ['01','Wearable kneading','JMZ-R006','A U-shaped format with double lanyards. Evaluate contact position, fit and access to the controls.'],
      ['02','Contact & control','JMZ-706W / JMZ-706H','Both use four-point kneading. Compare speed control on 706W with intensity control and the chair strap on 706H.'],
      ['03','Pillow formats','729S / 807P / 801 / CSPL002 / CSPL003 / CSPL005','Compare pillow dimensions, contact layout and support. A smaller format or larger battery alone does not establish a better experience.'],
    ].map(([n,title,models,copy])=><div key={n} className="border-t border-violet-300 pt-5"><span className="text-xs text-violet-600">{n}</span><h3 className="mt-3 text-xl font-semibold">{title}</h3><p className="mt-2 text-xs font-semibold text-violet-600">{models}</p><p className="mt-3 text-sm leading-7 text-zinc-600">{copy}</p></div>)}</div>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-700">Will the pillow stay in place on a low backrest? <Link href="/blog/heated-neck-massager-vs-massage-pillow-b2b-sourcing-guide" className="font-semibold text-violet-800 underline underline-offset-4">Compare the same pillow on two chairs</Link>.</p></div></section>

    <section id="compare" className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8">
      <h2 className="text-3xl font-semibold tracking-tight">Plan your private-label order</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          ["50 units", "Standard model", "Choose a model and share the destination market for sample and freight pricing."],
          ["300 units", "Custom corrugated box", "Send box dimensions and the print layout for review."],
          ["500 units", "Logo, housing and retail box", "Combine a device logo, one custom housing color, a printed color box and a corrugated box on the same 500 units."],
        ].map(([qty,title,body]) => <article key={qty} className="rounded-2xl border border-violet-100 bg-white p-6">
          <p className="text-2xl font-bold text-violet-700">{qty}</p>
          <h3 className="mt-3 font-bold">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-700">{body}</p>
        </article>)}
      </div>
      <p className="mt-6 max-w-3xl leading-7">For ODM changes to the housing, controls or massage mechanism, send your design brief for a feasibility review and a separate tooling quote.</p>
      <Link href="/guides/private-label-massager-moq" className="mt-4 inline-block font-semibold text-violet-700 underline underline-offset-4">Check customization options by quantity</Link>
      <NeckCompliance />
    </section>

    <section className="mx-auto max-w-[1280px] px-5 pb-4 sm:px-8">
      <div className="rounded-2xl border border-violet-100 bg-white p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-widest text-violet-600">Beyond neck and shoulder</p>
        <p className="mt-3 text-sm leading-7 text-zinc-600">Buyers building a wider wellness range often compare these formats alongside neck care: <Link href="/products/jmz-901" className="font-semibold text-violet-700">JMZ-901 scalp massager</Link>, <Link href="/products/jmz-908" className="font-semibold text-violet-700">JMZ-908 eye massager</Link> and <Link href="/products/jmz-802" className="font-semibold text-violet-700">JMZ-802 hand &amp; wrist massager</Link>. Each product page lists its own confirmed specifications and customization scope.</p>
      </div>
    </section>

    <section className="bg-white border-y border-violet-100"><div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[.7fr_1.3fr]"><div><p className="text-xs font-bold uppercase tracking-widest text-violet-600">Buyer essentials</p><h2 className="mt-3 text-3xl font-semibold">Before you order.</h2><p className="mt-4 text-sm leading-7 text-zinc-600">Short answers for your shortlist. Project-specific terms are confirmed with your quotation.</p><Link href="/oem-odm" className="mt-5 block text-sm font-semibold text-violet-700">Explore OEM / ODM →</Link><Link href="/oem-odm#manufacturing-evidence" className="mt-4 block text-sm font-semibold text-violet-700">Review credentials →</Link></div><div id="faq">{faqs.map(([q,a])=><details key={q} className="group border-b border-violet-100 py-4"><summary className="cursor-pointer text-sm font-semibold leading-6">{q}</summary><p className="mt-3 text-sm leading-7 text-zinc-600">{a}</p></details>)}</div></div></section>
<section id="inquiry" className="scroll-mt-24 mx-auto max-w-[1280px] px-5 py-12 sm:px-8"><div className="rounded-[28px] bg-[#3d2758] p-7 text-white sm:p-10"><p className="text-xs uppercase tracking-widest text-violet-200">Build your shortlist with JAMOOZ</p><h2 className="mt-3 text-3xl font-semibold">Which models fit your next range?</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-white/75">Send the models, quantity and destination market. We will confirm sample availability, documentation and product-specific lead time.</p><Link href="/rfq?product=Neck%20%26%20Shoulder%20Massagers%20%E2%80%94%20sample%20and%20quotation%20request" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-violet-800">Request Samples &amp; Pricing →</Link></div></section>
  </div>;
}
