'use client'

import Image from 'next/image'
import { useId } from 'react'
import { thumbnails } from './thumbnails'

export default function WatermarkedCertificate({src,title,large=false}:{
  src:string
  title:string
  large?:boolean
}) {
  const imageSrc = large ? src : (thumbnails[src] ?? src)
  const id = useId().replace(/[^a-zA-Z0-9_-]/g,'')
  return <span className="q-protected" onContextMenu={e=>e.preventDefault()} onDragStart={e=>e.preventDefault()}>
    <Image src={imageSrc} alt={title} width={1273} height={1800} draggable={false}
      unoptimized loading="eager"
      onError={({currentTarget})=>{
        if (currentTarget.getAttribute('src') !== src) currentTarget.src=src
      }} />
    <svg aria-hidden="true" viewBox="0 0 560 660" preserveAspectRatio="none">
      <defs>
        <pattern id={id} width="280" height="220" patternUnits="userSpaceOnUse">
          <text x="140" y="110" textAnchor="middle" transform="rotate(-28 140 110)"
            fill="#475569" opacity="0.10" fontFamily="Arial, sans-serif" fontWeight="600"
            fontSize="13" letterSpacing="0.08em">JAMOOZ VERIFIED · jmz.global</text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={'url(#'+id+')'}/>
    </svg>
  </span>
}
