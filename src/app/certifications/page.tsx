import JsonLd from '@/components/JsonLd'
import {companyFacts,rvcheirCompany as factory} from '@/lib/company'
import { readdirSync } from 'node:fs'
import Credentials from './Credentials'
import './quality.css'

export const metadata = {
 title:'Certificates & Test Reports | JAMOOZ',
 description:'Review manufacturing quality systems and single-page compliance previews by product model and market.',
 alternates:{canonical:'/certifications'}, robots:{index:false,follow:true}
}

export default function Page(){
 const files=readdirSync('public/certificates').map(name=>'/certificates/'+name)
 const registration = {
  '@context':'https://schema.org',
  '@type':'WebPageElement',
  '@id':companyFacts.website+'/certifications#fda-registration',
  name:'U.S. FDA Establishment Registration & Device Listing',
  description:factory.displayName+' is the registered manufacturing entity of JAMOOZ. FDA product code '+factory.productCode+' applies to listed Class I electric therapeutic massagers.',
  about:[
   {'@type':'Organization',name:factory.displayName,legalName:factory.displayName,
    identifier:{'@type':'PropertyValue',propertyID:'FDA Establishment Registration Number',value:factory.registration}},
   {'@type':'DefinedTerm',name:'Massager, therapeutic, electric',termCode:factory.productCode,
    inDefinedTermSet:'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpcd/classification.cfm?id=ISA'}
  ],
  citation:factory.database
 }
 return <><JsonLd data={registration}/><Credentials files={files}/></>
}
