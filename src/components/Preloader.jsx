import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { BRAND_ASSETS } from '../data/assets';
import { useReducedMotion } from '../hooks/useMediaQuery';

const PARTICLES = [
  { left: '14%', top: '72%', size: 2.5, dur: '3.1s', delay: '0.05s', driftX: '14px' },
  { left: '24%', top: '56%', size: 2, dur: '2.7s', delay: '0.25s', driftX: '-12px' },
  { left: '34%', top: '76%', size: 3, dur: '3.2s', delay: '0.12s', driftX: '16px' },
  { left: '46%', top: '66%', size: 2, dur: '2.9s', delay: '0.4s', driftX: '-10px' },
  { left: '58%', top: '78%', size: 2.5, dur: '3.0s', delay: '0.18s', driftX: '8px' },
  { left: '68%', top: '58%', size: 2, dur: '2.6s', delay: '0.32s', driftX: '-14px' },
  { left: '78%', top: '70%', size: 3, dur: '3.1s', delay: '0.14s', driftX: '15px' },
  { left: '29%', top: '34%', size: 2, dur: '2.8s', delay: '0.45s', driftX: '10px' },
  { left: '70%', top: '32%', size: 2, dur: '2.9s', delay: '0.35s', driftX: '-12px' },
  { left: '50%', top: '24%', size: 2, dur: '2.7s', delay: '0.5s', driftX: '6px' },
];

export default function Preloader({ onComplete }) {
  const prefersReduced = useReducedMotion();

  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const stageRef = useRef(null);
  const spoonRef = useRef(null);
  const forkRef = useRef(null);
  const spoonTrailRef = useRef(null);
  const forkTrailRef = useRef(null);
  const mRef = useRef(null);
  const mGlowRef = useRef(null);
  const hatRef = useRef(null);
  const flameRef = useRef(null);
  const flameGlowRef = useRef(null);
  const leafRef = useRef(null);
  const ringRef = useRef(null);
  const mealzoRef = useRef(null);
  const wordmarkBeamRef = useRef(null);
  const subtextRef = useRef(null);
  const compositeLogoRef = useRef(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // GPU-composited GSAP 4-Scene Choreographed Identity Reveal (0–3.25s)
  useEffect(() => {
    if (prefersReduced) {
      const t1 = setTimeout(() => {
        setExiting(true);
        onCompleteRef.current?.();
      }, 300);
      const t2 = setTimeout(() => setUnmounted(true), 480);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
      });

      gsap.set(spoonRef.current, {
        x: 72,
        y: 18,
        rotation: 16,
        scale: 0.9,
        opacity: 0,
        transformOrigin: '66% 45%',
      });
      gsap.set(forkRef.current, {
        x: -78,
        y: 22,
        rotation: -18,
        scale: 0.9,
        opacity: 0,
        transformOrigin: '63% 21%',
      });
      gsap.set([spoonTrailRef.current, forkTrailRef.current], { opacity: 0 });
      gsap.set(mRef.current, {
        opacity: 0,
        scale: 0.96,
        clipPath: 'inset(0% 100% 0% 0%)',
        transformOrigin: '50.5% 30%',
      });
      gsap.set(mGlowRef.current, { opacity: 0, scale: 0.78 });
      gsap.set(hatRef.current, {
        y: -22,
        scale: 0.88,
        rotation: -2,
        opacity: 0,
        transformOrigin: '50% 18%',
      });
      gsap.set(flameRef.current, {
        y: 10,
        scaleY: 0.25,
        scaleX: 0.85,
        opacity: 0,
        transformOrigin: '50.8% 52%',
      });
      gsap.set(flameGlowRef.current, { opacity: 0, scale: 0.65 });
      gsap.set(leafRef.current, {
        scale: 0.35,
        rotation: -18,
        opacity: 0,
        clipPath: 'inset(55% 0% 0% 0%)',
        transformOrigin: '47% 42%',
      });
      gsap.set(ringRef.current, {
        opacity: 0,
        rotation: -22,
        scale: 0.88,
        transformOrigin: '50.8% 32.5%',
      });
      gsap.set(mealzoRef.current, {
        opacity: 0,
        clipPath: 'inset(0% 100% 0% 0%)',
      });
      gsap.set(wordmarkBeamRef.current, { opacity: 0, xPercent: -120 });
      gsap.set(subtextRef.current, { opacity: 0, y: 6, scale: 0.96 });
      gsap.set(compositeLogoRef.current, { opacity: 0 });

      // SCENE 1 (0.00 – 0.60s): Spoon from right, Fork from opposite direction
      tl.to(
        spoonRef.current,
        { x: 10, y: 2, rotation: 3, scale: 1, opacity: 1, duration: 0.56 },
        0.06
      )
        .to(spoonTrailRef.current, { opacity: 0.75, x: -16, duration: 0.42 }, 0.08)
        .to(spoonTrailRef.current, { opacity: 0, duration: 0.42 }, 0.52)
        .to(
          forkRef.current,
          { x: -10, y: -2, rotation: -3, scale: 1, opacity: 1, duration: 0.56 },
          0.12
        )
        .to(forkTrailRef.current, { opacity: 0.72, x: 16, duration: 0.42 }, 0.14)
        .to(forkTrailRef.current, { opacity: 0, duration: 0.42 }, 0.56);

      // SCENE 2 (0.60 – 1.50s): Utensil Lock, Liquid-Gold M Reveal, Chef Hat Descent
      tl.to(
        [spoonRef.current, forkRef.current],
        { x: 0, y: 0, rotation: 0, duration: 0.78, ease: 'power3.inOut' },
        0.60
      )
        .to(
          mRef.current,
          {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.78,
            ease: 'power2.inOut',
          },
          0.60
        )
        .to(mGlowRef.current, { opacity: 0.85, scale: 1.04, duration: 0.52 }, 0.72)
        .to(mGlowRef.current, { opacity: 0.35, scale: 1, duration: 0.52 }, 1.26)
        .to(
          hatRef.current,
          { y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.58, ease: 'power3.out' },
          0.86
        );

      // SCENE 3 (1.48 – 2.22s): Flame Ignition, Leaf Growth & Smooth Rotating Gold Ring Lock
      tl.to(
        flameRef.current,
        { y: 0, scaleY: 1, scaleX: 1, opacity: 1, duration: 0.46, ease: 'power2.out' },
        1.48
      )
        .to(flameGlowRef.current, { opacity: 0.88, scale: 1.06, duration: 0.4 }, 1.48)
        .to(flameGlowRef.current, { opacity: 0.42, scale: 0.96, duration: 0.48 }, 1.90)
        .to(
          leafRef.current,
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.56,
            ease: 'power3.out',
          },
          1.56
        )
        .to(
          ringRef.current,
          {
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: 0.62,
            ease: 'power3.out',
          },
          1.58
        );

      // SCENE 4 (2.20 – 3.22s): Mealzo Golden Sweep, Foods & Beverages, Full Logo Seam Lock
      tl.to(
        mealzoRef.current,
        {
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.64,
          ease: 'power2.inOut',
        },
        2.20
      )
        .to(wordmarkBeamRef.current, { opacity: 0.5, duration: 0.14 }, 2.22)
        .to(
          wordmarkBeamRef.current,
          { xPercent: 450, opacity: 0, duration: 0.64, ease: 'power2.inOut' },
          2.24
        )
        .to(
          subtextRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'power3.out' },
          2.56
        )
        .to(
          compositeLogoRef.current,
          { opacity: 1, duration: 0.24, ease: 'power1.out' },
          2.96
        );
    }, stageRef);

    const exitTimer = setTimeout(() => {
      setExiting(true);
      onCompleteRef.current?.();
    }, 3320);

    const unmountTimer = setTimeout(() => {
      setUnmounted(true);
    }, 3680);

    return () => {
      ctx.revert();
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, [prefersReduced]);

  if (unmounted) return null;

  const { logoLayers, logoTransparent } = BRAND_ASSETS;

  return (
    <div
      ref={stageRef}
      className={`fixed inset-0 z-[100] overflow-hidden bg-[#06130F] flex flex-col items-center justify-center px-6 transition-all ease-out ${
        exiting ? 'opacity-0 scale-[1.015] pointer-events-none duration-[340ms]' : 'opacity-100 scale-100 duration-300'
      }`}
      aria-label="Mealzo Foods & Beverages cinematic brand reveal"
    >
      {/* Scene 1 Atmosphere: Deep #06130F Forest-Green Textured Canvas */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 76% 62% at 50% 45%, rgba(11, 44, 34, 0.72) 0%, rgba(6, 19, 15, 0.96) 58%, #040B08 100%)',
        }}
        aria-hidden="true"
      />
      <div className="mealzo-grain pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />

      {!prefersReduced && (
        <>
          <div
            className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(200,164,93,0.16) 0%, rgba(16,66,50,0.18) 45%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          {/* Floating tiny golden particles */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="mealzo-intro-particle absolute rounded-full bg-[#E8D6AB]/85 shadow-[0_0_6px_rgba(232,214,171,0.55)]"
                style={{
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  '--dur': p.dur,
                  '--delay': p.delay,
                  '--drift-x': p.driftX,
                }}
              />
            ))}
          </div>
        </>
      )}

      {/* Center Stage */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-lg">
        {prefersReduced ? (
          <img
            src={logoTransparent}
            alt="Mealzo Foods & Beverages"
            className="w-[250px] sm:w-[320px] h-auto object-contain select-none"
          />
        ) : (
          <div className="relative w-[275px] sm:w-[355px] aspect-[1200/1024] select-none">
            {/* Soft warm radial lighting behind central M */}
            <div
              ref={mGlowRef}
              className="pointer-events-none absolute left-[34%] top-[16%] w-[32%] h-[30%] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(232,214,171,0.45) 0%, rgba(200,164,93,0.18) 55%, transparent 76%)',
              }}
              aria-hidden="true"
            />

            {/* Scene 3 Orange-Gold Ignition Glow beneath M */}
            <div
              ref={flameGlowRef}
              className="pointer-events-none absolute left-[42%] top-[38%] w-[18%] h-[18%] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(232,117,37,0.58) 0%, rgba(200,164,93,0.22) 55%, transparent 76%)',
              }}
              aria-hidden="true"
            />

            {/* Utensil Delicate Golden Light Trails (Scene 1) */}
            <div
              ref={forkTrailRef}
              className="pointer-events-none absolute right-[18%] top-[19%] w-[22%] h-[2.5px] -rotate-[32deg] rounded-full bg-gradient-to-r from-[#E8D6AB]/85 via-[#C8A45D]/35 to-transparent"
              aria-hidden="true"
            />
            <div
              ref={spoonTrailRef}
              className="pointer-events-none absolute right-[12%] top-[44%] w-[22%] h-[2.5px] rotate-[28deg] rounded-full bg-gradient-to-l from-[#E8D6AB]/85 via-[#C8A45D]/35 to-transparent"
              aria-hidden="true"
            />

            {/* Seam-locked Official Transparent Logo (fades in smoothly at Scene 4 end) */}
            <img
              ref={compositeLogoRef}
              src={logoTransparent}
              alt="Mealzo Foods & Beverages"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[opacity]"
            />

            {/* Layer 1: Circular Gold Emblem Ring */}
            <img
              ref={ringRef}
              src={logoLayers.ring}
              alt=""
              aria-hidden="true"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[transform,opacity]"
            />

            {/* Layer 2: Central Gold M */}
            <img
              ref={mRef}
              src={logoLayers.m}
              alt=""
              aria-hidden="true"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[transform,opacity]"
            />

            {/* Layer 3: Golden Fork */}
            <img
              ref={forkRef}
              src={logoLayers.fork}
              alt=""
              aria-hidden="true"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[transform,opacity]"
            />

            {/* Layer 4: Golden Spoon */}
            <img
              ref={spoonRef}
              src={logoLayers.spoon}
              alt=""
              aria-hidden="true"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[transform,opacity]"
            />

            {/* Layer 5: Chef Hat */}
            <img
              ref={hatRef}
              src={logoLayers.hat}
              alt=""
              aria-hidden="true"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[transform,opacity]"
            />

            {/* Layer 6: Fresh Green Leaf */}
            <img
              ref={leafRef}
              src={logoLayers.leaf}
              alt=""
              aria-hidden="true"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[transform,opacity]"
            />

            {/* Layer 7: Orange Flame */}
            <img
              ref={flameRef}
              src={logoLayers.flame}
              alt=""
              aria-hidden="true"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[transform,opacity]"
            />

            {/* Layer 8: Mealzo Serif Wordmark + Traveling Soft Glint */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                ref={mealzoRef}
                src={logoLayers.mealzo}
                alt=""
                aria-hidden="true"
                decoding="sync"
                className="absolute inset-0 w-full h-full object-contain will-change-[opacity]"
              />
              <div
                ref={wordmarkBeamRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-[55%] bottom-[8%] left-0 w-[24%] rounded-full will-change-[transform,opacity] mix-blend-screen"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(232,214,171,0.52) 0%, rgba(200,164,93,0.18) 45%, transparent 75%)',
                }}
              />
            </div>

            {/* Layer 9: FOODS & BEVERAGES */}
            <img
              ref={subtextRef}
              src={logoLayers.subtext}
              alt=""
              aria-hidden="true"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain will-change-[transform,opacity]"
            />
          </div>
        )}

        {/* Scene 4 Closing Brand Signature */}
        <motion.div
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: exiting ? 0 : 1, y: exiting ? -4 : 0 }}
          transition={
            prefersReduced
              ? { duration: 0.1 }
              : exiting
              ? { duration: 0.16, ease: 'easeOut' }
              : { delay: 2.72, duration: 0.45, ease: [0.22, 1, 0.36, 1] }
          }
          className="mt-4 sm:mt-5 flex flex-col items-center gap-2"
        >
          <span
            className="h-px w-16 bg-gradient-to-r from-transparent via-[#C8A45D]/70 to-transparent"
            aria-hidden="true"
          />
          <p className="font-serif text-lg sm:text-2xl tracking-[0.14em] uppercase text-[#F6F1E8] leading-snug">
            <span className="block sm:inline">GOOD FOOD.</span>{' '}
            <span className="block sm:inline text-[#E8D6AB]">
              CONNECTED BETTER.
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
