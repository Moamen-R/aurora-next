'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { useCart } from '@/lib/cart-context'
import { CATALOG } from '@/lib/data/catalog'
import { useState } from 'react'

export default function Collection(){
  const { addItem, openCart } = useCart()
  const [adding, setAdding] = useState<string | null>(null)

  const handleAdd = (p: typeof CATALOG[0]) => {
    addItem({
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.image,
      origin: p.origin,
      grind: 'Whole Bean'
    })
    setAdding(p.id)
    setTimeout(()=>setAdding(null), 900)
    openCart()
  }

  return (
    <section id="coffee" className="py-[88px] bg-[#fffefc] border-y border-line">
      <div className="container-site">
        <motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={fadeUp} className="text-center max-w-[640px] mx-auto mb-14">
          <div className="kicker mb-[10px]">Origin Collection — Winter 2026</div>
          <h2 className="display text-[clamp(34px,4.5vw,56px)]">Three coffees. Zero compromise.</h2>
          <p className="text-muted mt-4">Launch with our editor’s trio. Rotate monthly, or lock in your favorite.</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once:true, amount:0.2 }}
          className="grid lg:grid-cols-3 gap-7 max-lg:max-w-[520px] max-lg:mx-auto"
        >
          {CATALOG.map(p=>(
            <motion.article
              key={p.name}
              variants={fadeUp}
              whileHover={{ y:-5 }}
              className="bg-white rounded-[24px] overflow-hidden border border-line shadow-soft hover:shadow-lift transition-shadow flex flex-col group"
            >
              <div className="relative bg-[#f4e9dc] overflow-hidden">
                <Image src={p.image} alt={p.alt} width={900} height={675} className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                <span className="absolute top-[14px] left-[14px] bg-white/92 backdrop-blur px-[10px] py-[6px] rounded-full text-[11px] uppercase tracking-wider border border-black/5">{p.badge}</span>
              </div>
              <div className="p-[22px] flex-1">
                <div className="text-[11.5px] uppercase tracking-[.1em] text-copper-dark font-semibold">{p.origin}</div>
                <div className="font-display text-[22px] mt-[6px] mb-2">{p.name}</div>
                <p className="text-muted text-[14px] mb-[14px]">{p.notes}</p>
                <div className="flex gap-4 text-[12.8px] text-[#7a665b] border-t border-dashed border-line pt-[14px]">
                  {p.meta.map((m,i)=><span key={i}>{m}</span>)}
                </div>
              </div>
              <div className="px-[22px] pb-[22px] flex justify-between items-center mt-auto">
                <div className="font-semibold text-[18px]">${p.price} <span className="text-[13px] text-muted font-medium">/ 250g</span></div>
                <button
                  onClick={()=>handleAdd(p)}
                  className={`btn !py-[10px] !px-[18px] text-[13.5px] transition-colors ${
                    adding===p.id ? 'bg-[#5a9a62] text-white border-[#5a9a62]' : 'btn-copper'
                  }`}
                >
                  {adding===p.id ? 'Added ✓' : 'Add'}
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <button onClick={openCart} className="btn btn-ghost">See full 11-origin menu →</button>
        </div>
      </div>
    </section>
  )
}
