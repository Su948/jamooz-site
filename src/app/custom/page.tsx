'use client';

import { useConfiguratorReady } from "@/lib/useConfiguratorReady";
import { useMemo, useState } from 'react';
import Link from 'next/link';
import FaqBlock from '@/components/FaqBlock';
import { customFaqs } from '@/lib/faq';

type Choice = {
  label: string;
  value: string;
  colorA?: string;
  colorB?: string;
};

const colors: Choice[] = [
  { label: 'Warm Cream', value: 'Warm Cream', colorA: '#f6f1e8', colorB: '#e6ded2' },
  { label: 'Deep Navy', value: 'Deep Navy', colorA: '#10284a', colorB: '#07172b' },
  { label: 'Matte Black', value: 'Matte Black', colorA: '#191a1b', colorB: '#050607' },
  { label: 'Soft Silver', value: 'Soft Silver', colorA: '#f0efec', colorB: '#c8c8c4' },
];

const finishes = ['Premium Matte', 'Soft-touch Silicone', 'Metallic Pearl', 'Glossy Mirror'];
const nodes = ['Soft Silicone', 'Firm TPR Nodes', 'Hybrid Comfort Nodes'];
const branding = ["No logo", 'Laser Engraving', 'Silk-screen Print', 'Metal Badge'];
const packaging = ["Standard packaging", 'Luxury Gift Box', 'Kraft Box', 'Retail Window Box'];
const steps = ['Body Color & Finish', 'Function & Nodes', 'Branding & Logo', 'Packaging Options', 'Review & Quote'];

function ProductPreview({ selectedColor }: { selectedColor: Choice }) {
  return (
    <div className="relative group">
      <div className="product-visual min-h-[580px] rounded-3xl shadow-2xl transition-all duration-700" style={{ '--product-a': selectedColor.colorA, '--product-b': selectedColor.colorB, '--product-light': '#f26322' } as React.CSSProperties}>
        <div className="product-handle" />
        <div className="product-shell" />
        <div className="product-band" />
        <div className="product-nodes">
          {Array.from({ length: 7 }).map((_, index) => <span key={index} />)}
        </div>
        <div className="absolute left-1/2 top-[43%] -translate-x-1/2 -rotate-6 opacity-40 mix-blend-overlay">
          <span className="serif-display text-4xl font-bold tracking-tighter text-black">JAMOOZ</span>
        </div>
      </div>
      
      {/* Floating detail thumbnails */}
      <div className="absolute -left-6 top-12 space-y-4 hidden md:block">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-24 w-24 rounded-2xl border border-border-warm bg-white/60 p-2 backdrop-blur-md shadow-lg transition hover:scale-110">
            <div className="product-visual h-full rounded-xl scale-[0.6] origin-center" style={{ '--product-a': selectedColor.colorA, '--product-b': selectedColor.colorB, '--product-light': '#f26322' } as React.CSSProperties}>
              <div className="product-handle" /><div className="product-shell" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CustomPage() {
  const ready = useConfiguratorReady();
  const [color, setColor] = useState<(typeof colors)[number] | null>(null);
  const [finish, setFinish] = useState("");
  const [node, setNode] = useState("");
  const [brand, setBrand] = useState("");
  const [pack, setPack] = useState("");

  const summary = useMemo(() => [
    ['Base Color', color?.value ?? ""],
    ['Surface Finish', finish],
    ['Massage Nodes', node],
    ['Branding Method', brand],
    ['Packaging Type', pack],
  ], [color, finish, node, brand, pack]);
  const request = ["Scalp massager", ...summary.map(([, value]) => value).filter(Boolean)].join(" / ");
  const quoteHref = "/rfq?product=" + encodeURIComponent(request) + "#rfq-page-form";

  return (
    <div className="min-h-screen bg-background" data-component="oem-odm-configurator">
      <style>{`
        [data-component="oem-odm-configurator"] :is(main,aside,section,button,h1,h2) { min-width:0; overflow-wrap:anywhere }
        [data-component="oem-odm-configurator"] button[aria-pressed=true] { outline:2px solid #6d28d9; outline-offset:2px }
        [data-component="oem-odm-configurator"] aside button:disabled { opacity:.55; cursor:wait }
        @media(min-width:1200px){[data-component="oem-odm-configurator"] main {grid-template-columns:minmax(0,1fr) 580px}}
        @media(max-width:600px){[data-component="oem-odm-configurator"] aside button {padding-inline:6px}}
      `}</style>
      <main className="mx-auto grid max-w-[1600px] grid-cols-1 xl:grid-cols-[minmax(0,1fr)_580px]">
        {/* Visualizer Side */}
        <div className="min-w-0 bg-cream-soft p-5 md:p-12 flex flex-col min-h-[calc(100vh-88px)]">
          <div className="max-w-3xl mb-12">
             <p className="mono-label text-xs font-bold text-navy uppercase tracking-widest">Interactive Design</p>
             <h1 className="serif-display mt-6 text-[36px] font-semibold leading-tight text-foreground md:text-[64px]">Custom Scalp Care Series</h1>
             <p className="mt-6 text-lg text-muted max-w-xl">Choose a color, finish, massage head, logo method and packaging. The preview shows the color only. We’ll confirm feasibility, tooling and pricing for your selection.</p>
          </div>
          
          <div className="flex-grow flex items-center justify-center py-12">
             <div className="w-full max-w-xl">
               <ProductPreview selectedColor={color ?? colors[0]} />
             </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-border-warm">
            {['Ergonomic Form', 'Precision Nodes', 'Custom Branding', 'Packaging options'].map((feature) => (
              <div key={feature} className="text-center">
                <span className="text-2xl mb-2 block">✧</span>
                <p className="text-[11px] font-bold uppercase tracking-widest text-navy">{feature}</p>
              </div>
            ))}
          </div>

          <FaqBlock items={customFaqs} variant="warm" title="Customisation FAQ" />
          <Link href="/guides/private-label-massager-moq" className="mt-4 inline-block text-sm font-semibold leading-6 text-violet-800 underline underline-offset-4 hover:text-violet-950">
            Calculate your private-label order MOQ <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Controls Side */}
        <aside className="bg-white border-l border-border-warm flex min-w-0 flex-col">
          <div className="flex-grow p-5 md:p-8">
            <div className="space-y-12 pb-6">
              <p role="status" className="text-sm leading-6 text-muted">{ready ? "Only selected options go into your quote request. Select an option again to clear it." : "Loading options…"}</p>
              <section>
                <div className="flex items-center gap-4 mb-8">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white text-sm font-bold">1</span>
                  <h2 className="serif-display text-2xl font-semibold">Body Color & Finish</h2>
                </div>
                
                <div className="space-y-8">
                  <div>
                    <label className="mono-label text-[10px] font-bold text-muted uppercase tracking-widest mb-4 block">Select Base Color</label>
                    <div className="grid grid-cols-4 gap-2">
                      {colors.map((item) => (
                        <button disabled={!ready} key={item.value} aria-pressed={color?.value === item.value} onClick={() => setColor(color === item ? null : item)} className={`group relative flex flex-col items-center gap-3`}>
                          <div className={`h-14 w-14 rounded-full border-2 p-1 transition-all ${color?.value === item.value ? 'border-navy scale-110 shadow-lg' : 'border-transparent'}`}>
                             <div className="h-full w-full rounded-full" style={{ background: `linear-gradient(135deg, ${item.colorA}, ${item.colorB})` }} />
                          </div>
                          <span className={`text-[10px] font-bold tracking-wider uppercase transition-colors ${color?.value === item.value ? 'text-navy' : 'text-muted group-hover:text-navy'}`}>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mono-label text-[10px] font-bold text-muted uppercase tracking-widest mb-4 block">Surface Treatment</label>
                    <div className="grid grid-cols-2 gap-3">
                      {finishes.map((item) => (
                        <button disabled={!ready} key={item} aria-pressed={finish === item} onClick={() => setFinish(finish === item ? "" : item)} className={`rounded-xl border-2 px-6 py-4 text-sm font-bold transition-all ${finish === item ? 'border-navy bg-navy text-white' : 'border-border-warm hover:border-navy'}`}>{item}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Step 2-4: Other Options */}
              {[
                { title: 'Function & Massage Nodes', list: nodes, current: node, setter: setNode, num: 2 },
                { title: 'Branding & Logo Methods', list: branding, current: brand, setter: setBrand, num: 3 },
                { title: 'Packaging & Gift Programs', list: packaging, current: pack, setter: setPack, num: 4 },
              ].map((step) => (
                <section key={step.title} className="pt-12 border-t border-border-warm">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-border-warm text-muted text-sm font-bold">{step.num}</span>
                    <h2 className="serif-display text-2xl font-semibold">{step.title}</h2>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {step.list.map((item) => (
                      <button disabled={!ready} key={item} aria-pressed={step.current === item} onClick={() => step.setter(step.current === item ? "" : item)} className={`rounded-xl border-2 px-8 py-5 text-left text-sm font-bold flex items-center justify-between transition-all ${step.current === item ? 'border-accent bg-orange-50/30 text-accent' : 'border-border-warm hover:border-navy'}`}>
                        {item}
                        {step.current === item && <span className="text-xl">✓</span>}
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* Bottom Summary Bar */}
          <div className="bg-cream-soft border-t border-border-warm p-8">
            <div className="flex flex-col gap-5">
              <div className="flex-grow">
                 <p className="mono-label text-[10px] font-bold text-muted uppercase tracking-widest mb-3">Target Configuration</p>
                 <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {summary.map(([label, value]) => (
                      <div key={label} className="text-[11px]"><span className="text-muted">{label}:</span> <span className="font-bold text-navy uppercase">{value || "To confirm"}</span></div>
                    ))}
                 </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                 <div className="text-left">
                    <p className="text-[10px] font-bold text-muted uppercase tracking-widest">Custom logo or color</p>
                    <p className="serif-display text-2xl font-bold text-navy">500 units</p>
                 </div>
                 {ready ? (
                   <Link prefetch={false} href={quoteHref} className="btn-primary px-6 py-4 text-xs text-center shadow-xl">Request a quote</Link>
                 ) : (
                   <span className="rounded-full bg-slate-100 px-6 py-4 text-xs text-slate-600">Loading options…</span>
                 )}
                 <noscript><a className="underline" href="/rfq#rfq-page-form">Request a quote without selecting options</a></noscript>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
