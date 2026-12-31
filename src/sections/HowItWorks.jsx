import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ClipboardList,
  Compass,
  Layers,
  PackageCheck,
  Award,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { WORKFLOW_STEPS } from '../data/mealzoContent';
import { BRAND_ASSETS } from '../data/assets';
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [ClipboardList, Compass, Layers, PackageCheck, Award];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    const ctx = gsap.context(() => {
      const getMaxScroll = () =>
        Math.max(0, track.scrollWidth - track.parentElement.clientWidth);

      gsap.to(track, {
        x: () => -getMaxScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () =>
            isMobile
              ? `+=${Math.max(950, getMaxScroll() * 0.95)}`
              : `+=${Math.max(900, getMaxScroll() + 450)}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              WORKFLOW_STEPS.length - 1,
              Math.floor(self.progress * WORKFLOW_STEPS.length * 0.999)
            );
            setActiveStep(idx);
          },
        },
      });
    }, sectionRef);

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, [isMobile, reducedMotion]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative bg-[#171A18] text-[#F6F1E8] overflow-hidden border-t border-[#C8A45D]/18"
    >
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_25%_20%,rgba(9,43,36,0.45),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 min-h-[100svh] flex flex-col justify-center pt-20 pb-8 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8 mb-6 sm:mb-10">
          <SectionHeading
            eyebrow="How It Works"
            title="From Your Requirement to the Perfect Food Experience."
            tone="dark"
          />

          {/* Step Selector Pills */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {WORKFLOW_STEPS.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[11px] tracking-[0.18em] uppercase border transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'text-[#101211] border-[#E8D6AB] font-semibold'
                      : 'bg-[#101211]/60 text-[#F6F1E8]/65 border-[#C8A45D]/25 hover:border-[#C8A45D] hover:text-[#E8D6AB]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workflow-step-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C8A45D] to-[#E8D6AB]"
                    />
                  )}
                  <span className="relative z-10">{item.step}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Pinned Horizontal 3D Journey (Desktop AND Mobile scroll-driven transition Step 01 -> 05) */}
        <div className="relative">
          {/* Gold Progress Rail */}
          <div className="relative h-[2px] w-full bg-[#C8A45D]/18 mb-6 sm:mb-10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#C8A45D] via-[#E8D6AB] to-[#E87525] transition-all duration-500"
              style={{
                width: `${((activeStep + 1) / WORKFLOW_STEPS.length) * 100}%`,
              }}
            />
          </div>

          <div className="overflow-hidden py-2 [perspective:1200px]">
            <div
              ref={trackRef}
              className="flex gap-5 sm:gap-7 w-max pr-8 sm:pr-16 will-change-transform"
            >
              {WORKFLOW_STEPS.map((item, idx) => {
                const Icon = STEP_ICONS[idx];
                const isActive = idx === activeStep;
                const isPassed = idx < activeStep;
                return (
                  <article
                    key={item.step}
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={`group w-[calc(100vw-2.75rem)] max-w-[350px] sm:w-[390px] sm:max-w-none xl:w-[420px] shrink-0 rounded-2xl border p-5 sm:p-6 transition-all duration-500 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-br from-[#14201D] via-[#101211] to-[#1A160E] border-[#E8D6AB] shadow-[0_24px_60px_rgba(0,0,0,0.55)] -translate-y-1'
                        : isPassed
                        ? 'bg-[#101211]/85 border-[#C8A45D]/40 opacity-90 hover:border-[#C8A45D]'
                        : 'bg-[#101211]/65 border-[#C8A45D]/20 opacity-80 hover:border-[#C8A45D]/65 hover:bg-[#141A18]'
                    }`}
                    style={{
                      transform: isActive
                        ? 'rotateY(0deg) scale(1.01)'
                        : idx < activeStep
                        ? 'rotateY(3deg) scale(0.98)'
                        : 'rotateY(-3deg) scale(0.98)',
                    }}
                  >
                    <div className="relative overflow-hidden rounded-xl aspect-video mb-4 sm:mb-6 border border-[#C8A45D]/25">
                      <img
                        src={BRAND_ASSETS.workflow[idx]}
                        alt={`Step ${item.step}: ${item.title}`}
                        loading="eager"
                        decoding="async"
                        className={`w-full h-full object-cover transition-transform duration-700 ${
                          isActive ? 'scale-105' : 'scale-100'
                        }`}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#101211]/60 via-transparent to-transparent" />
                      <span
                        className={`absolute top-3 left-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-semibold tracking-wider border transition-colors ${
                          isActive
                            ? 'bg-[#C8A45D] text-[#101211] border-[#E8D6AB]'
                            : 'bg-[#101211]/85 text-[#E8D6AB] border-[#C8A45D]/45'
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-2.5 sm:mb-3">
                      <span
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center border transition-colors shrink-0 ${
                          isActive
                            ? 'bg-[#092B24] border-[#C8A45D] text-[#E8D6AB]'
                            : 'bg-[#171A18] border-[#C8A45D]/25 text-[#C8A45D]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl tracking-[0.03em] text-[#E8D6AB]">
                        STEP {item.step} — {item.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#F6F1E8]/78 leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
