'use client'

import { rvcheirCompany } from '@/lib/company'
import WatermarkedCertificate from './WatermarkedCertificate'
import InquiryForm from '@/components/InquiryForm'
import Image from 'next/image'
import {useEffect,useRef,useState} from 'react'
import {directory,markets,matrix,tests,tour} from './register'

const shortTitles:Record<string,string>={
 '802-ce':'CE EMC','802-fcc':'FCC DoC','801-rohs':'RoHS','803-pse':'PSE',
 '807-ce':'CE EMC','801-fcc':'FCC DoC','803-emc':'EMC Report','001-reach':'REACH SVHC'
}
const mobileLabels=['Models','U.S. FDA Scope','Primary Standards','Battery & Safety','OEM Support']
function listingScope(value:string){
 return value ? <><a href="#fda-registration">FDA Class I (ISA)</a><br/>{value}</> : 'No listing shown'
}
const metrics=[
 ['ISO 13485:2016','Medical Device Quality System','M2 12h20M12 2a10 10 0 1 0 .01 0M12 2c-6 5-6 15 0 20 6-5 6-15 0-20'],
 ['SGS Verified','On-Site Audited Manufacturer','M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM8 12l3 3 5-6'],
 ['20+ Years','R&D & Mass Production','M3 5h18v16H3ZM3 10h18M8 2v6m8-6v6M7 15h3m4 0h3'],
 ['100% Pre-Shipment','Functional & Aging Tests','M5 2h10l4 4v16H5ZM8 13l3 3 5-6']
]
const audits=[
 ['iso-13485-preview.webp','ISO 13485:2016 Certification',rvcheirCompany.displayName + ' · 381260112R0S. Scope covers production and sales of the listed massagers for export.','View Verified Certificate'],
 ['sgs.webp','SGS On-Site Factory Assessment · 495040263_P+T',rvcheirCompany.displayName + ' · Production Trading Assessment · 24 July 2026. The original SGS report uses the spelling “Ruiqer”.','View Factory Assessment']
]
type Preview={src:string,title:string,document:boolean}

export default function Credentials({files}:{files:string[]}){
 const [copyState,setCopyState]=useState('Copy')
 const timer=useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
 useEffect(()=>()=>clearTimeout(timer.current),[])
 async function copyNumber(){
   try {
     await navigator.clipboard.writeText(rvcheirCompany.registration)
     setCopyState('Copied')
   } catch {
     setCopyState('Select number to copy')
   }
   clearTimeout(timer.current)
   timer.current=setTimeout(()=>setCopyState('Copy'),2200)
 }
 const [filter,setFilter]=useState('All')
 const [preview,setPreview]=useState<Preview>()
 const inquiry=useRef<HTMLDialogElement>(null)
 const modal=useRef<HTMLDialogElement>(null)
 function open(src:string,title:string,isDoc=true){
   setPreview({src,title,document:isDoc})
   if(modal.current) modal.current.scrollTop=0
   modal.current?.showModal()
 }
 function photo(src:string,title:string,isDoc=true,early=false){
   if(!files.includes(src)) return <div className="q-missing">{isDoc?<strong>Preview unavailable</strong>:
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
     <path d={src.endsWith('battery.webp')?'M2 6h18v12H2ZM22 10v4M12 8l-4 5h5l-3 4':src.endsWith('ipx7.webp')?'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13ZM9 15l2 2 4-5':'M4 9a8 8 0 0 1 15-1l2 2m0-6v6h-6M20 15a8 8 0 0 1-15 1l-2-2m0 6v-6h6'}/>
    </svg>}</div>
   return <button className={isDoc?'q-paper':'q-photo'} aria-label={'Enlarge '+title} onClick={()=>open(src,title,isDoc)}>
    {isDoc?<WatermarkedCertificate src={src} title={title}/>:<Image src={src} alt={title} fill loading={early?'eager':'lazy'} unoptimized={early} fetchPriority={early?'low':'auto'} sizes={early?undefined:'(max-width:640px) 91vw, (max-width:1100px) 45vw, (max-width:1600px) 30vw, 480px'}/>}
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
   <h2 id="corporate-audits">Corporate Quality Systems &amp; Factory Audits</h2>
   <div className="q-audits">{audits.map(([name,title,copy,label])=>{
    const src='/certificates/'+name
    return <article key={name} className="q-card">{photo(src,title)}
     <div><h3><span className="q-wide">{title}</span><span className="q-narrow">{name==='sgs.webp'?'SGS Factory Assessment':'ISO 13485:2016'}</span></h3>
     <p className="q-wide">{copy}</p>
     <p className="q-narrow">{name==='sgs.webp'?'Rvcheir · Production & trade audit · 495040263_P+T':'Rvcheir · Quality management system · 381260112R0S'}</p>
     {files.includes(src)&&<button className="q-action" onClick={()=>open(src,title)}><span className="q-wide">{label}</span><span className="q-narrow">{name==='sgs.webp'?'View audit':'View certificate'} →</span></button>}
     {name==='sgs.webp'&&files.includes('/certificates/sgs-trade.webp')&&<button className="q-link" onClick={()=>open('/certificates/sgs-trade.webp','SGS Trade Assessment · JAMOOZ · 493389441_T')}><span className="q-wide">JAMOOZ trade assessment · 493389441_T →</span><span className="q-narrow">JAMOOZ trade report →</span></button>}</div>
    </article>
   })}</div>
   <section id="fda-registration" aria-labelledby="fda-title">
    <h2 id="fda-title">U.S. FDA Establishment Registration &amp; Device Listing</h2>
    <div className="q-card q-fda">
     <div className="q-fda-record">
      <p>JAMOOZ manufacturing entity</p>
      <h3>{rvcheirCompany.displayName} is the registered manufacturing entity of JAMOOZ.</h3>
      <dl>
       <div><dt>Establishment registration number</dt><dd className="q-reg"><span>{rvcheirCompany.registration}</span>
        <button type="button" onClick={copyNumber} aria-live="polite" title="Copy registration number">
         <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/></svg>
         {copyState}
        </button></dd></div>
       <div><dt>Device class</dt><dd>Class I</dd></div>
       <div><dt>Product code</dt><dd>{rvcheirCompany.productCode}</dd></div>
      </dl>
      <p className="q-rule"><a href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpcd/classification.cfm?id=ISA" target="_blank" rel="noopener noreferrer">21 CFR 890.5660</a> · 510(k) exempt for qualifying ISA devices, subject to exemption limits.</p>
     </div>
     <div className="q-fda-check">
      <a className="q-action" href={rvcheirCompany.database} target="_blank" rel="noopener noreferrer">Search the FDA database <span aria-hidden="true">↗</span></a>
      <p>Enter {rvcheirCompany.registration} in the “Registration or FEI Number” field to check the manufacturer and listed devices.</p>
     </div>
     <p className="q-fda-note">FDA establishment registration and device listing do not constitute FDA approval, clearance, authorization or endorsement.</p>
    </div>
   </section>
   <section id="certificate-wall">
    <h2>Market Access &amp; Product Certification Directory</h2>
     <p className="q-scope">Open a document to check its model and scope. Each report applies only to the products it identifies.</p>
   <div className="q-tabs" role="group" aria-label="Filter by market">{markets.map(m=><button key={m} aria-pressed={filter===m} onClick={e=>{setFilter(m);const bar=e.currentTarget.parentElement;if(bar && bar.scrollWidth>bar.clientWidth)bar.scrollLeft+=e.currentTarget.getBoundingClientRect().left-bar.getBoundingClientRect().left-12}}>{m}</button>)}</div>
    <div className="q-four">{directory.filter(d=>files.includes(d.imagePath)&&(filter==='All'||filter===d.marketCategory)).map(d=>
     <article className="q-card q-doc flex flex-col h-full" key={d.id}>
      <div>{photo(d.imagePath,d.title)}</div><h3><span className="q-wide">{d.title.split(' · ')[0]}</span><span className="q-narrow">{shortTitles[d.id] ?? d.title.split(' · ')[0]}</span>{d.title.includes(' · ') && <> · <span className="whitespace-nowrap">{d.title.split(' · ')[1]}</span></>}</h3><small>{d.standards}</small>
      <button className="q-action" onClick={()=>open(d.imagePath,d.title)}><span className="q-wide">View Single Page →</span><span className="q-narrow">View document →</span></button>
     </article>)}{filter!==markets[0]&&!directory.some(d=>d.marketCategory===filter&&files.includes(d.imagePath))&&<p>No public preview for this market yet.</p>}</div>
   </section>
   <h2 id="product-matrix">Product Line Compliance Matrix</h2>
   <div className="q-table" tabIndex={0}><table>
    <thead><tr>{['Product Category','Representative Models','U.S. device listing scope','Primary Standards','Battery & Material Safety','OEM Compliance Support'].map(t=><th key={t}>{t}</th>)}</tr></thead>
    <tbody>{matrix.map(row=><tr key={row[0]}>{row.map((v,i)=><td key={i}>{i===1 ? v.split(', ').map(model=><span className="block whitespace-nowrap" key={model}>{model}</span>) : i===2 ? listingScope(v) : v}</td>)}</tr>)}</tbody>
   </table></div>
   <div className="q-mobile-matrix">
    {matrix.map(([category,...values])=><article key={category} className="q-card">
     <h3>{category}</h3>
     <dl>{values.map((v,i)=><div key={mobileLabels[i]}>
      <dt>{mobileLabels[i]}</dt>
      <dd>{i===0 ? v.split(', ').map(model=><span key={model}>{model}</span>) : i===1 ? listingScope(v) : v}</dd>
     </div>)}</dl>
    </article>)}
   </div>
   <small>Representative models are examples of each product category. FDA listing scope must be verified separately for each model. Applicable standards and available records depend on the exact model, configuration and destination.</small>
   <h2>In-House Testing Lab &amp; Quality Control</h2>
   <div className="q-four q-tests">{tests.map(([name,title])=><div key={name} className="q-card">{photo('/certificates/'+name,title,false)}<h3>{title}</h3></div>)}</div>
   <section aria-labelledby="factory-tour">
    <h2 id="factory-tour">Inside Our Factory &amp; Showroom</h2>
    <div className="q-four q-tour">{tour.map(([name,title])=><figure key={name}>{photo('/certificates/'+name+'.webp',title,false,true)}<figcaption>{title}</figcaption></figure>)}</div>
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
