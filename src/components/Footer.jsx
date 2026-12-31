import { motion } from 'framer-motion';
import { Phone, Mail, Globe, MapPin, Compass } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/mealzoContent';
import { BRAND_ASSETS } from '../data/assets';
import { useReducedMotion } from '../hooks/useMediaQuery';

export default function Footer({ onChooseJourney }) {
  const reducedMotion = useReducedMotion();

  const scrollTo = (e, href) => {
    e?.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    if (window.__mealzoLenis) {
      window.__mealzoLenis.scrollTo(target, { offset: -68, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const jumpToForm = (type) => {
    onChooseJourney?.(type);
    const el = document.getElementById('contact');
    if (el) {
      if (window.__mealzoLenis) {
        window.__mealzoLenis.scrollTo(el, { offset: -68, duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#092B24] via-[#0B231D] to-[#101211] text-[#F6F1E8] pt-20 pb-12 px-5 sm:px-8 lg:px-12 border-t border-[#C8A45D]/35 overflow-hidden">
      {/* Subtle animated emerald leaf motif inspired by the official logo */}
      <motion.svg
        animate={
          reducedMotion
            ? {}
            : { rotate: [0, 3, -2, 0], scale: [1, 1.03, 1] }
        }
        transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -bottom-8 -right-8 w-52 h-52 opacity-15"
        aria-hidden="true"
      >
        <path
          d="M20 98 C25 46, 58 20, 102 18 C98 62, 74 96, 20 98 Z"
          fill="url(#footerLeafGrad)"
          stroke="#C8A45D"
          strokeWidth="1.8"
        />
        <path
          d="M22 96 C46 70, 70 46, 98 22"
          stroke="#E8D6AB"
          strokeWidth="1.4"
          fill="none"
        />
        <defs>
          <linearGradient id="footerLeafGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#092B24" />
            <stop offset="100%" stopColor="#4B8B3B" />
          </linearGradient>
        </defs>
      </motion.svg>

      <div className="relative z-10 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#C8A45D]/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <img
              src={BRAND_ASSETS.logoTransparent}
              alt="Mealzo Foods & Beverages"
              className="w-44 h-auto object-contain"
            />
            <p className="text-sm text-[#F6F1E8]/76 leading-relaxed max-w-sm">
              A food and beverage aggregator connecting corporate workplaces,
              events, and institutions with a curated network of trusted
              restaurants, cloud kitchens, caterers, bakeries, and beverage vendors.
            </p>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A45D]">
              Registered: {BRAND.registeredName}
            </p>
          </div>

          {/* Navigation & Journeys */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C8A45D] mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollTo(e, link.href)}
                      className="text-[#F6F1E8]/78 hover:text-[#E8D6AB] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C8A45D] mb-4">
                Enquiries
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToForm('organization')}
                    className="text-left text-[#F6F1E8]/78 hover:text-[#E8D6AB] transition-colors cursor-pointer"
                  >
                    Organization Enquiry
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToForm('partner')}
                    className="text-left text-[#F6F1E8]/78 hover:text-[#E8D6AB] transition-colors cursor-pointer"
                  >
                    Partner Registration
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3.5 text-sm">
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C8A45D] mb-4">
              Contact &amp; Footprint
            </p>
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-3 text-[#F6F1E8]/82 hover:text-[#E8D6AB]"
            >
              <Phone className="w-4 h-4 text-[#C8A45D] shrink-0" />
              <span>{BRAND.phone}</span>
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-3 text-[#F6F1E8]/82 hover:text-[#E8D6AB]"
            >
              <Mail className="w-4 h-4 text-[#C8A45D] shrink-0" />
              <span>{BRAND.email}</span>
            </a>
            <a
              href={BRAND.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-[#F6F1E8]/82 hover:text-[#E8D6AB]"
            >
              <Globe className="w-4 h-4 text-[#C8A45D] shrink-0" />
              <span>{BRAND.website}</span>
            </a>
            <div className="flex items-center gap-3 text-[#F6F1E8]/82">
              <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0" />
              <span>Operating Location: {BRAND.location}</span>
            </div>
            <div className="flex items-center gap-3 text-[#F6F1E8]/82">
              <Compass className="w-4 h-4 text-[#C8A45D] shrink-0" />
              <span>Service Area: {BRAND.serviceArea}</span>
            </div>
          </div>
        </div>

        {/* Bottom Statement & Compliance Note */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F6F1E8]/58">
          <p className="text-center md:text-left max-w-2xl">
            All partner kitchens and vendors are verified for applicable licenses,
            food safety standards, and quality benchmarks.
          </p>
          <p className="font-serif text-base sm:text-lg tracking-[0.14em] uppercase text-[#E8D6AB] shrink-0">
            {BRAND.closingStatement}
          </p>
        </div>
      </div>
    </footer>
  );
}
