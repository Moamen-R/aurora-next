'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useCart } from '@/lib/cart-context'

// register plugin safely (will only run client-side)
if (typeof window !== 'undefined') {
  // SplitText is a Club GSAP plugin – fallback gracefully if not available
  try { gsap.registerPlugin(SplitText as any) } catch {}
}

export default function Hero() {
  const { openCart } = useCart()
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const copyRef = useRef<HTMLParagraphElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // headline reveal – try SplitText, fallback to simple
      if (h1Ref.current) {
        try {
          // @ts-ignore – SplitText may be Club only
          const split = new (SplitText as any)(h1Ref.current, { type: "words,lines", linesClass: "line-clip" })
          gsap.from(split.words, {
            yPercent: 115,
            opacity: 0,
            rotateX: 15,
            duration: 0.95,
            stagger: 0.035,
            ease: "power3.out",
            delay: 0.12
          })
        } catch {
          gsap.from(h1Ref.current, { y: 34, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.1 })
        }
      }

      gsap.from(copyRef.current, { y: 18, opacity: 0, duration: 0.7, delay: 0.45, ease: "power2.out" })
      gsap.from(".hero-cta", { y: 16, opacity: 0, duration: 0.55, stagger: 0.08, delay: 0.62, ease: "power2.out" })

      // ambient float for glass cards
      gsap.to(".gfloat-a", { y: -7, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" })
      gsap.to(".gfloat-b", { y: 8, duration: 3.3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.6 })
    })
    return () => ctx.revert()
  }, [])

  // parallax tilt
  useEffect(() => {
    const el = visualRef.current
    if (!el || window.innerWidth < 900) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      gsap.to(el.querySelector('.hero-tilt'), {
        rotationY: px * 5,
        rotationX: py * -5,
        x: px * -10,
        y: py * -8,
        duration: 0.8,
        ease: "power2.out",
        transformPerspective: 900,
        transformOrigin: "center"
      })
    }
    const reset = () => gsap.to(el.querySelector('.hero-tilt'), { rotationY:0, rotationX:0, x:0, y:0, duration: .7, ease:"power3.out" })
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', reset)
    return ()=>{ el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', reset) }
  }, [])

  return (
    <section className="relative overflow-hidden pt-[72px] pb-14">
      {/* ambient blobs */}
      <div className="pointer-events-none absolute -top-20 -right-28 w-[420px] h-[420px] rounded-full blur-[64px] opacity-[0.22]"
           style={{background:'radial-gradient(circle,#f5d7b7, transparent 70%)'}} />
      <div className="pointer-events-none absolute -bottom-10 -left-14 w-[340px] h-[340px] rounded-full blur-[64px] opacity-[0.25]"
           style={{background:'radial-gradient(circle,#ecd2be, transparent 70%)'}} />

      <div className="container-site grid lg:grid-cols-[1.06fr_.94fr] gap-14 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity:0, y:10, scale:.995 }}
            animate={{ opacity:1, y:0, scale:1 }}
            transition={{ duration:.45 }}
            className="eyebrow-pill mb-[22px]"
          >
            <span className="w-[6px] h-[6px] rounded-full bg-[#5aa36a] shadow-[0_0_0_3px_rgba(90,163,106,.14)]" />
            Roasted within 48 hrs • Free shipping over $35
          </motion.div>

          <h1 ref={h1Ref} className="display text-[clamp(44px,7vw,84px)] mb-[18px]">
            Coffee worth<br/>slowing down for.
          </h1>

          <p ref={copyRef} className="text-[19px] text-muted max-w-[520px] leading-relaxed mb-[30px]">
            Direct-trade, single-origin beans roasted to order and delivered at peak freshness.
            Built for coffee lovers who can actually taste the difference.
          </p>

          <div className="flex flex-wrap gap-3 items-center mb-[18px]">
            <button onClick={openCart} className="btn btn-primary hero-cta">Start shopping →</button>
            <button onClick={openCart} className="btn btn-ghost hero-cta">Build your box</button>
          </div>

          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2 text-[13.8px] text-muted hero-cta">
            <span className="text-[#d18a3a] tracking-wide">★★★★★</span>
            <span><strong className="text-ink">4.9/5</strong> — 2,417 coffee lovers</span>
            <span className="opacity-60">•</span>
            <span>SCA 87+ • Q-graded</span>
          </div>

          <div className="flex flex-wrap gap-[10px] mt-4 hero-cta">
            {['Roast-to-order','Carbon-neutral ship','Pause anytime'].map(t=>(
              <span key={t} className="text-[12.5px] px-3 py-[6px] rounded-full bg-white border border-line"> {t} </span>
            ))}
          </div>
        </div>

        {/* Visual */}
        <motion.div
          ref={visualRef}
          initial={{ opacity:0, y:24, rotate:-1 }}
          animate={{ opacity:1, y:0, rotate:-1.2 }}
          transition={{ duration: .9, delay: .18, ease: [0.22,1,0.36,1] }}
          className="relative"
        >
          <div className="hero-tilt rounded-[28px] overflow-hidden bg-gradient-to-b from-[#f9f1e6] to-[#f7ece0] shadow-lift relative">
            <Image
              src="/images/hero-coffee.jpg"
              alt="AURORA Roasters Ethiopia Yirgacheffe"
              width={1100}
              height={825}
              priority
              className="w-full h-auto object-cover"
            />
            {/* glass floats */}
            <div className="glass gfloat-a absolute top-[18px] -left-[18px] max-[1050px]:left-3 rounded-[16px] px-[16px] py-[14px] shadow-soft text-[13px]">
              <div className="text-[10.5px] uppercase tracking-wider text-muted2 mb-[3px]">Roasted</div>
              <div className="font-semibold">12 hours ago</div>
            </div>
            <div className="glass gfloat-b absolute bottom-[22px] -right-[12px] max-[1050px]:right-3 rounded-[16px] px-[16px] py-[14px] shadow-soft text-[13px]">
              <div className="text-[10.5px] uppercase tracking-wider text-muted2 mb-[3px]">SCA Score</div>
              <div className="font-semibold">92.4 • Yirgacheffe</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
