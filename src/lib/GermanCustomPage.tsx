'use client';

import { useConfiguratorReady } from "@/lib/useConfiguratorReady";
import { useMemo, useState } from 'react';
import Link from 'next/link';
import FaqBlock from '@/components/FaqBlock';
const customFaqs = [
{question:'Was lässt sich ohne neue Werkzeuge anpassen?',answer:'Logo, Farbe und Verpackung lassen sich ohne Änderung der Produktstruktur anpassen. Die Mindestmengen betragen 500 Stück für ein Logo, 500 Stück je Farbe, 500 Stück für eine Verkaufsverpackung und 300 Stück für einen Versandkarton. Änderungen an der Produktstruktur werden projektbezogen geprüft.'},
{question:'Ist eine kleinere Erstbestellung möglich?',answer:'Bei Standardbestellungen beginnt die Mindestmenge bei 50 Stück. Ob eine kleinere individuelle Serie oder Mischcharge möglich ist und welche Kosten entstehen, bestätigen wir für die gewählte Konfiguration im Angebot.'}
];

type Choice = {
  label: string;
  value: string;
  colorA?: string;
  colorB?: string;
};

const colors: Choice[] = [
  { label: "Cremeweiß", value: "Cremeweiß", colorA: '#f6f1e8', colorB: '#e6ded2' },
  { label: "Dunkles Marineblau", value: "Dunkles Marineblau", colorA: '#10284a', colorB: '#07172b' },
  { label: "Mattschwarz", value: "Mattschwarz", colorA: '#191a1b', colorB: '#050607' },
  { label: "Silber", value: "Silber", colorA: '#f0efec', colorB: '#c8c8c4' },
];

const finishes = ["Hochwertige matte Oberfläche", "Soft-Touch Silikon", "Metallic-Perlmutt", "Spiegelglanz"];
const nodes = ["Weichsilikon", "Feste TPR-Massageköpfe", "Hybrid-Komfortmassageköpfe"];
const branding = ["Ohne Logo", "Lasergravur", "Seidensiebdruck", "Metallplakette"];
const packaging = ["Standardverpackung", "Hochwertige Geschenkbox", "Kraftkarton", "Verkaufsbox mit Sichtfenster"];
const steps = ["Gehäusefarbe und Oberfläche", "Funktion und Massageköpfe", "Marke und Logo", "Verpackungsoptionen", "Auswahl und Angebot"];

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

export default function GermanCustomPage() {
  const ready = useConfiguratorReady();
  const [color, setColor] = useState<(typeof colors)[number] | null>(null);
  const [finish, setFinish] = useState("");
  const [node, setNode] = useState("");
  const [brand, setBrand] = useState("");
  const [pack, setPack] = useState("");

  const summary = useMemo(() => [
    ["Grundfarbe", color?.value ?? ""],
    ["Oberflächenfinish", finish],
    ["Massageköpfe", node],
    ["Branding-Methode", brand],
    ["Verpackungsart", pack],
  ], [color, finish, node, brand, pack]);
  const request = ["Kopfhautmassagegerät", ...summary.map(([, value]) => value).filter(Boolean)].join(" / ");
  const quoteHref = "/de/contact?modell=" + encodeURIComponent(request) + "#rfq-page-form";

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
             <p className="mono-label text-xs font-bold text-navy uppercase tracking-widest">Interaktives Design</p>
             <h1 className="serif-display mt-6 text-[36px] font-semibold leading-tight text-foreground md:text-[64px]">Individuelle Kopfhautpflege-Serie</h1>
             <p className="mt-6 text-lg text-muted max-w-xl">Wählen Sie Farbe, Oberfläche, Massageköpfe, Logo und Verpackung. Die Vorschau zeigt nur die Farbe. Wir prüfen Machbarkeit, Werkzeugbedarf und Preis für Ihre Auswahl.</p>
          </div>
          
          <div className="flex-grow flex items-center justify-center py-12">
             <div className="w-full max-w-xl">
               <ProductPreview selectedColor={color ?? colors[0]} />
             </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-border-warm">
            {["Ergonomische Form", "Präzise Massageköpfe", "Eigenes Logo", "Verpackungsoptionen"].map((feature) => (
              <div key={feature} className="text-center">
                <span className="text-2xl mb-2 block">✧</span>
                <p className="text-[11px] font-bold uppercase tracking-widest text-navy">{feature}</p>
              </div>
            ))}
          </div>

          <FaqBlock items={customFaqs} variant="warm" title="Fragen zur Individualisierung" />
        </div>

        {/* Controls Side */}
        <aside className="bg-white border-l border-border-warm flex min-w-0 flex-col">
          <div className="flex-grow p-5 md:p-8">
            <div className="space-y-12 pb-6">
              <p role="status" className="text-sm leading-6 text-muted">{ready ? "Nur ausgewählte Optionen werden in die Anfrage übernommen. Zum Abwählen erneut anklicken." : "Optionen werden geladen…"}</p>
              <section>
                <div className="flex items-center gap-4 mb-8">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white text-sm font-bold">1</span>
                  <h2 className="serif-display text-2xl font-semibold">Gehäusefarbe und Oberfläche</h2>
                </div>
                
                <div className="space-y-8">
                  <div>
                    <label className="mono-label text-[10px] font-bold text-muted uppercase tracking-widest mb-4 block">Grundfarbe auswählen</label>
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
                    <label className="mono-label text-[10px] font-bold text-muted uppercase tracking-widest mb-4 block">Oberflächenbehandlung</label>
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
                { title: "Funktion und Massageköpfe", list: nodes, current: node, setter: setNode, num: 2 },
                { title: "Marke und Logoverfahren", list: branding, current: brand, setter: setBrand, num: 3 },
                { title: "Verpackungs- und Geschenkprogramme", list: packaging, current: pack, setter: setPack, num: 4 },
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
                 <p className="mono-label text-[10px] font-bold text-muted uppercase tracking-widest mb-3">Zielkonfiguration</p>
                 <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {summary.map(([label, value]) => (
                      <div key={label} className="text-[11px]"><span className="text-muted">{label}:</span> <span className="font-bold text-navy uppercase">{value || "Noch offen"}</span></div>
                    ))}
                 </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                 <div className="text-left">
                    <p className="text-[10px] font-bold text-muted uppercase tracking-widest">Eigenes Logo oder Wunschfarbe</p>
                    <p className="serif-display text-2xl font-bold text-navy">500 Stück</p>
                 </div>
                 {ready ? (
                   <Link prefetch={false} href={quoteHref} className="btn-primary px-6 py-4 text-xs text-center shadow-xl">Angebot anfordern</Link>
                 ) : (
                   <span className="rounded-full bg-slate-100 px-6 py-4 text-xs text-slate-600">Optionen werden geladen…</span>
                 )}
                 <noscript><a className="underline" href="/de/contact#rfq-page-form">Angebot ohne Konfiguration anfordern</a></noscript>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
