import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import "./product-overview.css";
import ProductLeadTime from "@/components/ProductLeadTime";
import FaqBlock from "@/components/FaqBlock";
import InquiryForm from "@/components/InquiryForm";
import ProductGallery from "@/components/ProductGallery";
import ProductJsonLd from "@/components/ProductJsonLd";
import RegionalPricingCard from "@/components/RegionalPricingCard";
import RelatedProducts from "@/components/RelatedProducts";
import WalkthroughVideo from "@/components/WalkthroughVideo";
import { contactLinks } from "@/lib/company";
import { productFaqs } from "@/lib/faq";
import { liveCategoryFor } from "@/lib/product-categories";
import type { ProductDetailConfig, ProductSpecStatus } from "@/lib/product-detail";
import { buildWhatsAppInquiryMessage } from "@/lib/whatsapp";

const shell = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const sectionLabel = "text-[11px] font-black uppercase tracking-[0.22em] text-[#315b8d]";
const sectionTitle = "mt-3 text-3xl font-semibold tracking-[-0.035em] text-[#17243a] sm:text-4xl lg:text-[44px]";

const statusStyles: Record<ProductSpecStatus, string> = {
  Confirmed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  TBC: "bg-slate-100 text-slate-700 ring-slate-200",
};

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-2"><path d="M4 10h12M11 5l5 5-5 5" /></svg>;
}

export default function ProductDetailTemplate({ product }: { product: ProductDetailConfig }) {
  const compact = product.slug === "jmz-903";
  const sourcePage = `/products/${product.slug}`;
  const productName = `${product.model} – ${product.name}`;
  const whatsappUrl = contactLinks.whatsapp(buildWhatsAppInquiryMessage({ sourcePage, product: productName }));

  // D020 rule B-2: the category level only appears once that category page is
  // live, so products without a published category keep a two-segment trail.
  const category = liveCategoryFor(product.category);
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    ...(category ? [{ name: category.label, href: category.href }] : []),
    { name: product.model, href: sourcePage },
  ];

  // D020 rule N-7: related links must resolve to real pages. A product whose
  // cluster has no published category page contributes only the links declared
  // on the product itself; same-cluster product links are added once those
  // products are published.
  const relatedProducts = [
    ...(category ? [{ href: category.href, eyebrow: "Category", name: category.label, linkLabel: "View Category" }] : []),
    ...(product.relatedLinks ?? []),
    ...(["jmz-901", "jmz-908"].includes(product.slug) ? [{
      href: "/products/jmz-902",
      eyebrow: "Portable skin care",
      name: "JMZ-902 Red and Blue LED Spot Care Kit",
      linkLabel: "View LED Kit",
    }] : []),
  ];

  return (
    <main className="overflow-x-hidden bg-[#fbfcfe] text-[#334055]">
      <link rel="stylesheet" href="/product-theme.css" precedence="product" />
      <section className={`product-overview-compact border-b border-[#dfe5ee] bg-[linear-gradient(135deg,#fbfdff_0%,#eef3f8_55%,#e6edf5_100%)] py-10 sm:py-14 lg:py-20`}>
        <div className={`${shell} grid items-center gap-10 lg:grid-cols-[55fr_45fr] lg:gap-14`}>
          <div className="min-w-0 lg:col-span-2">
            <ProductJsonLd
              model={product.model}
              name={product.name}
              description={product.description}
              images={product.gallery.map((image) => image.src)}
              path={sourcePage}
              quoteOnly={product.customPricing}
              prices={product.customPricing
                ? undefined
                : product.regionalPricing?.currency === "USD"
                  ? product.regionalPricing.defaultPriceTiers?.map((tier) => `US$${tier.price}`)
                  : product.priceTiers?.map((tier) => tier.price)}
            />
            <Breadcrumbs items={breadcrumbs} />
          </div>
          <ProductGallery model={product.model} images={product.gallery} showSourceLabel={false} />

          <div className="product-overview-details min-w-0">
            <p className={sectionLabel}>{product.model} · {product.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#17243a] sm:text-5xl lg:text-[58px]">{compact ? "Electric Cupping Massager with Heat & EMS" : product.name}</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#607086] sm:text-lg sm:leading-8">{compact ? "Rechargeable cupping and gua sha device with independently adjustable suction, warming and EMS." : product.description}</p>

            <div className="mt-7 flex flex-wrap gap-2">
              {product.badges.map((badge) => <span key={badge} className="rounded-full border border-[#ccd8e6] bg-white/85 px-3.5 py-2 text-xs font-bold text-[#24456f]">{badge}</span>)}
            </div>

            <div className="product-mobile-purchase">
              <p className="font-bold text-[#244f82]">{product.regionalPricing ? "Market pricing below" : product.customPricing ? "Custom Quote" : product.priceRange}</p>
              <p className="mt-1 text-sm text-[#334055]">{product.moq}</p>
              <div className="product-mobile-actions">
                <a href="#inquiry">Request a Quote</a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp Us</a>
              </div>
            </div>

            {product.regionalPricing ? <RegionalPricingCard config={product.regionalPricing} moq={product.moq} samplePrice={product.samplePrice} leadTime={product.leadTime} /> : <div className="product-overview-price mt-8 rounded-2xl border border-white/85 bg-white/82 p-5 shadow-[0_20px_55px_rgba(38,67,105,0.09)] backdrop-blur sm:p-6">
              {product.slug === "jmz-902" ? (
              <>
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#718097]">Pricing on request</p>
                <p className="mt-2 text-3xl font-black tracking-tight text-[#244f82]">50 sets minimum</p>
                <p className="mt-2 text-sm leading-6 text-[#607086]">Samples include batteries. For bulk orders, buyers supply three CR1620 cells per set.</p>
              </>
            ) : product.customPricing ? (
                <>
                  <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#718097]">Custom pricing</p>
                  <p className="mt-2 text-3xl font-black tracking-tight text-[#244f82]">Custom Quote</p>
                  <p className="mt-2 text-lg font-black text-[#334055]">MOQ 50 pcs</p>
                  <p className="mt-2 text-sm leading-6 text-[#607086]">Unit pricing follows the standard quantity tiers and is confirmed according to the selected functions, branding and packaging.</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {["Function Configuration", "Branding & Color", "Packaging & Quantity"].map((item) => <div key={item} className="rounded-xl border border-[#dfe5ee] bg-[#f7faff] px-3 py-3 text-center text-xs font-bold text-[#334055]">{item}</div>)}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#718097]">Volume price range</p>
                  <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
                    <p className="text-3xl font-black tracking-tight text-[#244f82]">{product.priceRange}</p>
                    <p className="pb-1 text-sm font-bold text-[#334055]">{product.moq}</p>
                  </div>
                  <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-[#dfe5ee] sm:grid-cols-4">
                    {product.priceTiers?.map((tier, index) => <div key={tier.quantity} className={`p-3 ${index % 2 === 0 ? "bg-[#f7faff]" : "bg-white"} ${index > 0 ? "border-l border-[#dfe5ee]" : ""}`}><p className="text-[10px] font-bold uppercase tracking-wider text-[#7a8799]">{tier.quantity}</p><p className="mt-1 text-sm font-black text-[#24344b]">{tier.price}</p></div>)}
                  </div>
                  <div className="sample-price-row mt-3 flex flex-wrap justify-between gap-2 text-xs text-[#708095]"><span>Sample price:  <strong className="text-[#334055]">{product.samplePrice}</strong></span><span>Volume prices are confirmed with the final quotation.</span></div>
                </>
              )}
              <ProductLeadTime leadTime={product.leadTime} />
            </div>}

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a href="#inquiry" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#244f82] px-6 py-3.5 text-sm font-black tracking-[0.08em] text-white shadow-lg shadow-[#244f82]/20 transition hover:-translate-y-0.5 hover:bg-[#193d69]">REQUEST A QUOTE <ArrowIcon /></a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#244f82] bg-white px-6 py-3.5 text-sm font-black tracking-[0.08em] text-[#244f82] transition hover:-translate-y-0.5 hover:bg-[#f4f8fc]">WHATSAPP US <ArrowIcon /></a>
            </div>
          </div>
        </div>
      </section>

      {product.procurementSpecItems && <section id="procurement" className="scroll-mt-24 border-b border-[#dfe5ee] bg-white py-8">
        <div className={shell}>
          <h2 className="text-xl font-semibold text-[#17243a]">{product.model} — {compact ? "Technical & Customization Summary" : "Procurement Summary"}</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {!compact && <div><dt className="text-sm text-slate-500">Standard order</dt><dd className="mt-1 font-semibold">MOQ 50 pcs · Samples available</dd></div>}
            {product.specs.filter(spec => product.procurementSpecItems?.includes(spec.item) && (!compact || spec.item !== "Functions") && spec.status === "Confirmed").map(spec => <div key={spec.item}><dt className="text-sm text-slate-500">{spec.item}</dt><dd className="mt-1 font-semibold">{spec.value}</dd></div>)}
            {compact && <><div><dt className="text-sm text-slate-500">Custom logo &amp; color box</dt><dd className="mt-1 font-semibold">500 pcs</dd></div><div><dt className="text-sm text-slate-500">Corrugated box</dt><dd className="mt-1 font-semibold">300 pcs</dd></div></>}
          </dl>
          <p className="mt-5 text-sm leading-6 text-slate-600">{compact ? "Send your target market and configuration to confirm available documentation." : "Custom logo and color box: 500 pcs. Corrugated box: 300 pcs. Send your target market and configuration to confirm available documentation."}</p>
          <div className="mt-3 flex flex-wrap gap-5 text-sm font-semibold text-[#244f82]"><a href="#specifications">Full specifications →</a><a href="#customization">Customization options →</a><a href="#inquiry">Request samples &amp; documents →</a></div>
        </div>
      </section>}

      {product.slug === "jmz-902" && <nav aria-label="Product details" className="border-b border-[#dfe5ee] bg-white">
        <div className={shell + " grid grid-cols-2 gap-3 py-5 text-sm font-semibold text-[#244f82] sm:grid-cols-4"}>
          {[["highlights","Key features"],["specifications","Specifications"],["customization","Private label"],["inquiry","Request samples"]].map(([id,text])=><a key={id} className="rounded-xl bg-[#f1f5fa] px-3 py-3 text-center hover:bg-[#e1ebf6]" href={"#"+id}>{text} ↓</a>)}
        </div>
      </nav>}

      <section id="highlights" className="scroll-mt-24 py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>{product.featuresLabel}</p>
          <h2 className={sectionTitle}>{product.featuresTitle}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#607086]">{product.featuresIntro}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.features.map((feature, index) => <article key={feature.title} className="rounded-3xl border border-[#dfe5ee] bg-white p-6 shadow-[0_16px_40px_rgba(38,67,105,0.05)]">{product.slug === "jmz-902" && <Image className="mb-4 aspect-[4/3] w-full rounded-xl object-contain" width={480} height={360} src={product.gallery[[5,7,2,11][index]].src} alt={product.gallery[[5,7,2,11][index]].alt} />}<span className="text-xs font-black text-[#4f79a8]">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-8 text-lg font-black text-[#1f3048]">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-[#66758a]">{feature.copy}</p></article>)}
          </div>
        </div>
      </section>

      {product.walkthrough && (
        <section id="walkthrough" className="scroll-mt-24 border-t border-[#dfe5ee] bg-white py-16 sm:py-20">
          <div className={shell}>
            <p className={sectionLabel}>Video walkthrough</p>
            <h2 className={sectionTitle}>{product.walkthrough.title}</h2>
            <div className="mt-8 max-w-4xl">
              <WalkthroughVideo
                src={product.walkthrough.video}
                poster={product.walkthrough.poster}
                title={product.walkthrough.title}
              />
              <p className="mt-4 text-sm leading-6 text-[#607086]">{product.walkthrough.caption}</p>
            </div>
          </div>
        </section>
      )}

      <section id="specifications" className="scroll-mt-24 border-y border-[#dfe5ee] bg-[#f1f5f9] py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>Data transparency</p>
          <h2 className={sectionTitle}>Product Specifications</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#607086]">{product.specsIntro}</p>
          {product.slug === "jmz-902" && <a className="mt-6 block" href="/products/jmz-902/dimensions.webp" target="_blank" rel="noreferrer"><Image src="/products/jmz-902/dimensions.webp" alt="JMZ-902 pod and compact measurements in millimeters" width={1152} height={864} className="mx-auto w-full max-w-3xl rounded-3xl" /><span className="mt-2 block text-center text-sm font-semibold text-[#244f82]">Open full-size dimensions ↗</span></a>}
          <div className="mt-10 overflow-x-auto rounded-3xl border border-[#d4dde8] bg-white">
            <table className="w-full table-fixed border-collapse text-left text-sm">
              <thead className="bg-[#172b48] text-white"><tr><th className="w-[34%] px-3 py-4 font-bold lg:w-[32%] sm:px-5">Item</th><th className="w-[36%] px-3 py-4 font-bold lg:w-[46%] sm:px-5">Value</th><th className="w-[30%] px-2 py-4 font-bold lg:w-[22%] sm:px-5">Status</th></tr></thead>
              <tbody>{product.specs.map((spec, index) => <tr key={spec.item} className={index % 2 === 0 ? "bg-white" : "bg-[#f7faff]"}><th scope="row" className="break-words border-t border-[#e3e9f0] px-3 py-4 font-bold text-[#26364d] sm:px-5">{spec.item}</th><td className="break-words border-t border-[#e3e9f0] px-3 py-4 leading-6 text-[#607086] sm:px-5">{spec.value}</td><td className="border-t border-[#e3e9f0] px-2 py-4 sm:px-5"><span className={`inline-flex max-w-full rounded-full px-2 py-1 text-[9px] font-black uppercase tracking-wide ring-1 ring-inset sm:px-2.5 sm:text-[10px] ${statusStyles[spec.status]}`}>{spec.status}</span></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="customization" className="scroll-mt-24 py-20 sm:py-24">
        <div className={shell}>
          <p className={sectionLabel}>OEM / ODM options</p>
          <h2 className={sectionTitle}>Prepare {product.model} for Your Market</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#607086]">{product.slug === "jmz-902" ? "Choose the finish, logo and packaging for your market. We confirm minimum quantities and lead times with your quote." : "Logo, color and retail packaging can be customized for qualified orders. Standard customization minimums are shown below; product structure, tooling, lead time and commercial terms are confirmed with the quotation."}</p>
          {product.slug === "jmz-902" && <Image src="/products/jmz-902/colors.webp" alt="Four compact finishes for private label orders" width={1152} height={864} className="mx-auto mt-6 w-full max-w-3xl rounded-3xl" />}
          {product.slug === "jmz-901" && <p className="mt-3 text-sm text-[#607086]">The red JAMOOZ box in the gallery illustrates a custom packaging design. Standard packaging may differ.</p>}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(product.customizationOptions ?? [{title:"Custom Logo",copy:"MOQ 500 pcs"},{title:"Custom Color",copy:"MOQ 500 pcs per color"},{title:"Color Box",copy:"MOQ 500 pcs"},{title:"Corrugated Box",copy:"MOQ 300 pcs"}]).map(({title, copy}, index) => <article key={title} className="rounded-3xl border border-[#dfe5ee] bg-white p-6"><span className="text-xs font-black text-[#4f79a8]">0{index + 1}</span><h3 className="mt-8 text-lg font-black text-[#1f3048]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#66758a]">{copy}</p></article>)}
          </div>
        </div>
      </section>

      {product.caseStudy && (
        <section className="border-t border-[#dfe5ee] bg-white py-14 sm:py-16">
          <div className={shell}>
            <Link
              href={product.caseStudy.href}
              className="group grid gap-6 rounded-3xl border border-[#dfe5ee] bg-[#f7faff] p-5 transition hover:border-[#b9cbe0] sm:p-7 md:grid-cols-[240px_1fr] md:items-center"
            >
              <div className="overflow-hidden rounded-2xl bg-[#e8eef5]">
                <Image
                  src={product.caseStudy.image}
                  alt={product.caseStudy.imageAlt}
                  width={1152}
                  height={864}
                  unoptimized
                  className="aspect-[4/3] h-auto w-full object-cover"
                  sizes="(min-width: 768px) 240px, 100vw"
                />
              </div>
              <div className="min-w-0">
                <p className={sectionLabel}>Case study</p>
                <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-[-0.025em] text-[#17243a] sm:text-[28px]">
                  {product.caseStudy.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#607086] sm:text-base">{product.caseStudy.summary}</p>
                <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-black tracking-[0.06em] text-[#244f82] transition group-hover:text-[#193d69]">
                  Read the case study
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-2">
                    <path d="M4 10h12M11 5l5 5-5 5" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <FaqBlock
        items={productFaqs[product.slug] ?? []}
        title={`Frequently Asked Questions About ${product.model}`}
      />

      <RelatedProducts items={relatedProducts} guides={category?.guides ?? []} />

      <section id="inquiry" className="product-inquiry scroll-mt-24 bg-[#172b48] py-20 text-white sm:py-24">
        <div className={`${shell} grid gap-12 lg:grid-cols-[.82fr_1.18fr]`}>
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#a9c4e4]">Factory inquiry</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-[44px]">Interested in {product.model}?</h2>
            <p className="mt-5 max-w-lg leading-7 text-white/68">{product.inquiryCopy}</p>
            <div className="product-inquiry-selected mt-8 rounded-3xl border border-white/12 bg-white/[0.06] p-6">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#a9c4e4]">Selected product</p>
              <p className="mt-3 text-2xl font-black">{product.model}</p>
              <p className="mt-2 text-sm leading-6 text-white/65">{product.name}</p>
              <div className="mt-5 flex flex-wrap gap-2">{product.badges.map((badge) => <span key={badge} className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs font-bold text-white/78">{badge}</span>)}</div>
            </div>
          </div>
          <div className="min-w-0 rounded-3xl border border-white/12 bg-white/[0.07] p-5 backdrop-blur sm:p-8">
            <InquiryForm id={`${product.slug}-inquiry-form`} sourcePage={sourcePage} theme="dark" initialProduct={productName} submitLabel="REQUEST FACTORY QUOTE" detailsOpen includeTargetMarket />
          </div>
        </div>
      </section>
    </main>
  );
}
