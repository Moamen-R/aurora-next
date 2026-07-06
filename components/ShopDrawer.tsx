'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useCart, CATALOG } from '@/lib/cart-context'
import { useState } from 'react'

const grinds = ['Whole Bean','Espresso','V60','AeroPress','French Press']

export default function ShopDrawer(){
  const { isOpen, closeCart, items, addItem, updateQty, removeItem, subtotal, shipping, total, count, clear } = useCart()
  const [grind, setGrind] = useState('Whole Bean')
  const [addedFlash, setAddedFlash] = useState<string | null>(null)

  const handleAdd = (p: typeof CATALOG[0]) => {
    addItem({
      id: `${p.id}-${grind.toLowerCase().replace(/\s+/g,'-')}`,
      name: p.name,
      price: p.price,
      image: p.image,
      grind,
      origin: p.origin
    }, 1)
    setAddedFlash(p.id)
    setTimeout(()=>setAddedFlash(null), 900)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#1a120c]/45 backdrop-blur-[2px] z-[100]"
          />
          {/* drawer */}
          <motion.aside
            initial={{ x: '104%' }}
            animate={{ x: 0 }}
            exit={{ x: '104%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed right-0 top-0 h-[100dvh] w-full sm:w-[460px] bg-[#fffdf9] z-[101] shadow-[ -20px_0_60px_rgba(20,12,6,.18)] flex flex-col border-l border-line"
            aria-label="Shopping cart"
            role="dialog"
            aria-modal="true"
          >
            {/* header */}
            <div className="px-6 pt-5 pb-4 border-b border-line flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[.14em] text-copper-dark font-semibold">AURORA • Cart</div>
                <div className="font-display text-[26px] leading-tight">
                  {count === 0 ? 'Start shopping' : `Your ritual (${count})`}
                </div>
              </div>
              <button onClick={closeCart} className="w-9 h-9 rounded-full border border-line grid place-items-center hover:bg-black/[.04] transition" aria-label="Close cart">✕</button>
            </div>

            {/* free ship progress */}
            <div className="px-6 pt-4 pb-3 bg-[#fff9f0] border-b border-line">
              {subtotal >= 35 ? (
                <div className="text-[13.5px] text-[#5a7a46] font-[500]">✓ Free carbon-neutral shipping unlocked</div>
              ) : (
                <>
                  <div className="text-[13px] text-[#7a5a34]">Add <strong>${(35-subtotal).toFixed(2)}</strong> for free shipping</div>
                  <div className="h-[6px] bg-[#f0dfc8] rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-copper"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (subtotal/35)*100)}%` }}
                      transition={{ duration:.45 }}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="flex-1 overflow-y-auto">
              {/* cart items */}
              {items.length > 0 && (
                <div className="px-5 py-4 space-y-4 border-b border-line bg-white">
                  {items.map(it=>(
                    <div key={it.id} className="flex gap-3">
                      <div className="w-[68px] h-[68px] rounded-[14px] overflow-hidden bg-[#f4e9d8] border border-line flex-shrink-0">
                        <Image src={it.image} alt={it.name} width={136} height={136} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <div className="font-[550] text-[15px] leading-tight">{it.name}</div>
                            <div className="text-[12px] text-muted">{it.origin} • {it.grind}</div>
                          </div>
                          <button onClick={()=>removeItem(it.id)} className="text-[11.5px] text-muted2 hover:text-ink">Remove</button>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center border border-line rounded-full overflow-hidden bg-white text-[13px]">
                            <button onClick={()=>updateQty(it.id, it.qty-1)} className="px-[11px] py-[5px] hover:bg-black/[.04]">–</button>
                            <span className="px-2 min-w-[28px] text-center font-[500]">{it.qty}</span>
                            <button onClick={()=>updateQty(it.id, it.qty+1)} className="px-[11px] py-[5px] hover:bg-black/[.04]">+</button>
                          </div>
                          <div className="font-[600] text-[14.5px]">${(it.price * it.qty).toFixed(0)}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* shop grid */}
              <div className="px-5 py-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-[600] text-[15.5px]">{items.length ? 'Add more coffee' : 'Roasted this morning'}</div>
                  <div className="text-[11px] uppercase tracking-wider text-muted2">3 origins</div>
                </div>

                {/* grind selector */}
                <div className="flex flex-wrap gap-[7px] mb-4">
                  {grinds.map(g=>(
                    <button
                      key={g}
                      onClick={()=>setGrind(g)}
                      className={`text-[12px] px-[11px] py-[6px] rounded-full border transition ${
                        grind===g ? 'bg-espresso text-[#fff7ef] border-espresso' : 'border-line bg-white hover:bg-black/[.03]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  {CATALOG.map(p=>(
                    <div key={p.id} className="flex gap-3 items-center bg-white border border-line rounded-[16px] p-[10px] hover:shadow-soft transition-shadow">
                      <div className="w-[72px] h-[72px] rounded-[12px] overflow-hidden bg-[#f6ead8] flex-shrink-0">
                        <Image src={p.image} alt={p.name} width={144} height={144} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] text-copper-dark uppercase tracking-wider font-[600]">{p.origin}</div>
                        <div className="font-[600]">{p.name}</div>
                        <div className="text-[12px] text-muted truncate">{p.notes}</div>
                      </div>
                      <div className="text-right pr-1">
                        <div className="font-[600]">${p.price}</div>
                        <motion.button
                          whileTap={{ scale: .94 }}
                          onClick={()=>handleAdd(p)}
                          className={`mt-1 text-[12.5px] px-3 py-[6px] rounded-full border transition ${
                            addedFlash===p.id
                              ? 'bg-[#5a9a62] text-white border-[#5a9a62]'
                              : 'border-line hover:border-espresso hover:bg-espresso hover:text-[#fff7ef]'
                          }`}
                        >
                          {addedFlash===p.id ? 'Added ✓' : 'Add'}
                        </motion.button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-[12.5px] text-muted bg-[#fff7ec] border border-[#f1dfc4] rounded-[14px] p-3 leading-relaxed">
                  First bag 50% off • Roast-to-order • Ships in 24h • Pause anytime
                  <br/>SCA 87+ • Q-graded • Carbon neutral
                </div>
              </div>
            </div>

            {/* footer – totals / checkout */}
            <div className="border-t border-line bg-white px-5 py-4 shadow-[0_-8px_24px_rgba(0,0,0,.04)]">
              <div className="space-y-[7px] text-[14px] mb-3">
                <div className="flex justify-between text-muted"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-muted"><span>Shipping</span><span>{shipping===0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between text-[17px] font-[600] pt-1"><span>Total</span><span>${total.toFixed(2)}</span></div>
              </div>
              <button
                disabled={items.length===0}
                onClick={()=>{
                  alert(`AURORA checkout demo\n\n${count} items • $${total.toFixed(2)}\n\nIn production: Stripe Checkout → /api/checkout\nThank you, coffee lover ☕`)
                }}
                className="w-full btn btn-primary !py-[14px] disabled:opacity-45 disabled:cursor-not-allowed"
              >
                {items.length ? `Checkout — $${total.toFixed(2)}` : 'Add coffee to checkout'}
              </button>
              <div className="flex justify-between mt-3 text-[12px] text-muted2">
                <button onClick={closeCart} className="hover:text-ink">Continue browsing</button>
                {items.length>0 && <button onClick={clear} className="hover:text-ink">Clear cart</button>}
              </div>
              <div className="text-[11.5px] text-center text-muted2 mt-3">Secure • 5-day happiness guarantee • Pause anytime</div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
