'use client'

import WatermarkedCertificate from './WatermarkedCertificate'
import InquiryForm from '@/components/InquiryForm'
import Image from 'next/image'
import {useRef,useState} from 'react'
import {directory,markets,matrix,tests,tour} from './register'

const metrics=[
 ['ISO 13485:2016','Medical Device Quality System','M2 12h20M12 2a10 10 0 1 0 .01 0M12 2c-6 5-6 15 0 20 6-5 6-15 0-20'],
 ['SGS Verified','On-Site Audited Manufacturer','M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM8 12l3 3 5-6'],
 ['20+ Years','R&D & Mass Production','M3 5h18v16H3ZM3 10h18M8 2v6m8-6v6M7 15h3m4 0h3'],
 ['100% Pre-Shipment','Functional & Aging Tests','M5 2h10l4 4v16H5ZM8 13l3 3 5-6']
]
const audits=[
 ['iso-13485-preview.webp','ISO 13485:2016 Certification','Xiamen Rvcheir Electronic Technology Co., Ltd. · 381260112R0S. Scope covers production and sales of the listed massagers for export.','View Verified Certificate'],
 ['sgs.webp','SGS On-Site Factory Assessment · 495040263_P+T','Xiamen Ruiqer Electronic Technology Co., Ltd. · Production Trading Assessment · 24 July 2026.','View Factory Assessment']
]
type Preview={src:string,title:string,document:boolean}

export default function Credentials({files}:{files:string[]}){
 const [filter,setFilter]=useState('All')
 const [preview,setPreview]=useState<Preview>()
 const inquiry=useRef<HTMLDialogElement>(null)
 const modal=useRef<HTMLDialogElement>(null)
 function open(src:string,title:string,isDoc=true){
   setPreview({src,title,document:isDoc})
   if(modal.current) modal.current.scrollTop=0
   modal.current?.showModal()
 }
 function photo(src:string,title:string,isDoc=true){
   if(!files.includes(src)) return <div className="q-missing">{isDoc?<strong>Preview unavailable</strong>:
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
     <path d={src.endsWith('battery.webp')?'M2 6h18v12H2ZM22 10v4M12 8l-4 5h5l-3 4':src.endsWith('ipx7.webp')?'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13ZM9 15l2 2 4-5':'M4 9a8 8 0 0 1 15-1l2 2m0-6v6h-6M20 15a8 8 0 0 1-15 1l-2-2m0 6v-6h6'}/>
    </svg>}</div>
   return <button className={isDoc?'q-paper':'q-photo'} aria-label={'Enlarge '+title} onClick={()=>open(src,title,isDoc)}>
    {isDoc?<WatermarkedCertificate src={src} title={title}/>:<Image src={src} alt={title} fill loading="lazy" sizes="(max-width:640px) 91vw, (max-width:1100px) 45vw, (max-width:1600px) 30vw, 480px"/>}
   </button>
 }
 return <div className="quality">
  <div className="q-hero">
   <span>QUALITY ASSURANCE &amp; GLOBAL COMPLIANCE</span>
   <h1>ISO 13485 Certified Manufacturing &amp; Global Market Compliance</h1>
   <p>Backed by ISO 13485 quality management systems, SGS verified factory audits, and full-cycle reliability testing engineered to meet international regulatory standards for smooth market entry.</p>
  </div>
  <div className="q-wrap">
   <div className="q-four q-stats">{metrics.map(([title,detail,path])=><div className="q-card" key={title}>
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d={path}/></svg>
    <div><h3>{title}</h3><small>{detail}</small></div></div>)}</div>
   <h2>Corporate Quality Systems &amp; Factory Audits</h2>
   <div className="q-audits">{audits.map(([name,title,copy,label])=>{
    const src='/certificates/'+name
    return <article key={name} className="q-card">{photo(src,title)}
     <div><h3>{title}</h3><p>{copy}</p>
     {files.includes(src)&&<button className="q-action" onClick={()=>open(src,title)}>{label}</button>}
     {name==='sgs.webp'&&files.includes('/certificates/sgs-trade.webp')&&<button className="q-link" onClick={()=>open('/certificates/sgs-trade.webp','SGS Trade Assessment · JAMOOZ · 493389441_T')}>JAMOOZ trade assessment · 493389441_T →</button>}</div>
    </article>
   })}</div>
   <section id="certificate-wall">
    <h2>Market Access &amp; Product Certification Directory</h2>
    <div className="q-tabs" role="group" aria-label="Filter by market">{markets.map(m=><button key={m} aria-pressed={filter===m} onClick={()=>setFilter(m)}>{m}</button>)}</div>
    <div className="q-four">{directory.filter(d=>files.includes(d.imagePath)&&(filter==='All'||filter===d.marketCategory)).map(d=>
     <article className="q-card q-doc" key={d.id}>
      <div>{photo(d.imagePath,d.title)}</div><h3>{d.title}</h3><small>{d.standards}</small>
      <button className="q-action" onClick={()=>open(d.imagePath,d.title)}>View Single Page →</button>
     </article>)}{filter!==markets[0]&&!directory.some(d=>d.marketCategory===filter&&files.includes(d.imagePath))&&<p>No public preview for this market yet.</p>}</div>
   </section>
   <h2>Product Line Compliance Matrix</h2>
   <div className="q-table" tabIndex={0}><table>
    <thead><tr>{['Product Category','Representative Models','Primary Standards','Battery & Material Safety','OEM Compliance Support'].map(t=><th key={t}>{t}</th>)}</tr></thead>
    <tbody>{matrix.map(row=><tr key={row[0]}>{row.map(v=><td key={v}>{v}</td>)}</tr>)}</tbody>
   </table></div>
   <small>Use this matrix to plan verification. Applicable standards and available records depend on the exact model, configuration and destination.</small>
   <h2>In-House Testing Lab &amp; Quality Control</h2>
   <div className="q-four q-tests">{tests.map(([name,title])=><div key={name} className="q-card">{photo('/certificates/'+name,title,false)}<h3>{title}</h3></div>)}</div>
   <section aria-labelledby="factory-tour">
    <h2 id="factory-tour">Inside Our Factory &amp; Showroom</h2>
    <div className="q-four q-tour">{tour.map(([name,title])=><figure key={name}>{photo('/certificates/'+name+'.webp',title,false)}<figcaption>{title}</figcaption></figure>)}</div>
   </section>
  </div>
  <dialog className="q-view" aria-label={preview?.title} ref={modal} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
   <button className="q-close" aria-label="Close preview" onClick={()=>modal.current?.close()}>×</button>
   {preview?.document?<section>
     <WatermarkedCertificate src={preview.src} title={preview.title} large/>
     <footer>
       <strong>{preview.title}</strong>
       <small>{preview.src.includes('-fcc-')?'Unsigned supplier declaration · Signature fields are blank in the original.':'Verified Original Document · Full unredacted test reports available upon B2B inquiry.'}</small>
       <button className="q-link" onClick={()=>inquiry.current?.showModal()}>Request Full Report</button>
     </footer>
   </section>:preview&&<Image src={preview.src} alt={preview.title} width={1600} height={2200} unoptimized/>}
  </dialog>
  <dialog className="q-inquiry" aria-label="Request Full Report" ref={inquiry}>
   <button className="q-close" aria-label="Close inquiry" onClick={()=>inquiry.current?.close()}>×</button>
   <h2>Request Full Report</h2>
   {preview?.document&&<InquiryForm key={preview.src} id="certificate-inquiry" sourcePage="/certifications" initialProduct={'Full report — '+preview.title} includeTargetMarket submitLabel="Send Inquiry →"/>}
  </dialog>
 </div>
}
