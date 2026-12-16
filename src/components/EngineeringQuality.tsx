import Image from 'next/image';

const checks = [
  ['chamber', 'Thermal & Environmental Testing', 'Constant temperature & humidity chamber testing and NTC thermal verification on applicable heated models.'],
  ['assembly', 'In-Line Assembly & Functional Inspection', 'Motor operation, vibration stability, and structural assembly checks during production.'],
  ['aging', 'Pre-Shipment Aging & Reliability Testing', 'Pre-shipment aging runs, battery cycle verification, and functional inspection.'],
];

export default function EngineeringQuality() {
  return <section aria-labelledby="engineering-title" className="bg-white py-12 sm:py-16">
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
      <h2 id="engineering-title" className="text-center text-3xl font-semibold tracking-tight text-[#302050] sm:text-4xl">Engineering &amp; Quality Control</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {checks.map(([photo,title,copy])=><article key={photo} className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm">
          <div className="relative aspect-[16/10]"><Image src={'/certificates/'+photo+'.webp'} alt={title} fill sizes="(min-width:1240px) 380px, (min-width:768px) 32vw, 92vw" className="object-cover"/></div>
          <div className="p-5 sm:p-6">
            <h3 className="text-lg font-semibold leading-tight text-[#302050] lg:text-xl">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-600">{copy}</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}
