# Design Specification: Aurora Roasters GSAP & Codebase Refinement
**Date:** 2026-07-06
**Status:** Draft

---

## 1. Purpose & Scope
This document outlines the design for enhancing the scroll animations (using GSAP and Lenis) and refining the codebase structure of the Aurora Roasters landing page. The goal is to clean up component code, centralize static content, ensure buttery smooth animations on all devices, and improve responsive layout handling.

---

## 2. Codebase Structure & Data Separation

### Current State
Static content arrays (like products, coffee origins, farm journey stops, aroma notes) are hardcoded directly inside React component files. This clutters the UI rendering logic.

### Target State
All static data arrays will be extracted into a modular `lib/data` directory:
- `lib/data/catalog.ts`: Shared product catalog items.
- `lib/data/farm-journey.ts`: Steps for the horizontal scroll section.
- `lib/data/origin-story.ts`: Chapters for the vertical storytelling pins.
- `lib/data/aroma-lab.ts`: Aromatics/flavor wheel notes.

A shared types file `types/index.ts` will define structures:
- `ProductItem`
- `JourneyStop`
- `StoryChapter`
- `FlavorNote`

---

## 3. Smooth Scroll Integration
We will introduce global smooth scrolling to align all visual elements under one rendering timeline.

- **Technology:** `lenis` (official modern library).
- **Implementation:**
  - Create `components/SmoothScroll.tsx` as a Client Component.
  - Setup a Lenis instance tracking window scroll event.
  - Bind Lenis animation frame ticks to GSAP's global ticker (`gsap.ticker.add`) and update ScrollTrigger on every frame (`ScrollTrigger.update`).
  - Integrate `<SmoothScroll>` as a layout wrapper in `app/layout.tsx`.

---

## 4. GSAP Core Migration (Removing anime.js)

### Current State
`AromaLab.tsx` uses `animejs` for staggering, ring drawing, and scaling effects, and then scrubs this anime.js timeline via GSAP's `ScrollTrigger`. This creates double-library overhead.

### Target State
We will replace `animejs` entirely with pure GSAP in `AromaLab.tsx`:
- Initialize a `gsap.timeline` controlled by `ScrollTrigger`.
- Re-create radial spoke and node growth animations using GSAP stagger configs.
- Re-create radial arc and circle line drawing using GSAP `strokeDasharray` / `strokeDashoffset` properties.
- Use native GSAP eases (e.g., `power2.out`, `back.out`, `expo.out`) to preserve elastic node pop behaviors.
- Remove the `animejs` dependency from `package.json`.

---

## 5. Responsive ScrollTrigger Adjustments

### Horizontal Scroll (Farm Journey)
- **Desktop:** Keep standard ScrollTrigger pinning that slides panels horizontally.
- **Mobile/Tablet (< 1024px):** Disable pinning. Display panels as standard vertical blocks, using lightweight entry animations as they scroll into view.

### Story Pinning (Origin Story)
- **Desktop:** Keep cards cross-fading on scroll pin.
- **Mobile/Tablet (< 1024px):** Disable pinning. Stack cards vertically for natural vertical scroll on mobile screens.

### Resize & Lifecycle Safeguards
- Track window resize carefully to run `ScrollTrigger.refresh()`.
- Ensure strict cleanup in `useEffect` returns (using `gsap.context()` or `gsap.matchMedia()`) to prevent ghost scroll triggers and memory leaks on route changes.

---

## 6. Testing & Verification Plan
- **Verification:** Run `npm run build` and ensure zero type or compilation errors.
- **Visual Testing:** Check mobile vs. desktop scroll layouts. Ensure smooth momentum scrolling via Lenis is functional.
- **Cleanup check:** Ensure `animejs` references are fully purged and no console errors occur on render.
