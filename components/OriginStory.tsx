'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ORIGIN_CHAPTERS } from '@/lib/data/origin-story';

export default function OriginStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Pin the storytelling stage
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=340%',
          pin: pinRef.current,
          scrub: 1.15,
          anticipatePin: 1,
        }
      });

      // progress fill
      tl.to(progressRef.current, { scaleY: 1, ease: 'none', transformOrigin: 'top' }, 0);

      // chapter crossfades
      const cards = gsap.utils.toArray<HTMLElement>('.origin-card');
      cards.forEach((card, i) => {
        const start = i / cards.length;
        const dur = 0.72 / cards.length;
        tl.fromTo(card,
          { autoAlpha: 0, y: 44, rotateX: 8, filter: 'blur(6px)' },
          { autoAlpha: 1, y: 0, rotateX: 0, filter: 'blur(0px)', duration: dur, ease: 'power2.out' },
          start
        );
        if (i < cards.length - 1) {
          tl.to(card,
            { autoAlpha: 0, y: -28, scale: 0.985, duration: dur * 0.8, ease: 'power2.in' },
            start + dur + 0.04
          );
        }
      });

      // numbers count
      const counter = { n: 1 };
      tl.to(counter, {
        n: 5,
        ease: 'none',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.round(counter.n)).padStart(2, '0');
          }
        }
      }, 0);

      // map path draw
      const path = document.querySelector<SVGPathElement>('#origin-route');
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(path, { strokeDashoffset: 0, ease: 'none' }, 0);
      }

      // subtle parallax on images
      gsap.utils.toArray<HTMLElement>('.origin-visual').forEach((img) => {
        gsap.to(img, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      });
    });

    mm.add("(max-width: 1023px)", () => {
      // Mobile triggers: simple fade-in for stacked mobile cards
      const mobileCards = gsap.utils.toArray<HTMLElement>('.origin-card-mobile');
      mobileCards.forEach((card) => {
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

      // Still animate the map path as user scrolls through the section
      const path = document.querySelector<SVGPathElement>('#origin-route');
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: true
          }
        });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="origin"
      className="relative bg-[#fffbf6] border-y border-line"
      aria-label="Origin story timeline"
    >
      {/* pinned stage */}
      <div ref={pinRef} className="relative h-[100vh] min-h-[720px] lg:overflow-hidden">
        {/* ambient grain */}
        <div className="absolute inset-0 grain pointer-events-none" />

        <div className="container-site h-full grid lg:grid-cols-[460px_1fr] gap-12 items-center">
          {/* left sticky copy */}
          <div className="relative z-10 py-10">
            <div className="kicker mb-3">Origin story — ScrollTrigger</div>
            <h2 className="display text-[clamp(34px,4.4vw,56px)] leading-[1.03] mb-4">
              5,400 ft.<br/>1 farm.<br/>0 shortcuts.
            </h2>
            <p className="text-muted text-[16.5px] leading-relaxed max-w-[420px]">
              A GSAP ScrollTrigger-pinned journey from Gedeo cherry to your bloom.
              Scrub to taste the chain.
            </p>

            {/* mini map */}
            <div className="mt-8 bg-white border border-line rounded-[18px] p-[18px] shadow-soft max-w-[400px]">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-muted2 mb-3">
                <span>Ethiopia → Colombia → Oakland</span>
                <span className="text-copper-dark font-semibold">LIVE</span>
              </div>
              <svg viewBox="0 0 360 122" className="w-full h-auto" aria-hidden>
                <defs>
                  <linearGradient id="og" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#c27845"/>
                    <stop offset="100%" stopColor="#a45f32"/>
                  </linearGradient>
                </defs>
                {/* subtle world arc */}
                <path
                  id="origin-route"
                  d="M 36 74 C 120 18, 190 18, 270 56 C 300 74, 328 78, 340 76"
                  fill="none"
                  stroke="url(#og)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* nodes */}
                <circle cx="36" cy="74" r="4.5" fill="#fff" stroke="#c27845" strokeWidth="2"/>
                <circle cx="146" cy="34" r="4.5" fill="#fff" stroke="#c27845" strokeWidth="2"/>
                <circle cx="270" cy="56" r="4.5" fill="#fff" stroke="#c27845" strokeWidth="2"/>
                <circle cx="340" cy="76" r="3.5" fill="#c27845"/>
                <text x="20" y="94" fontSize="9" fill="#9a7f6b" fontFamily="Instrument Sans, sans-serif">YIRGA</text>
                <text x="122" y="26" fontSize="9" fill="#9a7f6b" fontFamily="Instrument Sans, sans-serif">HUILA</text>
                <text x="244" y="48" fontSize="9" fill="#9a7f6b" fontFamily="Instrument Sans, sans-serif">OAK</text>
                <text x="314" y="98" fontSize="9" fill="#9a7f6b" fontFamily="Instrument Sans, sans-serif">YOU</text>
              </svg>
              <div className="flex gap-3 text-[11.5px] text-muted mt-2">
                <span>• Direct trade</span>
                <span>• 12hr roast-to-ship</span>
                <span>• Q-graded</span>
              </div>
            </div>

            {/* chapter counter */}
            <div className="mt-7 flex items-baseline gap-3">
              <span ref={counterRef} className="font-display text-[46px] leading-none tracking-[-0.02em]">01</span>
              <span className="text-muted2 text-[15px]">/ 05</span>
              <div className="ml-4 h-[3px] w-[120px] bg-[#ecd9c7] rounded-full overflow-hidden">
                <div ref={progressRef} className="h-full w-full bg-copper origin-top scale-y-0" />
              </div>
            </div>
          </div>

          {/* right storytelling stack */}
          <div className="relative h-[520px] max-lg:hidden">
            {/* soft backdrop image */}
            <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-[520px] h-[380px] rounded-[28px] overflow-hidden opacity-[.10] origin-visual">
              <Image src="/images/hero-coffee.jpg" alt="" fill className="object-cover" />
            </div>

            {/* stacked cards – GSAP crossfades them */}
            <div className="absolute inset-0 grid place-items-center">
              {ORIGIN_CHAPTERS.map((c, i)=>(
                <article
                  key={c.num}
                  className="origin-card absolute w-[520px] max-w-full"
                  style={{ opacity: i===0 ? 1 : 0, willChange: 'transform, opacity, filter' }}
                >
                  <div className="bg-white/94 backdrop-blur-xl border border-[rgba(30,18,10,.09)] rounded-[26px] shadow-lift p-[30px]">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-[11px] uppercase tracking-[.12em] text-copper-dark font-semibold">{c.place} • {c.alt}</div>
                        <h3 className="font-display text-[30px] mt-1.5">{c.title}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-muted2 uppercase tracking-wider">chapter</div>
                        <div className="font-display text-[28px] leading-none text-[#d2b498]">{c.num}</div>
                      </div>
                    </div>
                    <p className="text-[15.8px] leading-[1.68] text-[#3c2d24]">{c.copy}</p>
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-dashed border-line">
                      <span className="text-[13.5px] font-[550] text-[#3a2a1f]">{c.stat}</span>
                      <span className="text-[11.5px] px-3 py-[5px] rounded-full bg-copper-soft text-[#8b4b20] font-semibold">{c.chip}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* side rail */}
            <div className="absolute left-[-28px] top-1/2 -translate-y-1/2 h-[340px] w-[2px] bg-gradient-to-b from-copper/25 via-copper/55 to-copper/25 hidden xl:block">
              <div className="absolute -left-[4px] w-[10px] h-[10px] rounded-full bg-white border-[2px] border-copper top-0" />
              <div className="absolute -left-[4px] w-[10px] h-[10px] rounded-full bg-white border-[2px] border-copper top-1/2 -translate-y-1/2" />
              <div className="absolute -left-[4px] w-[10px] h-[10px] rounded-full bg-copper bottom-0 shadow-[0_0_0_4px_#f3e6d8]" />
            </div>
          </div>

          {/* mobile fallback – simple stacked, still animated */}
          <div className="lg:hidden space-y-4 pb-10">
            {ORIGIN_CHAPTERS.map(c=>(
              <div key={c.num} className="origin-card-mobile bg-white border border-line rounded-[20px] p-5 shadow-soft">
                <div className="text-[11px] uppercase tracking-wider text-copper-dark font-semibold">{c.num} • {c.place}</div>
                <div className="font-display text-[22px] mt-1">{c.title}</div>
                <p className="text-muted text-[14.5px] mt-2">{c.copy}</p>
              </div>
            ))}
          </div>
        </div>

        {/* bottom hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11.5px] tracking-[.1em] uppercase text-muted2 hidden lg:flex items-center gap-2">
          <span>Scroll to walk the origin</span>
          <motion.span
            animate={{ y:[0,4,0] }}
            transition={{ repeat:Infinity, duration:1.6 }}
          >↓</motion.span>
          <span className="text-[10px] px-2 py-[3px] rounded-full border border-line bg-white/70">GSAP ScrollTrigger</span>
        </div>
      </div>

      {/* spacer to give ScrollTrigger room – pinned element handles it, but extra breathing */}
      <div className="h-[8vh] lg:hidden" />
    </section>
  );
}
