'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { useCart } from '@/lib/cart-context'

const links = [
  { href: '#coffee', label: 'Coffee' },
  { href: '#process', label: 'Process' },
  { href: '#origin', label: 'Origin' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const { openCart, count } = useCart()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 10)
  })

  useEffect(()=> {
    if(open) document.body.style.overflow='hidden'; else document.body.style.overflow=''
  }, [open])

  return (
    <header className={`sticky top-0 z-50 border-b border-line transition-all ${
      scrolled ? 'bg-bg/85 backdrop-blur-[16px] shadow-[0_1px_24px_rgba(28,16,8,.06)]' 
               : 'bg-bg/82 backdrop-blur-[16px]'
    }`}>
      <nav className="container-site h-[72px] flex items-center justify-between" aria-label="Primary">
        <Link href="#" className="flex items-center gap-[11px]">
          <div className="w-[30px] h-[30px] rounded-[9px] bg-gradient-to-br from-[#221612] to-[#3a2418] grid place-items-center text-[#e9c5a2] font-display text-[15px]">A</div>
          <div className="leading-tight">
            <div className="text-[15.5px] font-semibold tracking-[0.14em] uppercase">AURORA</div>
            <div className="text-[10.8px] tracking-[0.16em] uppercase text-muted2">Roasters</div>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-7 text-[14.5px] text-[#3a2c24]">
          {links.map(l=>(
            <Link key={l.href} href={l.href} className="opacity-90 hover:opacity-100 transition-opacity">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={openCart}
            className="hidden md:flex items-center gap-2 text-[13.8px] text-muted hover:text-ink transition-colors"
            aria-label="Open cart"
          >
            <span>Cart</span>
            <span className="min-w-[20px] h-[20px] px-[6px] rounded-full bg-[#f0e3d3] text-[#5a3a1f] text-[11px] font-[600] grid place-items-center">
              {count}
            </span>
          </button>
          <button
            onClick={openCart}
            className="btn btn-primary text-[14px] !py-[11px] !px-[22px] rounded-full shadow-soft"
            style={{ background: '#18100c' }}
          >
            Start shopping
          </button>
          <button
            onClick={()=>setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="lg:hidden w-10 h-10 grid place-items-center rounded-xl border border-line"
          >
            <div className="w-[18px] flex flex-col gap-[4.5px]">
              <span className={`h-[1.8px] bg-ink block transition-transform ${open ? 'translate-y-[6.3px] rotate-45' : ''}`} />
              <span className={`h-[1.8px] bg-ink block transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`h-[1.8px] bg-ink block transition-transform ${open ? '-translate-y-[6.3px] -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden border-t border-line bg-bg/98 backdrop-blur-xl"
          >
            <div className="container-site py-[18px]">
              {links.map(l=>(
                <Link key={l.href} href={l.href} onClick={()=>setOpen(false)}
                  className="block py-[13px] border-b border-line last:border-0 text-[16px]"
                >
                  {l.label}
                </Link>
              ))}
              <button onClick={()=>{ setOpen(false); openCart() }} className="block w-full text-left py-[13px] text-[#a45f32] font-[550]">
                Cart ({count}) → Start shopping
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
