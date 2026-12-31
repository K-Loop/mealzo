import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, ChefHat, CheckCircle2 } from 'lucide-react';
import { BRAND_ASSETS } from '../data/assets';
import { ECOSYSTEM_NODES } from '../data/mealzoContent';
import { useReducedMotion } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function Ecosystem() {
  const wrapRef = useRef(null);
  const leftLineRef = useRef(null);
  const rightLineRef = useRef(null);
  const mobileTopLineRef = useRef(null);
  const mobileBottomLineRef = useRef(null);
  const [focusedSide, setFocusedSide] = useState('center');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      [
        leftLineRef.current,
        rightLineRef.current,
        mobileTopLineRef.current,
        mobileBottomLineRef.current,
      ].forEach((path) => {
        if (!path) return;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 75%',
            once: true,
          },
        });
      });
    }, wrapRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} className="relative mt-14 sm:mt-20">
      {/* Desktop SVG Animated Gold Connectors bridging gaps */}
      <svg
        className="hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-36 pointer-events-none z-20"
        viewBox="0 0 1200 140"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={leftLineRef}
          d="M 380 70 C 420 70, 440 70, 485 70"
          stroke="#C8A45D"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          ref={rightLineRef}
          d="M 715 70 C 760 70, 780 70, 820 70"
          stroke="#C8A45D"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {!reducedMotion && (
          <>
            <circle r="5" fill="#E87525">
              <animateMotion dur="2.4s" repeatCount="indefinite" path="M 380 70 C 420 70, 440 70, 485 70" />
            </circle>
            <circle r="5" fill="#092B24">
              <animateMotion dur="2.4s" repeatCount="indefinite" path="M 715 70 C 760 70, 780 70, 820 70" />
            </circle>
          </>
        )}
      </svg>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-6 items-center">
        {/* LEFT — CLIENTS */}
        <div
          onMouseEnter={() => setFocusedSide('clients')}
          onMouseLeave={() => setFocusedSide('center')}
          onClick={() => setFocusedSide('clients')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setFocusedSide('clients')}
          className={`lg:col-span-4 rounded-2xl p-7 sm:p-8 border transition-all duration-500 cursor-pointer ${
            focusedSide === 'clients'
              ? 'bg-[#101211] text-[#F6F1E8] border-[#C8A45D] shadow-[0_24px_60px_rgba(16,18,17,0.2)] -translate-y-1'
              : 'bg-white/80 text-[#101211] border-[#C8A45D]/35 hover:border-[#C8A45D]'
          }`}
        >
          <div className="flex items-center justify-between mb-5">
            <span className="w-12 h-12 rounded-xl bg-[#092B24] text-[#E8D6AB] flex items-center justify-center border border-[#C8A45D]/40">
              <Building2 className="w-5 h-5" />
            </span>
            <span
              className={`text-[10px] tracking-[0.26em] uppercase font-semibold ${
                focusedSide === 'clients' ? 'text-[#C8A45D]' : 'text-[#8F6C2B]'
              }`}
            >
              Demand Side
            </span>
          </div>

          <h3 className="font-serif text-3xl font-medium">{ECOSYSTEM_NODES.clients.title}</h3>
          <p
            className={`mt-2 text-sm leading-relaxed ${
              focusedSide === 'clients' ? 'text-[#F6F1E8]/75' : 'text-[#171A18]/75'
            }`}
          >
            {ECOSYSTEM_NODES.clients.description}
          </p>

          <ul className="mt-6 space-y-2.5 pt-5 border-t border-[#C8A45D]/20">
            {ECOSYSTEM_NODES.clients.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#C8A45D] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* MOBILE VERTICAL GOLD CONNECTOR 1 (Clients -> Mealzo Core) */}
        <div className="flex lg:hidden justify-center pointer-events-none" aria-hidden="true">
          <svg className="w-8 h-14 overflow-visible" viewBox="0 0 32 56" fill="none">
            <path
              ref={mobileTopLineRef}
              d="M 16 0 L 16 56"
              stroke="#C8A45D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {!reducedMotion && (
              <circle r="4.5" fill="#E87525">
                <animateMotion dur="2.2s" repeatCount="indefinite" path="M 16 0 L 16 56" />
              </circle>
            )}
          </svg>
        </div>

        {/* CENTER — MEALZO 3D EMBLEM HUB */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center lg:py-4">
          <div
            onMouseEnter={() => setFocusedSide('center')}
            className="relative group w-60 h-60 sm:w-68 sm:h-68 rounded-full bg-[#101211] border border-[#C8A45D]/55 shadow-[0_14px_38px_rgba(200,164,93,0.18)] flex flex-col items-center justify-center p-6 text-center transition-transform duration-500 hover:scale-[1.03]"
          >
            <div
              className="absolute -inset-3 rounded-full border border-dashed border-[#C8A45D]/35 pointer-events-none animate-[spin_28s_linear_infinite]"
              aria-hidden="true"
            />
            <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle_at_center,rgba(9,43,36,0.65),transparent_70%)] pointer-events-none" />
            <img
              src={BRAND_ASSETS.emblemTransparent}
              alt="Mealzo Hub Emblem"
              className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.6)]"
            />
            <p className="relative z-10 mt-3 font-serif text-lg text-[#E8D6AB] tracking-[0.06em]">
              Mealzo Core
            </p>
            <p className="relative z-10 mt-1 text-[11px] leading-snug text-[#F6F1E8]/72 max-w-[180px]">
              Matches, manages order flow &amp; coordinates fulfilment.
            </p>
          </div>
        </div>

        {/* MOBILE VERTICAL GOLD CONNECTOR 2 (Mealzo Core -> Partner Network) */}
        <div className="flex lg:hidden justify-center pointer-events-none" aria-hidden="true">
          <svg className="w-8 h-14 overflow-visible" viewBox="0 0 32 56" fill="none">
            <path
              ref={mobileBottomLineRef}
              d="M 16 0 L 16 56"
              stroke="#C8A45D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {!reducedMotion && (
              <circle r="4.5" fill="#092B24">
                <animateMotion dur="2.2s" repeatCount="indefinite" path="M 16 0 L 16 56" />
              </circle>
            )}
          </svg>
        </div>

        {/* RIGHT — PARTNER NETWORK */}
        <div
          onMouseEnter={() => setFocusedSide('partners')}
          onMouseLeave={() => setFocusedSide('center')}
          onClick={() => setFocusedSide('partners')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setFocusedSide('partners')}
          className={`lg:col-span-4 rounded-2xl p-7 sm:p-8 border transition-all duration-500 cursor-pointer ${
            focusedSide === 'partners'
              ? 'bg-[#092B24] text-[#F6F1E8] border-[#E8D6AB] shadow-[0_24px_60px_rgba(9,43,36,0.28)] -translate-y-1'
              : 'bg-white/80 text-[#101211] border-[#C8A45D]/35 hover:border-[#C8A45D]'
          }`}
        >
          <div className="flex items-center justify-between mb-5">
            <span className="w-12 h-12 rounded-xl bg-[#101211] text-[#E8D6AB] flex items-center justify-center border border-[#C8A45D]/40">
              <ChefHat className="w-5 h-5" />
            </span>
            <span
              className={`text-[10px] tracking-[0.26em] uppercase font-semibold ${
                focusedSide === 'partners' ? 'text-[#E8D6AB]' : 'text-[#8F6C2B]'
              }`}
            >
              Supply Network
            </span>
          </div>

          <h3 className="font-serif text-3xl font-medium">{ECOSYSTEM_NODES.partners.title}</h3>
          <p
            className={`mt-2 text-sm leading-relaxed ${
              focusedSide === 'partners' ? 'text-[#F6F1E8]/80' : 'text-[#171A18]/75'
            }`}
          >
            {ECOSYSTEM_NODES.partners.description}
          </p>

          <ul className="mt-6 space-y-2 pt-5 border-t border-[#C8A45D]/20">
            {ECOSYSTEM_NODES.partners.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#C8A45D] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
