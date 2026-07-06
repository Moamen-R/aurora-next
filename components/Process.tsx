'use client'
import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/motion'
import { useCart } from '@/lib/cart-context'
import { PROCESS_STEPS } from '@/lib/data/process-steps'

export default function Process(){
  const { openCart } = useCart()
  return (
    <section className="py-[104px] max-lg:py-[76px]">
      <div className="container-site grid lg:grid-cols-2 gap-[60px] items-center">
        <motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={fadeUp}>
          <div className="kicker mb-2">Farm to cup</div>
          <h2 className="display text-[clamp(34px,4.5vw,56px)] mb-4">From cherry to your cup in 7 days.</h2>
          <p className="text-muted text-[17px] max-w-[500px]">
            Most “fresh” coffee is 45–120 days old when you open it. Ours averages 4.2 days post-roast at delivery.
          </p>

          <div className="relative pl-[30px] mt-7">
            <div className="absolute left-[9px] top-1 bottom-1 w-[2px] bg-gradient-to-b from-copper to-copper/20" />
            {PROCESS_STEPS.map(s=>(
              <div key={s.t} className="relative py-[14px]">
                <div className="absolute -left-[25px] top-[20px] w-3 h-3 rounded-full bg-white border-[2.5px] border-copper" />
                <h4 className="text-[16.5px] font-semibold mb-1">{s.t}</h4>
                <p className="text-muted text-[14.5px]">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <button onClick={openCart} className="btn btn-primary">Start shopping — peak fresh</button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity:0, y:26 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.7 }}
        >
          <div className="card p-6 shadow-lift rounded-[26px]">
            <div className="flex justify-between items-center mb-[18px]">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted2">Live roast queue</div>
                <div className="font-semibold text-[18px]">Batch #4817 — Ethiopia</div>
              </div>
              <span className="bg-copper-soft text-[#8b4b20] text-[11.5px] px-[10px] py-1 rounded-full font-semibold">Roasting now</span>
            </div>
            <div className="bg-[#faf4eb] rounded-[16px] p-[18px] font-mono text-[13px] leading-7 text-[#4a372b]">
              Roast start ……… 07:14 PST<br/>
              First crack ……. 09:42 @ 196°C<br/>
              Development … 1:48 / 17.2%<br/>
              Drop temp ……. 205.3°C<br/>
              Cool time …….. 1:14<br/>
              <span className="text-[#6e9a5a]">✓ Cup score 92.4 locked</span>
            </div>
            <div className="grid grid-cols-2 gap-3.5 mt-[18px] text-[13.5px] text-muted">
              <div>• 147 orders in this batch<br/>• 2.4× farmgate price</div>
              <div>• 0g landfill packaging<br/>• Ships today, 3PM</div>
            </div>
          </div>
          <p className="text-[13px] text-muted text-center mt-4">Members see their exact roast batch, farm lot, and brew dial-in.</p>
        </motion.div>
      </div>
    </section>
  )
}
