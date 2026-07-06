'use client'
import { motion } from 'framer-motion'

const logos = ['WIRED','BON APPÉTIT','SPRUDGE','FINANCIAL TIMES','MONOCLE']

export default function SocialProof(){
  return (
    <div className="border-y border-line bg-[#fffdf9]">
      <div className="container-site py-[26px] flex flex-wrap justify-center items-center gap-x-11 gap-y-[14px] text-[13px] tracking-[.08em] uppercase text-[#99877a]">
        <span className="normal-case tracking-normal text-muted">Featured in</span>
        {logos.map(l=>(
          <strong key={l} className="text-[#4b3a30] font-semibold tracking-[.04em]">{l}</strong>
        ))}
      </div>
    </div>
  )
}
