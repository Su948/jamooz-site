import { options } from "@/lib/options-it";
import { applyDraftLinks, configurationDraft } from "@/lib/configuration-draft";
import { shareImage } from "@/lib/product-share";
import { kitPath, kitPageDetails } from "@/lib/jmz902-metadata";
import { inquiryLinks, inquirySelection } from "@/lib/localized-inquiry";
import { productEmail } from "@/lib/product-email";
import { localizedGallery } from '@/lib/localized-gallery';
import { localizedWhatsApp } from '@/lib/localized-whatsapp';
import localizedTitles from '@/lib/localized-page-titles.json';
import fs from 'node:fs';
import path from 'node:path';
import Head from 'next/head';
import Script from 'next/script';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { memo, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import routes from '@/lib/italian-routes.json';
import ItalianConfigurator from '@/lib/ItalianConfigurator';
import ItalianCustomPage from '@/lib/ItalianCustomPage';
import ItalianRegionalPricingCard from '@/lib/ItalianRegionalPricingCard';
import { jmzV002 } from '@/lib/preview-products/november-products';
import GoogleTagManager from '@/components/GoogleTagManager';
import MicrosoftClarity from '@/components/MicrosoftClarity';
import { saveAnalyticsConsent, useAnalyticsConsent } from '@/lib/analytics-consent';
import { trackConversionEvent } from '@/lib/analytics';
import { oemOptions } from '@/lib/rfq';

type Props = { title: string; description: string; markup: string; header: string; footer: string; url: string; english: string };
const domain = 'https://www.jmz.global';

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: routes.map(route => ({ params: { segments: route.split('/').filter(Boolean) } })), fallback: false,
});
export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const segments = (params?.segments ?? []) as string[];
  const route = '/' + segments.join('/');
  if (!routes.includes(route)) return { notFound: true };
  const dir = path.join(process.cwd(), 'src/content/it');
  const read = (name: string) => fs.readFileSync(path.join(dir, name), 'utf8');
  const content = JSON.parse(read((segments.join('_') || 'home') + '.json'));
  const english = route === '/contact' ? '/rfq' : route === '/certifications' ? '/about#quality-evidence' : route;
  const url = '/it'+route.replace(/\/$/,'');
  const localize = (html: string) => localizedWhatsApp(html, 'it', route, domain + url);
  // The homepage cards already carry individual model-specific messages.
  const markup = route === '/' ? content.markup : localizedGallery(inquiryLinks(localize(content.markup), 'it'), route);
  return {props:{...content, markup, title: localizedTitles[route as keyof typeof localizedTitles]?.it ?? content.title, url, english, header:read('header.html').replaceAll('__EN__',english).replaceAll('__DE__','/de'+route.replace(/\/$/,'')), footer: localize(read('footer.html')).replace('href="mailto:lee@jamooz.cn"', 'href="' + productEmail(url).replaceAll('&', '&amp;') + '"')}};
};

const StaticMarkup = memo(function StaticMarkup({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{__html: html}}/>;
});

export default function ItalianPage({title,description,markup,header,footer,url,english}:Props) {
  const [host,setHost] = useState<Element|null>(null);
  const [regionalHost,setRegionalHost]=useState<Element|null>(null);
  const consent=useAnalyticsConsent();
  useEffect(()=>{
    setHost(document.querySelector('it-configurator'));
    setRegionalHost(document.querySelector('it-regional-price'));
    const controller = new AbortController();
    if (url === "/it/contact") {
      const selected = inquirySelection(location.search, "it");
      applyDraftLinks(configurationDraft(selected, "it", options), controller.signal);
    }
    document.querySelectorAll<HTMLFormElement>('form').forEach(form=>{
      let startedAt=Date.now(), busy=false;
      const product=form.elements.namedItem('product') as HTMLTextAreaElement|null;
      const selected=inquirySelection(location.search, 'it');
      if(product && selected && !product.value) product.value=selected;
      const oem=form.elements.namedItem('oem') as HTMLSelectElement|null;
      if(oem) Array.from(oem.options).forEach((option,i)=>{option.value=oemOptions[i]??option.value;});
      form.addEventListener('input',()=>trackConversionEvent('form_start',{form_id:form.id,form_method:'online'}),{once:true,signal:controller.signal});
      form.addEventListener('submit',async event=>{
        event.preventDefault();
        if(busy)return;
        busy=true;
        const button=form.querySelector<HTMLButtonElement>('[type=submit]');
        const status=form.querySelector<HTMLElement>('[aria-live]');
        if(button) button.disabled=true;
        if(status) status.textContent='Invio della richiesta in corso…';
        try {
          const response=await fetch('/api/rfq',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(form)),startedAt,sourcePage:url})});
          const result=await response.json();
          if(!response.ok || !result.delivered || !result.reference) throw new Error();
          if(status)status.textContent='Grazie! La richiesta è stata consegnata. Riferimento: '+result.reference;
          trackConversionEvent('generate_lead',{form_id:form.id,form_method:'online',lead_id:result.reference});
          form.reset(); startedAt=Date.now();
        } catch { if(status)status.textContent='Non è stato possibile inviare la richiesta. Riprova oppure scrivi a lee@jamooz.cn.'; }
        finally {busy=false;if(button)button.disabled=false;}
      },{signal:controller.signal});
    });
    return ()=>controller.abort();
  },[url]);
  const isKit = english === kitPath;
  const cover = shareImage(english);
  return <>
    <Head>
        <title>{title + " | JAMOOZ"}</title><meta name="description" content={description}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:locale" content="it_IT"/><link rel="alternate" hrefLang="de" href={domain+url.replace(/^\/it/,"/de")}/><link rel="canonical" href={domain+url}/><link rel="alternate" hrefLang="it" href={domain+url}/>{url!=='/it/certifications' && url!=='/it/contact' && <link rel="alternate" hrefLang="en" href={domain+english}/>}
      {english !== "/rfq" && english !== "/about#quality-evidence" && <link rel="alternate" hrefLang="x-default" href={domain+english}/>}
      {cover && <meta property="og:url" content={domain+url}/>}
      {cover && <meta property="og:image" content={cover}/>}
      {cover && <meta property="og:image:alt" content={title}/>}
      {cover && <meta name="twitter:card" content="summary_large_image"/>}
      {cover && <meta name="twitter:image" content={cover}/>}
      {cover && <meta name="twitter:image:alt" content={title}/>}
    </Head>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': isKit ? 'ItemPage' : 'WebPage',
      ...(isKit ? kitPageDetails('it', description, domain+url) : {}),
      ...(cover && !isKit ? {
        identifier: english.split("/").pop()?.toUpperCase(),
        image: cover,
        description,
      } : {}),
      '@id': domain + url + '#webpage',
      url: domain + url,
      name: title,
      inLanguage: 'it',
      isPartOf: { '@id': domain + '/#website' },
    }).replace(/</g, '\\u003c') }} />
    <GoogleTagManager/><MicrosoftClarity/>
    <div style={{display:"contents"}} dangerouslySetInnerHTML={{__html:header}}/>{url==='/it/custom' ? <ItalianCustomPage/> : <StaticMarkup html={markup}/>}
    {host && createPortal(<ItalianConfigurator/>,host)}
    {regionalHost && jmzV002.regionalPricing && createPortal(<ItalianRegionalPricingCard config={{...jmzV002.regionalPricing,specialMarketLabel:'Giappone, Corea del Sud, Cina continentale, Hong Kong, Macao e Taiwan',defaultMarketLabel:'Tutti gli altri mercati'}} moq="Ordine minimo: 50 pezzi"/>,regionalHost)}
    <StaticMarkup html={footer}/>
    {(consent==='unset'|| url==='/it/privacy') && <aside className={consent==='unset'?'fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-3xl rounded-2xl border border-violet-200 bg-white p-5 shadow-xl':'mx-auto max-w-3xl p-5'}>
      <strong>Preferenze sulla privacy</strong><p>Con il tuo consenso analizziamo l’utilizzo del sito. <a href="/it/privacy">Informativa sulla privacy</a></p>
      <button className="p-3 font-semibold" onClick={()=>saveAnalyticsConsent('denied')}>Solo cookie necessari</button><button className="p-3 font-semibold text-violet-800" onClick={()=>saveAnalyticsConsent('granted')}>Consenti l’analisi</button>
    </aside>}
    <Script src="/it-assets/interactions.js" strategy="afterInteractive"/>
  </>;
}


