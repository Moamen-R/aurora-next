'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { useCart } from '@/lib/cart-context'

const plans = [
  {
    name:'Taster',
    sub:'1 bag / month — try slowly',
    m:20, a:16,
    features:['1 × 250g, your pick','Free US shipping $35+','Brew guides + dial-in','Pause / skip anytime'],
    cta:'Start Taster',
    featured:false
  },
  {
    name:'Ritual',
    sub:'2 bags / month — the sweet spot',
    m:36, a:30,
    features:['2 × 250g, rotate origins','Always free shipping','Early access limited lots','Member app + roast alerts','First bag 50% off'],
    cta:'Start Ritual — 50% off',
    featured:true,
    badge:'Most loved'
  },
  {
    name:'Connoisseur',
    sub:'4 bags / month — never run out',
    m:68, a:56,
    features:['4 × 250g, full exploration','Free express shipping','Nano-lot first access','1:1 brew consult','Gift a bag quarterly'],
    cta:'Start Connoisseur',
    featured:false
  },
]

export default function Pricing(){
  const [annual, setAnnual] = useState(false)
  const { openCart } = useCart()

  return (
    <section id="pricing" className="py-[104px] bg-gradient-to-b from-[#fffdf9] to-[#fbf7f2] border-y border-line">
      <div className="container-site">
        <motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={fadeUp} className="text-center max-w-[640px] mx-auto">
          <div className="kicker mb-[10px]">Simple, coffee-first pricing</div>
          <h2 className="display text-[clamp(34px,4.5vw,56px)]">Pick your ritual.</h2>
          <p className="text-muted mt-4">Cancel anytime. Skip anytime. First bag 50% off.</p>
        </motion.div>

        <div className="flex justify-center items-center gap-[14px] my-9 text-[14px] text-muted">
          <span className={!annual ? 'text-ink font-[500]' : ''}>Monthly</span>
          <button
            onClick={()=>setAnnual(!annual)}
            role="switch"
            aria-checked={annual}
            className={`relative w-[52px] h-[30px] rounded-full transition-colors ${annual ? 'bg-copper' : 'bg-[#ddd0c4]'}`}
          >
            <span className={`absolute top-[3px] left-[3px] w-6 h-6 bg-white rounded-full shadow transition-transform ${annual ? 'translate-x-[22px]' : ''}`} />
          </button>
          <span className={annual ? 'text-ink font-[500]' : ''}>Annual <span className="ml-1.5 bg-copper-soft text-[#8b4b20] text-[11.5px] px-[8px] py-[3px] rounded-full font-semibold">save 18%</span></span>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once:true, amount:0.2 }}
          className="grid lg:grid-cols-3 gap-[26px] max-lg:max-w-[520px] max-lg:mx-auto items-stretch"
        >
          {plans.map((p,i)=>(
            <motion.div
              key={p.name}
              variants={fadeUp}
              whileHover={{ y: p.featured ? -2 : -4 }}
              className={`bg-white rounded-[24px] p-[30px] flex flex-col relative border ${
                p.featured ? 'border-[1.8px] border-copper shadow-[0_20px_50px_rgba(165,95,43,.10)] scale-[1.015]' : 'border-line shadow-soft'
              }`}
            >
              {p.featured && (
                <div className="absolute -top-3 right-[22px] bg-copper text-white text-[11px] uppercase tracking-wider px-3 py-[6px] rounded-full font-semibold">
                  {p.badge}
                </div>
              )}
              <h3 className="font-display text-[22px] mb-[6px]">{p.name}</h3>
              <div className="text-muted text-[14px] mb-[18px]">{p.sub}</div>
              <div className="font-display text-[38px] leading-none">
                <motion.span key={annual? 'a'+i : 'm'+i}
                  initial={{ opacity:0, y:6 }}
                  animate={{ opacity:1, y:0 }}
                  transition={{ duration:.28 }}
                >
                  ${annual ? p.a : p.m}
                </motion.span>
                <span className="text-[14px] text-muted font-sans"> /mo</span>
              </div>

              <ul className="my-[18px] mb-6 flex flex-col gap-[10px] text-[14.5px] text-[#3b2d24]">
                {p.features.map(f=>(
                  <li key={f} className="flex gap-[10px]"><span className="text-[#5b9a62] font-bold">✓</span>{f}</li>
                ))}
              </ul>

              <button onClick={openCart} className={`btn w-full mt-auto ${p.featured ? 'btn-primary' : 'btn-ghost'}`}>{p.cta}</button>
              {p.featured && <div className="text-[11.5px] uppercase tracking-wider text-muted text-center mt-4">2,014 members • 4.9★</div>}
            </motion.div>
          ))}
        </motion.div>

        <p className="text-[13.5px] text-muted text-center mt-7">All plans: roast-to-order • grind-matched • carbon-neutral • cancel in 2 taps. First order ships in 24h.</p>
      </div>
    </section>
  )
}
