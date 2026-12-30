import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/assets';
import { useMediaQuery } from '../hooks/useMediaQuery';
import PrimaryButton from '../components/PrimaryButton';

const HERO_VIDEO_DESKTOP = encodeURI(
  '/herovideo/Food_ingredients_floating_in_zer\u2026_c72463c7_1080p.mp4'
);
const HERO_VIDEO_MOBILE = encodeURI(
  '/herovideo/Food_ingredients_floating_in_zer\u2026_455ed86b_1080p.mp4'
);

export default function Hero({ ready = true, onPartnerCta }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const logoWrapRef = useRef(null);
  const beamRef = useRef(null);

  const isMobile = useMediaQuery('(max-width: 767px)');

  // Pause hero video playback when scrolled out of view to save GPU/battery
  useEffect(() => {
    const el = sectionRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return undefined;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Entrance sequence: golden light beam -> official logo reveal
  useEffect(() => {
    if (!ready) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (beamRef.current) {
        tl.fromTo(
          beamRef.current,
          { xPercent: -120, opacity: 0 },
          { xPercent: 140, opacity: 0.75, duration: 1.6, ease: 'power2.inOut' },
          0.05
        );
      }
      if (logoWrapRef.current) {
        tl.fromTo(
          logoWrapRef.current,
          { scale: 1.08, opacity: 0, y: 16 },
          { scale: 1, opacity: 1, y: 0, duration: 1.0 },
          0.12
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (window.__mealzoLenis) {
      window.__mealzoLenis.scrollTo(el, { offset: -68, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#101211] flex flex-col justify-between pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      {/* Full-bleed Hero Video Stage (desktop widescreen vs mobile portrait) */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <video
          key={isMobile ? 'mobile' : 'desktop'}
          ref={videoRef}
          src={isMobile ? HERO_VIDEO_MOBILE : HERO_VIDEO_DESKTOP}
          poster={isMobile ? BRAND_ASSETS.heroMobile : BRAND_ASSETS.heroDesktop}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center scale-[1.02] brightness-115 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101211]/52 via-[#101211]/10 to-[#101211]/74" />
      </div>

      {/* Traveling golden light sweep */}
      <div
        ref={beamRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 z-[1] bg-gradient-to-r from-transparent via-[#E8D6AB]/14 to-transparent blur-2xl -skew-x-12"
      />

      {/* Main Hero UI Content (Preserved Intact) */}
      <div className="relative z-10 max-w-[1320px] mx-auto w-full px-5 sm:px-8 lg:px-12 my-auto flex flex-col items-center text-center">
        <div
          className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-[380px] max-w-2xl mx-auto rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,18,17,0.42)_0%,rgba(16,18,17,0.16)_52%,transparent_76%)] pointer-events-none -z-10"
          aria-hidden="true"
        />

        {/* Official Mealzo 3D Logo Reveal */}
        <div
          ref={logoWrapRef}
          className="relative inline-flex flex-col items-center justify-center mb-6 sm:mb-8"
        >
          <div
            className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(200,164,93,0.18)_0%,transparent_68%)] blur-xl pointer-events-none"
            aria-hidden="true"
          />
          <img
            src={BRAND_ASSETS.logoTransparent}
            alt="Mealzo Foods & Beverages Official Logo"
            className="relative z-10 w-48 sm:w-64 md:w-72 h-auto object-contain drop-shadow-[0_18px_42px_rgba(0,0,0,0.85)] select-none"
          />
        </div>

        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full border border-[#C8A45D]/40 bg-[#101211]/75 backdrop-blur-sm mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" aria-hidden="true" />
          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.22em] sm:tracking-[0.28em] uppercase text-[#E8D6AB] text-center">
            Corporate Food &amp; Beverage Aggregator
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" aria-hidden="true" />
        </motion.div>

        {/* Staggered Editorial Headline */}
        <h1 className="font-serif font-medium tracking-[-0.02em] leading-[0.98] text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[#F6F1E8] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
          >
            GOOD FOOD.
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="block text-gold-gradient italic font-semibold mt-1 drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
          >
            CONNECTED BETTER.
          </motion.span>
        </h1>

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-sm sm:text-lg text-[#F6F1E8]/88 max-w-2xl leading-relaxed font-light"
        >
          A smarter food and beverage aggregation network connecting workplaces,
          events and institutions with exceptional food experiences.
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.84, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <PrimaryButton
            variant="gold"
            onClick={() => scrollTo('#food-experience')}
            className="w-full sm:w-auto"
          >
            Explore Mealzo
            <ArrowDown className="w-3.5 h-3.5" />
          </PrimaryButton>

          <PrimaryButton
            variant="outline"
            onClick={() => {
              onPartnerCta?.();
              scrollTo('#contact');
            }}
            className="w-full sm:w-auto"
          >
            Partner With Us
            <ArrowUpRight className="w-3.5 h-3.5" />
          </PrimaryButton>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="relative z-10 flex flex-col items-center gap-2 pt-6"
      >
        <span className="text-[10px] tracking-[0.32em] uppercase text-[#C8A45D]/85">
          Scroll to Experience
        </span>
        <div className="w-5 h-8 rounded-full border border-[#C8A45D]/50 flex justify-center pt-1.5">
          <motion.span
            animate={{ y: [0, 9, 0], opacity: [0.9, 0.25, 0.9] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-[#E8D6AB]"
          />
        </div>
      </motion.div>
    </section>
  );
}
