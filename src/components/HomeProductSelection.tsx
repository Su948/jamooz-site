'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { contactLinks } from '@/lib/company';
import { buildWhatsAppInquiryMessage } from '@/lib/whatsapp';

const categories = ['All', 'Scalp & Hair', 'Neck & Shoulder', 'Waist & Body', 'Eye & Hand'] as const;
const selection = [
  ['JMZ-901', 1], ['JMZ-706H', 2], ['JMZ-R006', 2], ['JMZ-818', 3],
  ['JMZ-723', 3], ['JMZ-908', 4], ['JMZ-802', 4], ['JMZ-903', 3],
] as const;

// Only add use photos with verified photographic provenance, keyed by exact model.
const verifiedScenes: Partial<Record<typeof selection[number][0], string>> = {};
type Product = {model:string; name:string; price:string; href:string; image:string; features:readonly string[]};

export default function HomeProductSelection({products}:{products:readonly Product[]}) {
  const [active, setActive] = useState(0);
  return <section id="product-range" aria-labelledby="featured-products-title" className="scroll-mt-24 border-b border-violet-100 bg-gradient-to-b from-white to-violet-50/50 py-10 md:py-14">
    <div className="mx-auto max-w-[1240px] px-3 sm:px-8">
      <h2 id="featured-products-title" className="text-center text-3xl font-semibold tracking-tight text-[#302050] sm:text-4xl">Featured Products</h2>
      <div role="group" aria-label="Filter featured products" className="my-6 flex flex-wrap justify-center gap-2 md:my-8">
        {categories.map((label,i)=><button type="button" key={label} onClick={()=>setActive(i)} aria-pressed={active===i}
          className="min-h-10 cursor-pointer rounded-full border border-violet-200 bg-white px-3 text-xs font-semibold text-violet-800 transition hover:bg-violet-50 aria-pressed:border-violet-700 aria-pressed:bg-violet-700 aria-pressed:text-white sm:px-5 sm:text-sm">{label}</button>)}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4" aria-live="polite">
        {selection.filter(([,category])=>!active || category===active).map(([model])=>{
          const product = products.find(item=>item.model===model)!;
          const scene = verifiedScenes[model];
          const onRequest = model === 'JMZ-818' || model === 'JMZ-908';
          const price = onRequest ? 'Request Pricing' : product.price.replace(/^\$/, 'US$$');
          const sizes = '(min-width: 1240px) 280px, (min-width: 1024px) 24vw, 48vw';
          return <article key={model} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm transition hover:shadow-lg hover:shadow-violet-900/10">
            <Link href={product.href} aria-label={'View '+model} className="relative block aspect-[4/3] overflow-hidden bg-white">
              <Image src={product.image} alt={product.name} fill sizes={sizes} className="object-contain"/>
              {scene && <Image src={scene} alt="" fill sizes={sizes} className="hidden bg-white object-cover opacity-0 transition-opacity duration-500 motion-reduce:transition-none lg:block lg:group-hover:opacity-100"/>}
            </Link>
            <div className="flex flex-1 flex-col p-3 sm:p-4">
              <p className="text-xs font-bold tracking-wider text-violet-700">{model}</p>
              <h3 className="mt-1.5 text-sm font-semibold leading-tight text-[#302050] sm:text-lg">{product.name}</h3>
              <ul className="my-3 flex flex-wrap content-start gap-1 sm:gap-1.5">
                {product.features.slice(0,3).map(label=><li key={label} className="rounded-md bg-violet-50 px-1.5 py-1 text-[11px] font-medium leading-tight text-violet-800 sm:text-xs">{label}</li>)}
              </ul>
              <div className="mt-auto border-t border-violet-100 pt-3">
                <p className="text-xs text-zinc-600">{onRequest ? 'OEM / ODM Pricing' : 'Reference Price'}</p>
                <p className="mt-1 text-sm font-bold leading-tight text-[#302050] sm:text-base">{price}</p>
                <p className="mt-1 text-xs text-zinc-600">MOQ: 50 pcs</p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <Link href={product.href} className="flex min-h-10 flex-1 items-center justify-center rounded-full bg-violet-700 text-xs font-bold text-white hover:bg-violet-800 sm:text-sm">View Product</Link>
                  <a href={contactLinks.whatsapp(buildWhatsAppInquiryMessage({sourcePage:'/',product:model+' – '+product.name}))} target="_blank" rel="noreferrer" aria-label={'Quote '+model+' on WhatsApp'} className="flex min-h-10 items-center justify-center rounded-full border border-violet-200 px-4 text-xs font-bold text-violet-800 hover:bg-violet-50 sm:text-sm">Quote</a>
                </div>
              </div>
            </div>
          </article>
        })}
      </div>
      <div className="mt-8 text-center"><Link href="/products" className="inline-flex min-h-11 items-center rounded-full border border-violet-300 bg-white px-6 text-sm font-bold text-violet-800 hover:bg-violet-50">View All Products →</Link></div>
    </div>
  </section>
}
