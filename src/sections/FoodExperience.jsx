import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SEQUENCE_CHAPTERS } from '../data/mealzoContent';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollSequence } from '../hooks/useScrollSequence';

gsap.registerPlugin(ScrollTrigger);

const CTA_FRAME_COUNT = 106;

function resolveChapter(p) {
  const idx = SEQUENCE_CHAPTERS.findIndex(
    (ch) => p >= ch.range[0] && p < ch.range[1]
  );
  if (idx !== -1) return idx;
  return p >= 0.75 ? SEQUENCE_CHAPTERS.length - 1 : 0;
}

export default function FoodExperience() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const lastChapterRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);

  const isMobile = useMediaQuery('(max-width: 767px)');
  const basePath = isMobile ? '/sequences/cta2/mobile' : '/sequences/cta2/desktop';
  const fallbackFrame = `${basePath}/frame_001.webp`;

  const { drawFrame, isReady } = useScrollSequence({
    frameCount: CTA_FRAME_COUNT,
    basePath,
    prefix: 'frame_',
    ext: 'webp',
    enabled: true,
  });

  // Match canvas cleanly to crisp pixel ratio + observe layout changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || window.innerWidth;
      const h = rect.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(2, Math.floor(w * dpr));
      const nextH = Math.max(2, Math.floor(h * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      drawFrame(canvas, currentProgressRef.current);
    };

    resize();
    let ro;
    if (typeof ResizeObserver === 'function') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }
    window.addEventListener('resize', resize);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [drawFrame]);

  // Draw frame 1 immediately once decoded
  useEffect(() => {
    if (isReady && canvasRef.current) {
      drawFrame(canvasRef.current, currentProgressRef.current);
    }
  }, [isReady, drawFrame]);

  // Silky 60fps lerp RAF loop + GSAP ScrollTrigger with crisp end-frame snap
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let rafId;
    let settled = true;

    const renderLoop = () => {
      if (canvasRef.current) {
        const diff = targetProgressRef.current - currentProgressRef.current;
        if (Math.abs(diff) > 0.0008) {
          settled = false;
          currentProgressRef.current += diff * 0.105;
          drawFrame(canvasRef.current, currentProgressRef.current);
        } else if (!settled) {
          settled = true;
          currentProgressRef.current = targetProgressRef.current;
          drawFrame(canvasRef.current, currentProgressRef.current);
        }
      }
      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: isMobile ? '+=145%' : '+=185%',
        pin: true,
        scrub: true,
        anticipatePin: 1,
        refreshPriority: 2,
        onUpdate: (self) => {
          const p = self.progress >= 0.99 ? 1 : self.progress <= 0.01 ? 0 : self.progress;
          targetProgressRef.current = p;
          settled = false;
          const nextCh = resolveChapter(p);
          if (nextCh !== lastChapterRef.current) {
            lastChapterRef.current = nextCh;
            setActiveChapter(nextCh);
          }
        },
        onLeave: () => {
          targetProgressRef.current = 1;
          currentProgressRef.current = 1;
          settled = true;
          if (canvasRef.current) drawFrame(canvasRef.current, 1);
          if (lastChapterRef.current !== SEQUENCE_CHAPTERS.length - 1) {
            lastChapterRef.current = SEQUENCE_CHAPTERS.length - 1;
            setActiveChapter(SEQUENCE_CHAPTERS.length - 1);
          }
        },
        onLeaveBack: () => {
          targetProgressRef.current = 0;
          currentProgressRef.current = 0;
          settled = true;
          if (canvasRef.current) drawFrame(canvasRef.current, 0);
          if (lastChapterRef.current !== 0) {
            lastChapterRef.current = 0;
            setActiveChapter(0);
          }
        },
      });
    }, sectionRef);

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, [drawFrame, isMobile]);

  return (
    <section
      id="food-experience"
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-[#101211] border-t border-[#C8A45D]/18"
    >
      {/* Crisp static fallback frame underneath transparent pre-paint canvas */}
      <img
        src={fallbackFrame}
        alt=""
        className="absolute inset-0 w-full h-full object-cover brightness-[1.12] contrast-[1.06] pointer-events-none"
      />

      {/* Full-HD Scrubbed Sequence Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[1] w-full h-full block brightness-[1.12] contrast-[1.06] saturate-[1.06] will-change-transform"
        aria-label="Interactive culinary transformation showcase"
      />

      {/* Subtle top/bottom scrims leaving central culinary platter crisp & luminous */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-b from-[#101211]/65 via-transparent to-[#101211]/70"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-[#101211]/35 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Synchronized Narrative Overlay */}
      <div className="relative z-10 max-w-[1320px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex flex-col justify-between pt-24 sm:pt-28 pb-7 sm:pb-10 pointer-events-none">
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 sm:gap-3">
            <span className="h-[1px] w-6 sm:w-8 bg-[#C8A45D]" />
            <span className="text-[10px] sm:text-[11px] tracking-[0.24em] sm:tracking-[0.28em] uppercase text-[#E8D6AB]">
              The Mealzo Sequence
            </span>
          </div>
        </div>

        {/* Upper-left safe-zone text stage kept above central dish */}
        <div className="relative min-h-[145px] sm:min-h-[180px] max-w-xl mt-2 mb-auto pt-3 sm:pt-4">
          {SEQUENCE_CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapter;
            return (
              <div
                key={ch.id}
                className="transition-all duration-400 ease-out"
                style={{
                  position: idx === 0 ? 'relative' : 'absolute',
                  inset: idx === 0 ? undefined : '12px auto auto 0',
                  opacity: isActive ? 1 : 0,
                  transform: isActive
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : idx < activeChapter
                    ? 'translate3d(0, -14px, 0) scale(0.98)'
                    : 'translate3d(0, 16px, 0) scale(0.98)',
                }}
              >
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C8A45D] mb-2">
                  {ch.eyebrow}
                </p>
                <h2 className="font-serif font-medium text-2xl sm:text-5xl lg:text-[3.4rem] text-[#F6F1E8] leading-[1.04] tracking-[-0.015em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)]">
                  {ch.headline}
                </h2>
                <p className="mt-2.5 sm:mt-3 text-xs sm:text-base text-[#F6F1E8]/92 max-w-md leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                  {ch.caption}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Chapter Progress Bar — 2 cols on mobile (padded for floating button), 4 cols on sm+ */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-5 pt-3.5 pr-12 sm:pr-0 border-t border-[#C8A45D]/22">
          {SEQUENCE_CHAPTERS.map((ch, idx) => {
            const active = idx === activeChapter;
            const passed = idx < activeChapter;
            return (
              <div key={ch.id} className="space-y-1.5">
                <div className="h-[2px] w-full bg-[#F6F1E8]/18 overflow-hidden rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-[#C8A45D] to-[#E8D6AB] transition-all duration-300"
                    style={{
                      width: passed || active ? '100%' : '0%',
                      opacity: active ? 1 : passed ? 0.55 : 0,
                    }}
                  />
                </div>
                <p
                  className={`text-[9px] sm:text-[10px] tracking-[0.16em] uppercase truncate transition-colors ${
                    active ? 'text-[#E8D6AB]' : 'text-[#F6F1E8]/55'
                  }`}
                >
                  0{idx + 1}. {ch.headline.replace('.', '')}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
