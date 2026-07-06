'use client'
import { motion } from 'framer-motion'
import { useCart } from '@/lib/cart-context'

export default function CTA(){
  const { openCart } = useCart()
  return (
    <section className="py-[52px] pb-[90px]">
      <div className="container-site">
        <motion.div
          initial={{ opacity:0, y:24 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.65 }}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-[168deg] from-[#1b1410] via-[#2a1d17] to-[#231915] text-[#f5e9db] text-center px-8 md:px-12 py-[72px] shadow-lift grain"
        >
          <h2 className="display text-[#fff8f0] text-[clamp(32px,4.5vw,52px)] leading-tight">
            Your best cup is<br/>3 minutes away.
          </h2>
          <p className="text-[#cfbca9] max-w-[560px] mx-auto mt-[14px] mb-[30px] text-[17.5px]">
            Join 2,400+ coffee lovers getting roast-to-order, Q-graded beans at peak freshness. First bag 50% off — ships tomorrow.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={openCart} className="btn bg-[#f5ece1] text-[#1b1410] hover:bg-white">Start shopping — $18 first bag</button>
            <button onClick={openCart} className="btn border-[rgba(255,240,220,.35)] text-[#f1e1cf] hover:bg-white/5">See all origins</button>
          </div>
          <div className="text-[13px] mt-7 text-[#b99f88]">No contract • Skip anytime • 5-day happiness guarantee</div>
        </motion.div>
      </div>
    </section>
  )
}
