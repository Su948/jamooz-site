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
 return <Credentials files={files}/>
}
