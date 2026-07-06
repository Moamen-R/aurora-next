'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AROMA_NOTES } from '@/lib/data/aroma-lab';

export default function AromaLab() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gsapTl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Build master timeline - paused, we'll scrub it via ScrollTrigger
      const tl = gsap.timeline({ paused: true });

      // 1 - center cup bloom
      tl.fromTo('.aroma-center',
        { scale: 0.82, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.9, ease: 'power4.out' },
        0
      );

      // 2 - rings draw
      tl.fromTo('.aroma-ring',
        { strokeDashoffset: (i, el: SVGGeometryElement) => el.getTotalLength(), opacity: 0 },
        { strokeDashoffset: 0, opacity: 0.9, duration: 1.4, ease: 'sine.inOut', stagger: 0.18 },
        0.12
      );

      // 3 - spokes grow
      tl.fromTo('.aroma-spoke',
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 0.75, duration: 0.7, ease: 'power3.out', stagger: { amount: 0.45, from: 'center' } },
        0.4
      );

      // 4 - nodes pop in radial (we set initial scale to 0 in CSS/inline styles)
      tl.fromTo('.aroma-node',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.65, ease: 'back.out(1.7)', stagger: { amount: 0.5, from: 'center' } },
        0.62
      );

      // 5 - labels
      tl.fromTo('.aroma-label',
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.52, ease: 'power3.out', stagger: 0.045 },
        0.95
      );

      // 6 - flavor arcs pulse
      tl.fromTo('.flavor-arc',
        { strokeDashoffset: (i, el: SVGGeometryElement) => el.getTotalLength(), opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 0.9, ease: 'power2.inOut', stagger: 0.09 },
        0.8
      );

      // 7 - counter numbers tick
      const counters = { a: 87, b: 0, c: 0 };
      tl.to(counters, {
        a: 92.4,
        b: 32,
        c: 2400,
        duration: 1.5,
        ease: 'power3.out',
        onUpdate: () => {
          const s1 = document.querySelector('.an-count-sca');
          const s2 = document.querySelector('.an-count-notes');
          const s3 = document.querySelector('.an-count-farms');
          if (s1) s1.textContent = counters.a.toFixed(1);
          if (s2) s2.textContent = String(Math.round(counters.b));
          if (s3) s3.textContent = String(Math.round(counters.c));
        }
      }, 0.3);

      gsapTl.current = tl;

      // GSAP ScrollTrigger scrubs the timeline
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

      // Ambient drift - independent of scroll
      gsap.to('.aroma-float', {
        y: -7,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.22
      });

      // Hover microinteractions - magnetic nodes
      const nodes = document.querySelectorAll<HTMLElement>('.aroma-node');
      nodes.forEach((n) => {
        const glow = n.querySelector('.node-glow');
        n.addEventListener('mouseenter', () => {
          gsap.to(n, { scale: 1.22, duration: 0.26, ease: 'back.out(1.7)' });
          if (glow) {
            gsap.to(glow, { opacity: 0.65, scale: 1.45, duration: 0.42, ease: 'power3.out' });
          }
        });
        n.addEventListener('mouseleave', () => {
          gsap.to(n, { scale: 1, duration: 0.32, ease: 'power3.out' });
          if (glow) {
            gsap.to(glow, { opacity: 0.25, scale: 1, duration: 0.3, ease: 'power3.out' });
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="aroma"
      className="relative bg-[#fdf9f3] border-y border-line"
      aria-label="Aroma Lab — GSAP scroll"
    >
      {/* pinned scroll stage */}
      <div ref={stageRef} className="relative h-[100vh] min-h-[740px] overflow-hidden flex items-center">
        {/* soft photographic backdrop */}
        <div className="absolute inset-0">
          <Image
            src="/images/aroma-lab.jpg"
            alt="AURORA cupping lab"
            fill
            className="object-cover object-center"
            priority={false}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(251,247,242,.94)_8%,rgba(251,247,242,.86)_36%,rgba(251,247,242,.92)_100%)]" />
          <div className="absolute inset-0 opacity-[0.035]" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="container-site relative z-10 w-full">
          <div className="grid lg:grid-cols-[520px_1fr] gap-12 items-center">
            {/* left copy */}
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[.14em] text-[#a85d2a] font-semibold bg-white border border-line px-3 py-[6px] rounded-full shadow-sm mb-4">
                <span className="w-[5px] h-[5px] rounded-full bg-[#c27845] animate-pulse" />
                GSAP ScrollTrigger Lab
              </div>
              <h2 className="display text-[clamp(36px,4.6vw,58px)] leading-[1.02] mb-4">
                Taste,<br/>visualized.
              </h2>
              <p className="text-muted text-[17px] leading-relaxed max-w-[440px]">
                32 flavor compounds, Q-graded blind, mapped in real time. Scroll to bloom the AURORA aroma wheel — built with pure <strong>GSAP</strong> timelines scrubbed by <strong>ScrollTrigger</strong>.
              </p>

              {/* live stats – animated by GSAP */}
              <div className="grid grid-cols-3 gap-4 mt-8 max-w-[440px]">
                <div className="bg-white/90 border border-line rounded-[16px] px-4 py-3 shadow-sm">
                  <div className="text-[11px] uppercase tracking-wider text-muted2">SCA</div>
                  <div className="font-display text-[28px] leading-none"><span className="an-count-sca">87.0</span></div>
                  <div className="text-[11.5px] text-muted">cup score</div>
                </div>
                <div className="bg-white/90 border border-line rounded-[16px] px-4 py-3 shadow-sm">
                  <div className="text-[11px] uppercase tracking-wider text-muted2">Notes</div>
                  <div className="font-display text-[28px] leading-none"><span className="an-count-notes">0</span></div>
                  <div className="text-[11.5px] text-muted">detected</div>
                </div>
                <div className="bg-white/90 border border-line rounded-[16px] px-4 py-3 shadow-sm">
                  <div className="text-[11px] uppercase tracking-wider text-muted2">Farms</div>
                  <div className="font-display text-[28px] leading-none"><span className="an-count-farms">0</span></div>
                  <div className="text-[11.5px] text-muted">direct</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-5 text-[12px] text-[#7a5d47]">
                <span className="px-[11px] py-[6px] rounded-full bg-white border border-line">GSAP timeline</span>
                <span className="px-[11px] py-[6px] rounded-full bg-white border border-line">GSAP ScrollTrigger scrub</span>
                <span className="px-[11px] py-[6px] rounded-full bg-white border border-line">stagger • elastic • morph</span>
              </div>
            </div>

            {/* right – aroma wheel */}
            <div className="relative flex justify-center items-center min-h-[520px]">
              {/* glow */}
              <div className="absolute w-[420px] h-[420px] rounded-full blur-[70px] opacity-[0.16]" style={{background:'radial-gradient(circle,#f2d2b0,transparent 70%)'}} />

              <div className="relative w-[460px] h-[460px] max-w-[92vw] max-h-[92vw]">
                {/* rings */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 460 460" fill="none" aria-hidden>
                  <circle className="aroma-ring" cx="230" cy="230" r="74" stroke="#e3cfb8" strokeWidth="1.4" opacity="0" style={{strokeDasharray: 465}} />
                  <circle className="aroma-ring" cx="230" cy="230" r="126" stroke="#e6d2bd" strokeWidth="1" opacity="0" style={{strokeDasharray: 792}} />
                  <circle className="aroma-ring" cx="230" cy="230" r="184" stroke="#ead7c3" strokeWidth="1" opacity="0" style={{strokeDasharray: 1156}} />
                  {/* flavor arcs */}
                  <path className="flavor-arc" d="M230,88 A142,142 0 0,1 330,160" stroke="#d9a873" strokeWidth="2" fill="none" opacity="0" style={{strokeDasharray:180}} />
                  <path className="flavor-arc" d="M330,300 A142,142 0 0,1 230,372" stroke="#c27a4a" strokeWidth="2" fill="none" opacity="0" style={{strokeDasharray:180}} />
                  <path className="flavor-arc" d="M130,300 A142,142 0 0,1 98,190" stroke="#b86b3a" strokeWidth="2" fill="none" opacity="0" style={{strokeDasharray:180}} />
                </svg>

                {/* spokes */}
                <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 460 460" aria-hidden>
                  {AROMA_NOTES.map((n,i)=>{
                    const rad = (n.deg * Math.PI) / 180;
                    const x2 = 230 + Math.cos(rad) * n.dist;
                    const y2 = 230 + Math.sin(rad) * n.dist;
                    return (
                      <line
                        key={i}
                        className="aroma-spoke"
                        x1="230" y1="230" x2={x2} y2={y2}
                        stroke="#d8c2aa"
                        strokeWidth="1.2"
                        opacity="0"
                        style={{ transformOrigin: '230px 230px' }}
                      />
                    );
                  })}
                </svg>

                {/* center cup */}
                <div className="aroma-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="w-[132px] h-[132px] rounded-full bg-gradient-to-br from-white to-[#fdf2e5] border border-[rgba(184,120,56,.22)] shadow-lift grid place-items-center relative overflow-hidden">
                    <div className="absolute inset-[14px] rounded-full border border-dashed border-[#e3c6a8]/80" />
                    <div className="text-center">
                      <div className="text-[10.5px] uppercase tracking-[.14em] text-[#b07a44] font-semibold">AURORA</div>
                      <div className="font-display text-[22px] leading-tight text-[#2a1910]">92.4</div>
                      <div className="text-[11px] text-muted2">SCA</div>
                    </div>
                    {/* steam – ambient float */}
                    <div className="aroma-float absolute -top-2 left-1/2 -translate-x-1/2 text-[20px] opacity-70">~</div>
                  </div>
                </div>

                {/* flavor nodes */}
                {AROMA_NOTES.map((n)=>{
                  const rad = (n.deg * Math.PI) / 180;
                  const x = Math.cos(rad) * n.dist;
                  const y = Math.sin(rad) * n.dist;
                  return (
                    <div
                      key={n.label}
                      className="aroma-node absolute cursor-pointer select-none"
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        transform: 'translate(-50%, -50%) scale(0)',
                        opacity: 0,
                        willChange: 'transform, opacity'
                      }}
                    >
                      <div className="relative flex flex-col items-center">
                        <div className="node-glow absolute -inset-3 rounded-full opacity-25 blur-md" style={{ background: n.color }} />
                        <div
                          className="w-[46px] h-[46px] rounded-full border-[2px] border-white shadow-soft grid place-items-center relative z-10"
                          style={{ background: `radial-gradient(circle at 35% 30%, #fff, ${n.color}e8)` }}
                        >
                          <span className="w-[8px] h-[8px] rounded-full bg-white/85 shadow-inner" />
                        </div>
                        <div className="aroma-label text-center mt-[9px] opacity-0">
                          <div className="text-[12.5px] font-[600] text-[#2a1910] whitespace-nowrap">{n.label}</div>
                          <div className="text-[10.5px] text-muted2 uppercase tracking-wider">{n.sub}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[11px] tracking-[.12em] uppercase text-[#a58567] hidden lg:flex items-center gap-3 bg-white/70 backdrop-blur-md border border-line px-4 py-[8px] rounded-full shadow-sm">
          <span>GSAP timeline</span>
          <span className="w-1 h-1 rounded-full bg-[#c27845]" />
          <span>ScrollTrigger pin • 220%</span>
          <span className="w-1 h-1 rounded-full bg-[#c27845]" />
          <span>stagger elastic</span>
        </div>
      </div>
    </section>
  );
}
