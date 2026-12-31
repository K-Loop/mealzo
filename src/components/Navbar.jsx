import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/assets';
import { NAV_LINKS } from '../data/mealzoContent';

export default function Navbar({ onQuoteClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(`#${id}`);
          }
        },
        { rootMargin: '-40% 0px -48% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const navigateTo = (e, href) => {
    e?.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    if (window.__mealzoLenis) {
      window.__mealzoLenis.scrollTo(target, { offset: -72, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuote = (e) => {
    setMobileOpen(false);
    onQuoteClick?.();
    navigateTo(e, '#contact');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'h-18 bg-[#101211]/88 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'h-24 bg-gradient-to-b from-[#101211]/75 to-transparent'
        }`}
      >
        <div
          className={`pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-[#C8A45D]/22 transition-opacity duration-500 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />
        <div className="max-w-[1380px] mx-auto h-full px-5 sm:px-8 lg:px-12 grid grid-cols-[44px_1fr_44px] lg:flex items-center lg:justify-between">
          {/* Symmetric mobile spacer to center logo + wordmark cleanly */}
          <div className="lg:hidden" aria-hidden="true" />

          {/* Brand Logo: hidden on mobile at top over Hero, pops into center when scrolled */}
          <a
            href="#home"
            onClick={(e) => navigateTo(e, '#home')}
            className={`flex items-center justify-center lg:justify-start gap-3 group shrink-0 justify-self-center lg:justify-self-auto transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled
                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 scale-90 -translate-y-1.5 pointer-events-none lg:opacity-100 lg:scale-100 lg:translate-y-0 lg:pointer-events-auto'
            }`}
            aria-label="Mealzo Foods & Beverages Home"
          >
            <img
              src={BRAND_ASSETS.emblemTransparent}
              alt="Mealzo Emblem"
              className={`object-contain transition-all duration-500 ${
                scrolled ? 'w-10 h-10' : 'w-12 h-12'
              }`}
            />
            <div className="flex flex-col leading-none text-left">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.04em] text-[#E8D6AB] font-semibold">
                Mealzo
              </span>
              <span className="text-[8.5px] tracking-[0.3em] uppercase text-[#C8A45D]/85 mt-0.5">
                Foods &amp; Beverages
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => navigateTo(e, link.href)}
                  className={`relative text-[12px] tracking-[0.14em] uppercase transition-colors duration-200 py-1.5 ${
                    isActive
                      ? 'text-[#E8D6AB] font-medium'
                      : 'text-[#F6F1E8]/72 hover:text-[#E8D6AB]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#C8A45D] to-[#E8D6AB]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              onClick={handleQuote}
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C8A45D]/70 bg-[#C8A45D]/10 text-[#E8D6AB] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#C8A45D] hover:text-[#101211] transition-all duration-300"
            >
              Get a Quote
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 rounded-full border border-[#C8A45D]/35 bg-[#171A18]/80 text-[#E8D6AB] flex items-center justify-center hover:border-[#E8D6AB] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Luxury Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-overlay"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] bg-[#101211] flex flex-col justify-between px-6 py-7 lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_ASSETS.emblemTransparent}
                  alt="Mealzo Emblem"
                  className="w-10 h-10 object-contain"
                />
                <span className="font-serif text-xl text-[#E8D6AB]">Mealzo</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full border border-[#C8A45D]/35 text-[#E8D6AB] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="my-10 flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => navigateTo(e, link.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.04, duration: 0.4 }}
                  className={`font-serif text-3xl py-2 border-b border-[#C8A45D]/12 flex items-center justify-between ${
                    activeId === link.href ? 'text-[#E8D6AB]' : 'text-[#F6F1E8]/80'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-sans tracking-[0.2em] text-[#C8A45D]/70">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href="#contact"
                onClick={handleQuote}
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-gradient-to-r from-[#C8A45D] via-[#E8D6AB] to-[#C8A45D] text-[#101211] text-xs font-semibold tracking-[0.2em] uppercase"
              >
                Get a Quote
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="text-center text-[11px] tracking-[0.24em] uppercase text-[#C8A45D]/70">
                Good Food. Connected Better.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
