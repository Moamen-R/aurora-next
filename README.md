# AURORA Roasters — Next.js • GSAP ScrollTrigger • Framer Motion • Ecommerce

Premium, conversion-focused specialty coffee DTC — built for Coffee Lovers.

**Goal: gain customers → convert to subscription**

Stack
- Next.js 14 App Router + TypeScript
- Tailwind CSS
- Framer Motion 11 — scroll reveals, staggered entrances, layout animations, FAQ accordion, pricing toggle, cart drawer
- GSAP 3.12 + ScrollTrigger — hero, pinned Origin Story, horizontal Farm Journey
- next/font — Fraunces + Instrument Sans
- Full client-side ecommerce cart (React Context)

Ecommerce — “Start shopping” / “Start subscription”
- Black pill CTA in sticky nav (matches provided design) → opens premium slide-out Shop Drawer
- `lib/cart-context.tsx` — CartProvider, add/update/remove, qty, subtotal, free-ship $35
- `components/ShopDrawer.tsx`
  - Framer Motion spring drawer
  - 3-SKU quick-add, grind selector: Whole Bean • Espresso • V60 • AeroPress • French Press
  - Live cart, qty stepper, free-shipping progress
  - Checkout mock → Stripe-ready
  - First bag 50% off
- Every CTA site-wide opens the shop

Sections — 12
1. Navbar — glass sticky, cart count, Start shopping
2. Hero — GSAP headline + Framer Motion, glassmorphism
3. Social proof
4. Features (6)
5. Origin Collection — 3 products, Add-to-cart wired
6. Process — farm-to-cup timeline
7. OriginStory — GSAP ScrollTrigger vertical pin, 5 chapters, 340% scrub
8. **FarmJourney — Horizontal GSAP ScrollTrigger**
   - 5 full-bleed cinema panels, pinned horizontal scroll
   - 01 Harvest Yirgacheffe → 02 Wash Station → 03 Oakland Loring Roast → 04 Peak Bloom → 05 Your Cup
   - xPercent: -100*(n-1), scrub:1.15, snap per panel
   - Parallax image scale, text reveal, progress bar, live chapter counter
   - Photography: journey-harvest.jpg / journey-wash.jpg / journey-roast.jpg / farm-mist.jpg / aroma-lab.jpg
   - Final panel CTA → opens cart
9. Testimonials
10. Pricing — 3 tiers, monthly/annual Framer toggle, buttons open cart
11. FAQ — Framer accordion
12. CTA + Footer

Images `/public/images`:
- hero-coffee.jpg
- coffee-aurora-colombia.jpg
- coffee-aurora-espresso.jpg
- farm-mist.jpg
- journey-harvest.jpg
- journey-wash.jpg
- journey-roast.jpg
- aroma-lab.jpg

Run
```
cd aurora-next
npm install
npm run dev
# http://localhost:3000
```

Production-ready, SSR-safe, accessible, mobile-first.
