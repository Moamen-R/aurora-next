# Aurora Roasters GSAP & Codebase Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enhance the landing page's scroll animations using GSAP and Lenis, remove animejs, decouple static data, and ensure solid responsiveness.

**Architecture:** 
1. Centralize all static content arrays into a `lib/data` directory with strict TypeScript interfaces in `types/index.ts`.
2. Wrap the application layout in a client-side Lenis smooth scrolling provider linked to the GSAP ticker.
3. Rewrite the AromaLab component to use native GSAP scroll timelines instead of animejs.
4. Update scroll triggers in FarmJourney and OriginStory to disable pinning on screens < 1024px using `gsap.matchMedia`.

**Tech Stack:** Next.js (App Router), GSAP (ScrollTrigger), Lenis (`lenis`), Tailwind CSS.

## Global Constraints
- Breakpoints: Use `(min-width: 1024px)` for desktop pinning.
- GSAP Version: 3.12.5.
- Package Manager: npm.

---

### Task 1: Type Definitions and Data Separation

**Files:**
- Create: `types/index.ts`
- Create: `lib/data/catalog.ts`
- Create: `lib/data/farm-journey.ts`
- Create: `lib/data/origin-story.ts`
- Create: `lib/data/aroma-lab.ts`
- Modify: `lib/cart-context.tsx:74-109`
- Modify: `components/Collection.tsx:8-42`
- Modify: `components/Process.tsx:6-11`

**Interfaces:**
- Consumes: None (starting task)
- Produces: Data constants `CATALOG`, `JOURNEY_STOPS`, `ORIGIN_CHAPTERS`, `AROMA_NOTES`, and TypeScript types `ProductItem`, `JourneyStop`, `StoryChapter`, `FlavorNote`

- [ ] **Step 1: Create type definitions**
Create file `types/index.ts`:
```typescript
export interface ProductItem {
  id: string;
  name: string;
  origin: string;
  price: number;
  image: string;
  notes: string;
  roast: string;
  sca: string;
  badge: string;
}

export interface JourneyStop {
  step: string;
  kicker: string;
  title: string;
  copy: string;
  stat: string;
  meta: string;
  img: string;
  tint: string;
  cta?: boolean;
}

export interface StoryChapter {
  num: string;
  place: string;
  alt: string;
  title: string;
  copy: string;
  stat: string;
  chip: string;
}

export interface FlavorNote {
  label: string;
  deg: number;
  dist: number;
  color: string;
  sub: string;
}
```

- [ ] **Step 2: Extract Catalog data**
Create file `lib/data/catalog.ts`:
```typescript
import { ProductItem } from '@/types';

export const CATALOG: ProductItem[] = [
  {
    id: 'ethiopia-yirg',
    name: 'Aurora Dawn',
    origin: 'Ethiopia • Yirgacheffe',
    price: 22,
    image: '/images/hero-coffee.jpg',
    notes: 'Jasmine • Bergamot • Blueberry',
    roast: 'Light-Medium',
    sca: '92.4',
    badge: 'Staff pick'
  },
  {
    id: 'colombia-huila',
    name: 'Finca El Mirador',
    origin: 'Colombia • Huila',
    price: 20,
    image: '/images/coffee-aurora-colombia.jpg',
    notes: 'Stone Fruit • Caramel • Milk Chocolate',
    roast: 'Medium',
    sca: '88.7',
    badge: 'Balanced'
  },
  {
    id: 'forge-espresso',
    name: 'Forge Espresso',
    origin: 'Blend • Colombia + Ethiopia',
    price: 21,
    image: '/images/coffee-aurora-espresso.jpg',
    notes: 'Dark Chocolate • Black Cherry • Molasses',
    roast: 'Espresso',
    sca: '89.1',
    badge: 'Espresso'
  }
];
```

- [ ] **Step 3: Extract Farm Journey stops**
Create file `lib/data/farm-journey.ts`:
```typescript
import { JourneyStop } from '@/types';

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    step: "01",
    kicker: "Yirgacheffe • 2,050m",
    title: "Hand-picked at dawn",
    copy: "Heirloom cherries, selectively hand-picked at 5:30am when sugars peak. Only deep-red, 22° Brix+ cherries make the cut — 3 passes per tree.",
    stat: "1,240 smallholders",
    meta: "Gedeo Zone • Washed",
    img: "/images/journey-harvest.jpg",
    tint: "from-amber-900/15 to-transparent",
  },
  {
    step: "02",
    kicker: "Adado Station",
    title: "48-hour washed",
    copy: "Cherries floated, pulped within 6 hours, fermented 36h at 18°C, then canal-washed in mountain spring water. Raised African beds, 12-day slow dry.",
    stat: "10.6% moisture",
    meta: "Washed • Q-88+",
    img: "/images/journey-wash.jpg",
    tint: "from-sky-900/10 to-transparent",
  },
  {
    step: "03",
    kicker: "Oakland, CA • Roastery",
    title: "Loring precision roast",
    copy: "5kg batches. 11 test curves per lot. First crack logged to 0.1°C. Nitrogen-flush sealed <90s post-drop. Roast date laser-etched, not best-by fantasy.",
    stat: "SCA 92.4 locked",
    meta: "Loring S35 • Q-Graded",
    img: "/images/journey-roast.jpg",
    tint: "from-neutral-900/25 to-transparent",
  },
  {
    step: "04",
    kicker: "Peak bloom window",
    title: "Roast → Door in 4.2 days",
    copy: "Shipped same-day, carbon-neutral. You open at Day 3–5 post-roast — CO₂ rested, aromatics wide open. This is where supermarket coffee dies.",
    stat: "2–5 day sweet spot",
    meta: "Compostable • Nitrogen valve",
    img: "/images/farm-mist.jpg",
    tint: "from-emerald-900/10 to-transparent",
  },
  {
    step: "05",
    kicker: "Your brew bar",
    title: "Designed for lovers",
    copy: "V60 bloom at 92°C, 1:16. Or pull a 1:2.1 espresso in 29s. Tasting card + water recipe included. First bag 50% off — taste the chain.",
    stat: "Q-Grader dial-in",
    meta: "Filter • Espresso • Omni",
    img: "/images/aroma-lab.jpg",
    tint: "from-amber-900/10 to-transparent",
    cta: true,
  }
];
```

- [ ] **Step 4: Extract Origin Story chapters**
Create file `lib/data/origin-story.ts`:
```typescript
import { StoryChapter } from '@/types';

export const ORIGIN_CHAPTERS: StoryChapter[] = [
  {
    num: '01',
    place: 'Gedeo Zone, Ethiopia',
    alt: '2,050 m',
    title: 'High-altitude heirloom',
    copy: 'Yirgacheffe heirloom varietals, shade-grown under enset and acacia at 1,950–2,100m. 48-hour cherry-to-washed turnaround at the Adado cooperative — co-founded 1978, 1,240 smallholders.',
    stat: 'SCA Lot Score 92.4',
    chip: 'Heirloom • Washed'
  },
  {
    num: '02',
    place: 'Huila, Colombia',
    alt: '1,850 m',
    title: 'Volcanic terroir',
    copy: 'Finca El Mirador, 4th-generation. Pink bourbon + caturra at 1,750–1,900m on volcanic loam. 22-day patio dry, moisture locked at 10.6%. Direct contract — 2.7× C-market.',
    stat: 'Cup 88.7 • 14 day rest',
    chip: 'Pink Bourbon • Washed'
  },
  {
    num: '03',
    place: 'Oakland, CA',
    alt: 'Roastery',
    title: '5kg profile roast',
    copy: 'Loring S15 Falcon, never over 18kg/hr. Each lot: 11 test curves, blind cupped, then locked. Drop logged to 0.1°C. Nitrogen flush <0.8% O₂ within 90 seconds.',
    stat: '9:42 First crack',
    chip: 'Loring • Q-graded'
  },
  {
    num: '04',
    place: 'Your kitchen',
    alt: 'Day 3–5',
    title: 'Peak bloom window',
    copy: 'CO₂ degas complete, aromatics fully open. We ship at Day 0–1 so it lands in your grinder at Day 3–5 — not Day 45. That’s the AURORA difference you taste.',
    stat: '4.2 days avg. delivery age',
    chip: 'Roast-dated • Always'
  },
  {
    num: '05',
    place: 'The cup',
    alt: '92°C • 1:16',
    title: 'Designed for lovers',
    copy: 'Jasmine lift, bergamot clarity, blueberry finish. Or chocolate-caramel body, depending on your origin. Brew card, water recipe, and exact dial-in in every box.',
    stat: 'Q-Grader dial-in included',
    chip: 'Filter • Espresso'
  }
];
```

- [ ] **Step 5: Extract Aroma Lab flavor notes**
Create file `lib/data/aroma-lab.ts`:
```typescript
import { FlavorNote } from '@/types';

export const AROMA_NOTES: FlavorNote[] = [
  { label: 'Jasmine', deg: -90, dist: 148, color: '#d9b58a', sub: 'floral' },
  { label: 'Bergamot', deg: -45, dist: 162, color: '#cfa66a', sub: 'citrus' },
  { label: 'Blueberry', deg: 0, dist: 155, color: '#a86b5a', sub: 'berry' },
  { label: 'Stone Fruit', deg: 38, dist: 170, color: '#c47a4a', sub: 'peach' },
  { label: 'Caramel', deg: 82, dist: 152, color: '#b46a36', sub: 'sweet' },
  { label: 'Milk Chocolate', deg: 128, dist: 160, color: '#8d5430', sub: 'cocoa' },
  { label: 'Black Cherry', deg: 175, dist: 150, color: '#7a3a2a', sub: 'dark fruit' },
  { label: 'Molasses', deg: 225, dist: 158, color: '#6d3f20', sub: 'rich' }
];
```

- [ ] **Step 6: Update CartContext to use centralized catalog data**
Read `lib/cart-context.tsx` and rewrite line 74 to 109 to consume `CATALOG` from `@/lib/data/catalog`.
Modify `lib/cart-context.tsx`:
```typescript
// Replace lines 74-109 with catalog data import
import { CATALOG } from '@/lib/data/catalog'
```

- [ ] **Step 7: Update Collection and Process components to use centralized data**
Clean up component hardcoded arrays.
Verify build with `npm run build`.

- [ ] **Step 8: Commit**
```bash
git add types/index.ts lib/data/ lib/cart-context.tsx components/Collection.tsx components/Process.tsx
git commit -m "refactor: extract data structures and catalogs to lib/data"
```

---

### Task 2: Lenis Smooth Scroll Integration

**Files:**
- Create: `components/SmoothScroll.tsx`
- Modify: `app/layout.tsx`
- Modify: `package.json`

**Interfaces:**
- Consumes: `npm install lenis`
- Produces: `<SmoothScroll>` layout wrapper providing frame-synced scrolling to GSAP ScrollTrigger.

- [ ] **Step 1: Install lenis package**
Run: `npm install lenis`

- [ ] **Step 2: Create SmoothScroll component**
Create file `components/SmoothScroll.tsx`:
```typescript
'use client';
import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return <>{children}</>;
}
```

- [ ] **Step 3: Update RootLayout to wrap children with SmoothScroll**
Modify `app/layout.tsx` to import and wrap the page tree inside `<SmoothScroll>`.
Verify build: `npm run build`.

- [ ] **Step 4: Commit**
```bash
git add package.json components/SmoothScroll.tsx app/layout.tsx
git commit -m "feat: integrate Lenis smooth scrolling linked with GSAP ticker"
```

---

### Task 3: Migrate AromaLab to Pure GSAP (Remove anime.js)

**Files:**
- Modify: `components/AromaLab.tsx`
- Modify: `package.json`

**Interfaces:**
- Consumes: `AROMA_NOTES` from `@/lib/data/aroma-lab`
- Produces: Optimized interactive AromaLab wheel animations using pure GSAP and ScrollTrigger. Purges `animejs` from `package.json`.

- [ ] **Step 1: Replace animejs imports and data array in AromaLab.tsx**
Modify `components/AromaLab.tsx`:
Remove the import of `animejs`. Import `AROMA_NOTES` from `@/lib/data/aroma-lab`.

- [ ] **Step 2: Implement GSAP timeline replacements for animejs steps**
In `components/AromaLab.tsx`'s `useEffect`, replace the anime timeline (`anime.timeline`) with:
```typescript
const tl = gsap.timeline({ paused: true });

// 1 - center cup bloom
tl.fromTo('.aroma-center', 
  { scale: 0.82, opacity: 0 }, 
  { scale: 1, opacity: 1, duration: 0.9, ease: "power4.out" }, 
  0
);

// 2 - rings draw
tl.fromTo('.aroma-ring',
  { strokeDashoffset: (i, el) => el.getTotalLength(), opacity: 0 },
  { strokeDashoffset: 0, opacity: 0.9, duration: 1.4, ease: "sine.inOut", stagger: 0.18 },
  0.12
);

// 3 - spokes grow
tl.fromTo('.aroma-spoke',
  { scaleX: 0, opacity: 0 },
  { scaleX: 1, opacity: 0.75, duration: 0.7, ease: "power3.out", stagger: { amount: 0.45, from: 'center' } },
  0.4
);

// 4 - nodes pop in radial
tl.fromTo('.aroma-node',
  { scale: 0, opacity: 0 },
  { scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.7)", stagger: { amount: 0.5, from: 'center' } },
  0.62
);

// 5 - labels
tl.fromTo('.aroma-label',
  { y: 12, opacity: 0 },
  { y: 0, opacity: 1, duration: 0.52, ease: "power3.out", stagger: 0.045 },
  0.95
);

// 6 - flavor arcs pulse
tl.fromTo('.flavor-arc',
  { strokeDashoffset: (i, el) => el.getTotalLength(), opacity: 0 },
  { strokeDashoffset: 0, opacity: 1, duration: 0.9, ease: "power2.inOut", stagger: 0.09 },
  0.8
);

// 7 - counter numbers tick
const counters = { a: 87, b: 0, c: 0 };
tl.to(counters, {
  a: 92.4 * 10, // scaled to bypass floats
  b: 32,
  c: 2400,
  duration: 1.5,
  ease: "power3.out",
  onUpdate: () => {
    const s1 = document.querySelector('.an-count-sca');
    const s2 = document.querySelector('.an-count-notes');
    const s3 = document.querySelector('.an-count-farms');
    if (s1) s1.textContent = (counters.a / 10).toFixed(1);
    if (s2) s2.textContent = String(Math.round(counters.b));
    if (s3) s3.textContent = String(Math.round(counters.c));
  }
}, 0.3);
```

- [ ] **Step 3: Replace ambient drift and hover microinteractions with GSAP**
Replace the drift animation with:
```typescript
gsap.to('.aroma-float', {
  y: -7,
  duration: 2.4,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
  stagger: 0.22
});
```
Replace the hover listeners on `.aroma-node` with simple GSAP tweens:
```typescript
const nodes = document.querySelectorAll<HTMLElement>('.aroma-node');
nodes.forEach(n => {
  const glow = n.querySelector('.node-glow');
  n.addEventListener('mouseenter', () => {
    gsap.to(n, { scale: 1.22, duration: 0.26, ease: "back.out(1.7)" });
    gsap.to(glow, { opacity: 0.65, scale: 1.45, duration: 0.42, ease: "power3.out" });
  });
  n.addEventListener('mouseleave', () => {
    gsap.to(n, { scale: 1, duration: 0.32, ease: "power3.out" });
    gsap.to(glow, { opacity: 0.25, scale: 1, duration: 0.3, ease: "power3.out" });
  });
});
```

- [ ] **Step 4: Connect ScrollTrigger to timeline progress directly**
```typescript
ScrollTrigger.create({
  trigger: sectionRef.current,
  start: 'top top',
  end: '+=220%',
  pin: stageRef.current,
  scrub: 1,
  anticipatePin: 1,
  onUpdate: (self) => {
    tl.progress(self.progress);
  }
});
```

- [ ] **Step 5: Uninstall animejs**
Run: `npm uninstall animejs`
Remove `@ts-ignore` anime tags and clean up.
Verify build: `npm run build`.

- [ ] **Step 6: Commit**
```bash
git add package.json components/AromaLab.tsx
git commit -m "feat: migrate AromaLab to pure GSAP timeline, removing anime.js dependency"
```

---

### Task 4: Responsive Farm Journey (Horizontal Scroll)

**Files:**
- Modify: `components/FarmJourney.tsx`

**Interfaces:**
- Consumes: `JOURNEY_STOPS` from `@/lib/data/farm-journey`
- Produces: ScrollTrigger behavior responsive to viewport width: pinning horizontal panels on desktop, stacking and vertical entries on mobile.

- [ ] **Step 1: Refactor FarmJourney.tsx to import data and setup MatchMedia**
Remove the hardcoded `stops` array. Import `JOURNEY_STOPS` from `@/lib/data/farm-journey`.
Inside `useEffect`, initialize:
```typescript
const mm = gsap.matchMedia();
```

- [ ] **Step 2: Add Desktop ScrollTrigger configuration**
Configure pinning scroll trigger inside matchMedia for desktop (`(min-width: 1024px)`):
```typescript
mm.add("(min-width: 1024px)", () => {
  const panels = gsap.utils.toArray<HTMLElement>(".fj-panel");
  if (!panels.length) return;

  const tl = gsap.to(panels, {
    xPercent: -100 * (panels.length - 1),
    ease: "none",
    scrollTrigger: {
      trigger: rootRef.current,
      pin: true,
      scrub: 1.15,
      snap: 1 / (panels.length - 1),
      end: () => "+=" + window.innerWidth * panels.length * 1.05,
    },
  });

  ScrollTrigger.create({
    trigger: rootRef.current,
    start: "top top",
    end: () => "+=" + window.innerWidth * panels.length * 1.05,
    scrub: true,
    onUpdate: (self) => {
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${self.progress})`;
      }
      const idx = Math.min(
        JOURNEY_STOPS.length - 1,
        Math.floor(self.progress * JOURNEY_STOPS.length + 0.0001),
      );
      const el = document.querySelector(".fj-counter-num");
      if (el) el.textContent = String(idx + 1).padStart(2, "0");
    },
  });

  panels.forEach((panel) => {
    const img = panel.querySelector(".fj-img");
    const copy = panel.querySelectorAll(".fj-reveal");
    if (img) {
      gsap.fromTo(img,
        { scale: 1.12, xPercent: -4 },
        {
          scale: 1,
          xPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: tl,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        }
      );
    }
    if (copy.length) {
      gsap.from(copy, {
        y: 34,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: panel,
          containerAnimation: tl,
          start: "left 70%",
          toggleActions: "play none none reverse",
        },
      });
    }
  });
});
```

- [ ] **Step 3: Add Mobile ScrollTrigger configuration**
Configure mobile layout support (`(max-width: 1023px)`) without horizontal pinning:
```typescript
mm.add("(max-width: 1023px)", () => {
  const panels = gsap.utils.toArray<HTMLElement>(".fj-panel");
  
  panels.forEach((panel, idx) => {
    const img = panel.querySelector(".fj-img");
    const copy = panel.querySelectorAll(".fj-reveal");
    
    if (img) {
      gsap.fromTo(img,
        { scale: 1.1 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );
    }

    if (copy.length) {
      gsap.from(copy, {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: panel,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      });
    }

    // Scroll-linked progress update for indicator
    ScrollTrigger.create({
      trigger: panel,
      start: "top center",
      end: "bottom center",
      onToggle: (self) => {
        if (self.isActive) {
          const el = document.querySelector(".fj-counter-num");
          if (el) el.textContent = String(idx + 1).padStart(2, "0");
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${(idx + 1) / panels.length})`;
          }
        }
      }
    });
  });
});
```

- [ ] **Step 4: Update Tailwind layout styling for mobile**
Refactor the panel/wrapper classes in `components/FarmJourney.tsx` to handle standard vertical block stacking when not pinned on mobile:
```tsx
// Track styles: flex-col on mobile, flex w-max on desktop
className="flex flex-col lg:flex-row lg:w-max will-change-transform"
style={{ height: "auto" }} // remove calc(100vh) restriction on mobile, keep auto
```
Verify build: `npm run build`.

- [ ] **Step 5: Commit**
```bash
git add components/FarmJourney.tsx
git commit -m "feat: add responsive matchMedia layout support to FarmJourney"
```

---

### Task 5: Responsive Origin Story (Storytelling Pin)

**Files:**
- Modify: `components/OriginStory.tsx`

**Interfaces:**
- Consumes: `ORIGIN_CHAPTERS` from `@/lib/data/origin-story`
- Produces: Responsive matchMedia layout support in OriginStory: pinned card crossfades on desktop, stacked card elements on mobile.

- [ ] **Step 1: Refactor OriginStory.tsx to import data and setup MatchMedia**
Remove the hardcoded `chapters` array. Import `ORIGIN_CHAPTERS` from `@/lib/data/origin-story`.
Inside `useEffect`, initialize:
```typescript
const mm = gsap.matchMedia();
```

- [ ] **Step 2: Add Desktop MatchMedia configuration**
Wrap the current pinning animation inside a `(min-width: 1024px)` media block. Keep all desktop code intact, referencing `ORIGIN_CHAPTERS`.

- [ ] **Step 3: Add Mobile MatchMedia configuration**
On mobile, disable the layout pinning and instead apply fade-up entrance triggers to the stacked card items:
```typescript
mm.add("(max-width: 1023px)", () => {
  const cards = gsap.utils.toArray<HTMLElement>('.origin-card-mobile');
  cards.forEach((card) => {
    gsap.fromTo(card,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        }
      }
    );
  });
});
```

- [ ] **Step 4: Refactor layout markup to render clean vertical cards on mobile**
Modify the HTML inside `components/OriginStory.tsx` to conditionally toggle classes:
- Desktop stack: keep the `.origin-card` absolutely positioned wrappers.
- Mobile stack: render card components stacked vertically inline with natural flow.
Verify build: `npm run build`.

- [ ] **Step 5: Commit**
```bash
git add components/OriginStory.tsx
git commit -m "feat: implement responsive card stacking in OriginStory using matchMedia"
```
