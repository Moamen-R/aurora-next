'use client'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'

const reviews = [
  { stars:'★★★★★', q:'“I’ve run a café for 11 years. The Yirgacheffe is ridiculous — jasmine that actually tastes like jasmine. My home V60 has never been better.”', n:'Mara Jensen', r:'Café owner • Portland', i:'MJ' },
  { stars:'★★★★★', q:'“Switched from Blue Bottle. AURORA is roast-dated, not ‘best by’ fantasy. 4 days old in my mailbox. The Forge shots are stupid good.”', n:'Daniel Lu', r:'Product lead • SF', i:'DL' },
  { stars:'★★★★★', q:'“I pause, skip, swap origins in the app in seconds. Coffee arrives like clockwork. It’s the one subscription I brag about.”', n:'Sofia Karim', r:'Member 18 months • Austin', i:'SK' },
]

export default function Testimonials(){
  return (
    <section id="reviews" className="py-[72px] bg-white">
      <div className="container-site">
        <motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={fadeUp} className="text-center max-w-[640px] mx-auto">
          <div className="kicker mb-[10px]">Loved by coffee people</div>
          <h2 className="display text-[clamp(34px,4.5vw,56px)]">What changes after<br/>your first AURORA cup</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{once:true, amount:0.2}}
          className="grid lg:grid-cols-3 gap-6 mt-10"
        >
          {reviews.map(r=>(
            <motion.div key={r.n} variants={fadeUp} className="card p-[26px]">
              <div className="text-[#d69642] mb-3 text-[15px]">{r.stars}</div>
              <p className="text-[15.8px] leading-[1.65] text-[#3b2e27]">{r.q}</p>
              <div className="flex items-center gap-3 mt-[18px]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e6cfb8] to-[#d6b499] grid place-items-center text-[13px] font-semibold text-[#5a3a24]">{r.i}</div>
                <div>
                  <div className="font-semibold text-[14px]">{r.n}</div>
                  <div className="text-[12.8px] text-muted">{r.r}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <div className="text-center text-[13.5px] text-muted mt-7">2,417 verified reviews • 4.9 average • 94% renew after first month</div>
      </div>
    </section>
  )
}
