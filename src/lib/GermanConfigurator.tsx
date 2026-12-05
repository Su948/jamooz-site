import {useRef, useState} from 'react';
const customGroups = [
  { id:'c1',name:"Kopfhautmassagegerät",fabric:false,logo:{x:72,y:75},colors:[{name:"Weiß",hex:'#ffffff',file:'1.1.webp'},{name:"Grün",hex:'#315d34',file:'1.2.webp'},{name:"Rot",hex:'#d84d4d',file:'1.3.webp'},{name:"Violett",hex:'#8f86b9',file:'1.4.webp'}] },
  { id:'c2',name:"Nackenmassagegerät",fabric:false,logo:{x:72,y:56},colors:[{name:'Blau',hex:'#253c86',file:'2.1.webp'},{name:'Grau',hex:'#a7a7a7',file:'2.2.webp'}] },
  { id:'c3',name:"Massagegurt",fabric:false,logo:{x:58,y:55},colors:[{name:'Schwarz',hex:'#171717',file:'3.1.webp'},{name:'Grau',hex:'#8f8f8f',file:'3.2.webp'},{name:"Weiß",hex:'#ffffff',file:'3.3.webp'}] },
  { id:'c4',name:"Massagekissen",fabric:true,logo:{x:53,y:40},colors:[{name:'Blau',hex:'#6d8fc0',file:'4.1.webp'},{name:"Rot",hex:'#d84a3a',file:'4.2.webp'},{name:"Grün",hex:'#5f8589',file:'4.3.webp'}] },
] as const;
const customizationCapabilities = ["Eigenes Logo","Farben und Materialien","Funktionen und Ausstattung","Verpackungsdesign","Eigenmarke","Produktneuentwicklung"] as const;
const customizationServices = ["Logodruck","Wunschfarbe","Individuelle Verpackung","Funktionsanpassung","Eigenmarke"] as const;


export default function GermanConfigurator(){
  const [customGroup,setCustomGroup] = useState(0);
  const [customVariant,setCustomVariant] = useState(0);
  const [selectedServices,setSelectedServices] = useState<string[]>(["Logodruck","Individuelle Verpackung"]);
  const [logoPreview,setLogoPreview] = useState<string | null>(null);
  const [logoPosition,setLogoPosition] = useState<{x:number;y:number}>({x:customGroups[0].logo.x,y:customGroups[0].logo.y});
  const [logoScale,setLogoScale] = useState(1);
  const [logoRotation,setLogoRotation] = useState(0);
  const [draggingLogo,setDraggingLogo] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const group = customGroups[customGroup];
  const activeColor = group.colors[customVariant] || group.colors[0];
  const chooseGroup = (i:number) => { setCustomGroup(i); setCustomVariant(0); setLogoPosition({x:customGroups[i].logo.x,y:customGroups[i].logo.y}); };
  const toggleService = (service:string) => setSelectedServices(current => current.includes(service) ? current.filter(item => item !== service) : [...current,service]);
  const selectionServiceNames = selectedServices.map(service => service === "Logodruck" ? "Eigenes Logo" : service);
  const requestCustomQuote = () => {
    const form = document.getElementById('homepage-inquiry-form') as HTMLFormElement | null;
    const selection = `${group.name} · ${activeColor.name}${selectionServiceNames.length ? ` · ${selectionServiceNames.join(' · ')}` : ''}`;
    if (form) {
      const optionalDetails = form.querySelector('details');
      const product = form.elements.namedItem('product') as HTMLInputElement | null;
      const oem = form.elements.namedItem('oem') as HTMLSelectElement | null;
      const message = form.elements.namedItem('message') as HTMLTextAreaElement | null;
      if (product) product.value = group.name;
      if (oem) oem.value = "ODM – Produktanpassung";
      if (message) message.value = `Gewünschte Ausführung: ${selection}\nVeredelung: ${group.fabric ? 'Embroidery · Woven Label · Printed Label · Custom Packaging' : "Siebdruck · Lasergravur · UV-Druck"}`;
      if (optionalDetails) optionalDetails.open = true;
    }
    document.getElementById('inquiry')?.scrollIntoView({behavior:'smooth'});
  };
  const handleLogoUpload = (file:File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const image = new Image();
      image.onload = () => {
        const maxDimension = 900;
        const ratio = Math.min(1,maxDimension/Math.max(image.width,image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1,Math.round(image.width*ratio));
        canvas.height = Math.max(1,Math.round(image.height*ratio));
        const context = canvas.getContext('2d');
        if (!context) return;
        context.drawImage(image,0,0,canvas.width,canvas.height);
        const pixels = context.getImageData(0,0,canvas.width,canvas.height);
        for (let i=0;i<pixels.data.length;i+=4) {
          const minimum = Math.min(pixels.data[i],pixels.data[i+1],pixels.data[i+2]);
          if (minimum>=245) pixels.data[i+3]=0;
          else if (minimum>220) pixels.data[i+3]=Math.round(pixels.data[i+3]*((245-minimum)/25));
        }
        context.putImageData(pixels,0,0);
        setLogoPreview(canvas.toDataURL('image/png'));
        setLogoScale(1);
        setLogoRotation(0);
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  };
  const moveLogo = (clientX:number,clientY:number) => {
    const rect = previewRef.current?.getBoundingClientRect();
    if (!rect) return;
    setLogoPosition({x:Math.max(8,Math.min(92,((clientX-rect.left)/rect.width)*100)),y:Math.max(8,Math.min(92,((clientY-rect.top)/rect.height)*100))});
  };
return (    <section id="oem-odm" className="scroll-mt-24 bg-[#faf8ff] py-16 md:py-20">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center"><p className="text-xs font-black uppercase tracking-[0.24em] text-violet-700">OEM-/ODM-Anpassung</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#342050] sm:text-4xl">Gestalten Sie Ihr eigenes Massagegerät</h2><p className="mt-4 text-sm leading-6 text-zinc-600 sm:text-base sm:leading-7">Wählen Sie ein Modell, eine Farbe und die gewünschten Anpassungen. Unser Team unterstützt Sie bei der Umsetzung bis zur Serienfertigung.</p></header>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">{customizationCapabilities.map(capability=><span key={capability} className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold text-violet-800 shadow-sm"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-violet-500" />{capability}</span>)}</div>

        <div className="mt-10 grid gap-7 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative min-h-[520px] overflow-hidden rounded-3xl border border-violet-100 bg-white p-5 shadow-xl shadow-violet-900/5 sm:p-7">
            <div className="flex items-center justify-between gap-4"><p className="text-xs font-black uppercase tracking-[0.18em] text-violet-700">Produktvorschau</p><span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">{group.name}</span></div>
            <div ref={previewRef} className="relative mt-3 h-[390px] touch-none"><img src={`/preview-assets/customization-clean/${activeColor.file}`} alt={`${activeColor.name} ${group.name} product and custom packaging preview`} width="620" height="550" loading="lazy" decoding="async" className="h-full w-full object-contain" style={{clipPath:'inset(0 2% 0 0)'}} />{selectedServices.includes("Logodruck")&&<button type="button" title="Drag to reposition logo" aria-label="Logo placement preview. Drag to reposition." onPointerDown={event=>{event.currentTarget.setPointerCapture(event.pointerId);setDraggingLogo(true);moveLogo(event.clientX,event.clientY)}} onPointerMove={event=>{if(draggingLogo)moveLogo(event.clientX,event.clientY)}} onPointerUp={()=>setDraggingLogo(false)} onPointerCancel={()=>setDraggingLogo(false)} className={`absolute z-10 cursor-move rounded-md border border-dashed border-violet-400 px-2 py-1 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${logoPreview?'bg-transparent':'bg-white/85 backdrop-blur-sm'}`} style={{left:`${logoPosition.x}%`,top:`${logoPosition.y}%`,transform:`translate(-50%, -50%) rotate(${logoRotation}deg) scale(${logoScale})`}}>{logoPreview?<img src={logoPreview} alt="Uploaded custom logo with transparent background" className="max-h-12 max-w-28 object-contain" />:<span className="text-xs font-black tracking-[0.12em] text-violet-800">JAMOOZ</span>}</button>}</div>
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2"><span className="rounded-full border border-violet-200 bg-white/95 px-3 py-2 text-xs font-semibold text-violet-800 shadow-sm">Individuelle Verpackung</span><span className="rounded-full border border-violet-200 bg-white/95 px-3 py-2 text-xs font-semibold text-violet-800 shadow-sm">Logoposition</span></div>
            <div className="absolute bottom-20 left-6 right-6 space-y-2"><div className="flex flex-wrap items-center gap-2"><label className="cursor-pointer rounded-full bg-violet-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-800 focus-within:ring-2 focus-within:ring-violet-500 focus-within:ring-offset-2">Logo hochladen<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={event=>handleLogoUpload(event.target.files?.[0])} className="sr-only" /></label>{logoPreview&&<button type="button" onClick={()=>{setLogoPreview(null);setLogoScale(1);setLogoRotation(0)}} className="rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold text-violet-800 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">Use JAMOOZ Logo</button>}<span className="text-xs text-zinc-500">Weiße Hintergründe werden automatisch entfernt. Ziehen Sie das Logo an die gewünschte Stelle.</span></div>{selectedServices.includes("Logodruck")&&<div className="flex flex-wrap items-center gap-4 rounded-xl border border-violet-100 bg-white/95 px-3 py-2 text-xs text-zinc-600 shadow-sm"><label className="flex items-center gap-2"><span className="font-semibold text-violet-800">Logogröße</span><input type="range" min="50" max="200" step="5" value={Math.round(logoScale*100)} onChange={event=>setLogoScale(Number(event.target.value)/100)} aria-label="Logo size" className="w-24 accent-violet-700" /><output>{Math.round(logoScale*100)}%</output></label><label className="flex items-center gap-2"><span className="font-semibold text-violet-800">Drehung</span><input type="range" min="-180" max="180" step="5" value={logoRotation} onChange={event=>setLogoRotation(Number(event.target.value))} aria-label="Logo rotation" className="w-24 accent-violet-700" /><output>{logoRotation}°</output></label></div>}</div>
          </div>

          <div className="rounded-3xl border border-violet-100 bg-white p-5 shadow-xl shadow-violet-900/5 sm:p-7">
            <fieldset><legend className="text-base font-bold text-[#3d2758]">1. Produkt wählen</legend><div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{customGroups.map((product,i)=><button key={product.id} type="button" onClick={()=>chooseGroup(i)} aria-pressed={customGroup===i} className={`group rounded-2xl border p-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${customGroup===i?'border-violet-500 bg-violet-50 shadow-md':'border-zinc-200 bg-white hover:border-violet-300 hover:bg-violet-50/50'}`}><img src={`/preview-assets/customization-clean/${product.colors[0].file.replace('.webp','-thumb.webp')}`} alt="" width="240" height="213" loading="lazy" decoding="async" className="h-20 w-full rounded-xl object-contain" style={{clipPath:'inset(0 2% 0 0)'}} /><span className="mt-2 block text-center text-xs font-semibold text-zinc-700 group-hover:text-violet-800">{product.name}</span></button>)}</div></fieldset>

            <fieldset className="mt-7"><legend className="text-base font-bold text-[#3d2758]">2. Farbe wählen</legend><div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{group.colors.map((color,i)=><button key={color.name} type="button" title={color.name} aria-label={`Auswählen: ${color.name} for ${group.name}`} aria-pressed={customVariant===i} onClick={()=>setCustomVariant(i)} className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${customVariant===i?'border-violet-500 bg-violet-50 text-violet-800':'border-zinc-200 text-zinc-600 hover:border-violet-300 hover:bg-violet-50/50'}`}><span aria-hidden className="h-5 w-5 shrink-0 rounded-full border border-zinc-300 shadow-sm" style={{backgroundColor:color.hex}} />{color.name}</button>)}</div></fieldset>

            <fieldset className="mt-7"><legend className="text-base font-bold text-[#3d2758]">3. Anpassungen wählen</legend><div className="mt-4 flex flex-wrap gap-2.5">{customizationServices.map(service=>{const selected=selectedServices.includes(service);return <button key={service} type="button" aria-pressed={selected} onClick={()=>toggleService(service)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${selected?'border-violet-600 bg-violet-700 text-white':'border-zinc-200 bg-white text-zinc-600 hover:border-violet-300 hover:bg-violet-50'}`}><span aria-hidden>{selected?'✓':'+'}</span>{service}</button>})}</div></fieldset>

            <div className="mt-7 rounded-2xl bg-violet-50 p-4 text-sm text-violet-950"><span className="font-bold">Veredelung:</span> {group.fabric?'Embroidery · Woven Label · Printed Label · Custom Packaging':"Siebdruck · Lasergravur · UV-Druck"}</div>
            <div className="mt-5 rounded-2xl border border-violet-100 bg-[#fcfaff] p-4"><p className="text-xs font-black uppercase tracking-[0.16em] text-violet-700">Ihre Auswahl</p><p className="mt-2 text-sm font-semibold leading-6 text-[#3d2758]">{group.name} · {activeColor.name}{selectionServiceNames.length?` · ${selectionServiceNames.join(' · ')}`:''}</p><button type="button" onClick={requestCustomQuote} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-violet-700 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2">Individuelles Angebot anfordern</button></div>
          </div>
        </div>
      </div>
    </section>

);
}
