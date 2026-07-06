'use client'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/motion'

const features = [
  { icon:'⟡', title:'Roast-to-order', body:'We don’t stock shelves. Your coffee is roasted the morning it ships, hitting your grinder 2–5 days post-roast — the sweet spot.' },
  { icon:'◈', title:'Direct trade verified', body:'We pay 2.4× Fairtrade to 17 partner farms. Full traceability lot numbers on every bag.' },
  { icon:'✶', title:'Q-graded 87+', body:'Only top 3% of harvests. Every lot cupped blind by two Q-graders. No exceptions.' },
  { icon:'⟐', title:'Grind matched', body:'Whole bean, V60, AeroPress, espresso — dialed to your brewer. Nitrogen-flushed valves.' },
  { icon:'⟡', title:'Adaptive profile', body:'Your palate evolves. Our subscription learns. Skip, swap origins, change cadence in 4 taps.' },
  { icon:'◍', title:'Carbon neutral', body:'Roastery powered by renewables. Compostable packaging. Offsets built-in, not upsold.' },
]

export default function Features(){
  return (
    <section id="process" className="py-[104px] max-lg:py-[76px]">
      <div className="container-site">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once:true, amount:0.3 }}
          variants={fadeUp}
          className="text-center max-w-[640px] mx-auto"
        >
          <div className="kicker mb-[10px]">Why AURORA</div>
          <h2 className="display text-[clamp(34px,4.5vw,56px)] leading-[1.04]">Roasted like software.<br/>Sourced like wine.</h2>
          <p className="text-muted text-[17px] mt-4">Small-lot, direct-trade, and profile-roasted in 5kg batches. Precision you can taste.</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once:true, amount:0.15 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mt-11"
        >
          {features.map(f=>(
            <motion.div key={f.title} variants={fadeUp}
              whileHover={{ y:-3 }}
              className="card p-[28px] transition-shadow hover:shadow-lift"
            >
              <div className="w-10 h-10 rounded-xl bg-copper-soft grid place-items-center text-[#9a5a2b] mb-4">{f.icon}</div>
              <h4 className="text-[17.5px] font-semibold mb-2">{f.title}</h4>
              <p className="text-muted text-[14.7px] leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
