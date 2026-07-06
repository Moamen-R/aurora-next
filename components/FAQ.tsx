'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  { q:'How fresh is it really?', a:'Average 4.2 days post-roast at your door. We roast Mon–Thu, ship same-day. Compare that to 6–16 weeks for grocery “specialty.” You’ll taste it.' },
  { q:'Can I pause or skip easily?', a:'Yes. One tap in the member portal or app. Skip a month, change grind, swap origins — no emails, no calls, no guilt.' },
  { q:'What grind options?', a:'Whole bean, espresso, Moka, AeroPress, V60 / pour-over, French press, cold brew. Calibrated weekly on EK43 + Mazzer.' },
  { q:'Is it really that good, or just marketing?', a:'Try the 50% off first bag. If your morning cup isn’t noticeably better in 5 days, we refund, no return needed. 2.3% take us up on it.' },
  { q:'Do you ship internationally?', a:'US & Canada today. UK / EU early access waitlist is open — 4,300 coffee lovers ahead of you. Join at checkout.' },
]

export default function FAQ(){
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-[104px] max-lg:py-[76px]">
      <div className="container-site max-w-[780px] mx-auto">
        <div className="text-center mb-10">
          <div className="kicker mb-[10px]">FAQ</div>
          <h2 className="display text-[clamp(34px,4.5vw,56px)]">Straight answers.</h2>
        </div>

        <div>
          {faqs.map((f, i)=>(
            <div key={f.q} className="border-b border-line">
              <button
                onClick={()=>setOpen(open===i ? -1 : i)}
                className="w-full flex justify-between items-center py-[22px] text-left text-[17.5px] font-[550]"
                aria-expanded={open===i}
              >
                {f.q}
                <motion.span
                  animate={{ rotate: open===i ? 45 : 0 }}
                  transition={{ duration: .22 }}
                  className="text-[20px] text-muted"
                >＋</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open===i && (
                  <motion.div
                    initial={{ height:0, opacity:0 }}
                    animate={{ height:'auto', opacity:1 }}
                    exit={{ height:0, opacity:0 }}
                    transition={{ duration:.32, ease:[0.22,1,0.36,1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-[22px] pr-8 text-muted leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
