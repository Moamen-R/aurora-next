"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/lib/cart-context";
import { JOURNEY_STOPS } from "@/lib/data/farm-journey";

export default function FarmJourney() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { openCart } = useCart();

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".fj-panel");
      if (!panels.length) return;

      // horizontal scroll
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

      // progress bar
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: () => "+=" + window.innerWidth * panels.length * 1.05,
        scrub: true,
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${self.progress})`;
          }
          // update chapter counter
          const idx = Math.min(
            JOURNEY_STOPS.length - 1,
            Math.floor(self.progress * JOURNEY_STOPS.length + 0.0001),
          );
          const el = document.querySelector(".fj-counter-num");
          if (el) el.textContent = String(idx + 1).padStart(2, "0");
        },
      });

      // parallax inside each panel
      panels.forEach((panel) => {
        const img = panel.querySelector(".fj-img");
        const copy = panel.querySelectorAll(".fj-reveal");
        if (img) {
          gsap.fromTo(
            img,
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
            },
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

    mm.add("(max-width: 1023px)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".fj-panel");

      panels.forEach((panel, idx) => {
        const img = panel.querySelector(".fj-img");
        const copy = panel.querySelectorAll(".fj-reveal");

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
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
            },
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
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative bg-[#14100f] text-[#f5e9dc] overflow-hidden"
      aria-label="Farm journey — horizontal scroll"
    >
      {/* top progress */}
      <div className="sticky top-[72px] z-30 h-[3px] bg-white/[0.07] w-full">
        <div
          ref={progressRef}
          className="h-full w-full bg-gradient-to-r from-[#c27845] via-[#d99a5a] to-[#f0c48a] origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* pinned horizontal track */}
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row lg:w-max h-auto lg:h-screen will-change-transform"
        >
          {JOURNEY_STOPS.map((s, i) => (
            <article
              key={s.step}
              className="fj-panel relative w-screen h-[100vh] min-h-[680px] flex items-center shrink-0"
            >
              {/* background image */}
              <div className="absolute inset-0">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  className="fj-img object-cover object-center"
                  priority={i < 2}
                  sizes="100vw"
                />
                {/* dark veil + tint */}
                <div className="absolute inset-0 bg-[#120e0b]/58" />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${s.tint}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14100f]/75 via-[#14100f]/20 to-[#14100f]/30" />
              </div>

              {/* content */}
              <div className="container-site relative z-10 py-20">
                <div className="max-w-[640px]">
                  <div className="fj-reveal flex items-center gap-4 mb-4">
                    <div className="text-[12px] uppercase tracking-[.18em] text-[#e7b87a] font-semibold">
                      {s.kicker}
                    </div>
                    <div className="h-px w-12 bg-[#e7b87a]/45" />
                    <div className="text-[11.5px] text-[#d9c3aa]/85">
                      {s.meta}
                    </div>
                  </div>

                  <h2 className="fj-reveal font-display text-[clamp(38px,5.8vw,74px)] leading-[0.94] tracking-[-0.017em] text-[#fff8ef] mb-5">
                    <span className="text-[#e7b87a]/90 text-[18px] align-super mr-3 font-sans tracking-wider">
                      {s.step}
                    </span>
                    {s.title}
                  </h2>

                  <p className="fj-reveal text-[18px] md:text-[19px] leading-relaxed text-[#e9d8c3] max-w-[540px] mb-7">
                    {s.copy}
                  </p>

                  <div className="fj-reveal flex flex-wrap items-center gap-4">
                    <div className="bg-white/[0.065] backdrop-blur-md border border-white/[0.14] rounded-[14px] px-[16px] py-[12px]">
                      <div className="text-[11px] uppercase tracking-wider text-[#e6c89c]">
                        Trace
                      </div>
                      <div className="font-[600] text-[#fff5e7]">{s.stat}</div>
                    </div>
                    {s.cta ? (
                      <button
                        onClick={openCart}
                        className="px-[24px] py-[14px] rounded-full bg-[#f3e6d3] text-[#1b1410] font-[600] text-[15px] shadow-[0_8px_30px_rgba(0,0,0,.28)] hover:bg-white transition hover:-translate-y-[1px]"
                      >
                        Start shopping — 50% off first bag
                      </button>
                    ) : (
                      <div className="text-[13.5px] text-[#d7c2a8]">
                        scroll → next origin node
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* chapter big ghost number */}
              <div className="absolute right-[5vw] bottom-[10vh] font-display text-[22vw] leading-none text-white/[0.045] select-none pointer-events-none tracking-[-0.04em]">
                {s.step}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* fixed UI overlay */}
      <div className="pointer-events-none absolute top-[94px] left-0 right-0 z-30">
        <div className="container-site flex justify-between items-start text-[12px]">
          <div className="bg-black/28 backdrop-blur-md text-[#f3e2c8] border border-white/[0.12] rounded-full px-[14px] py-[7px]">
            Farm Journey • GSAP ScrollTrigger
          </div>
          <div className="hidden md:flex items-center gap-3 bg-black/28 backdrop-blur-md border border-white/[0.12] rounded-full px-[14px] py-[7px] text-[#e9d6b8]">
            <span className="opacity-80">Chapter</span>
            <span className="font-display text-[20px] leading-none text-[#fff3e0]">
              <span className="fj-counter-num">01</span>
            </span>
            <span className="opacity-70">/ 05</span>
          </div>
        </div>
      </div>

      {/* bottom hint */}
      <div className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 z-30 hidden md:flex items-center gap-3 text-[12px] text-[#d8c0a0] bg-black/25 backdrop-blur-md border border-white/[0.1] px-4 py-[9px] rounded-full">
        <span>scroll to travel</span>
        <span className="opacity-50">•</span>
        <span>Yirgacheffe → Wash → Loring → Bloom → Cup</span>
      </div>
    </section>
  );
}
