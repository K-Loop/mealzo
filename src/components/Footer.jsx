import { motion } from 'framer-motion';
import { Phone, Mail, Globe, MapPin, Compass } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/mealzoContent';
import { BRAND_ASSETS } from '../data/assets';
import { useReducedMotion } from '../hooks/useMediaQuery';

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YoutubeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6z" />
    </svg>
  );
}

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

              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C8A45D] mt-7 mb-3">
                Socials
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Mealzo on Instagram (/mealzo)"
                  className="w-9 h-9 rounded-full border border-[#C8A45D]/40 bg-[#101211]/60 text-[#E8D6AB] flex items-center justify-center hover:border-[#E8D6AB] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>

                {BRAND.linkedInUrl ? (
                  <a
                    href={BRAND.linkedInUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Mealzo on LinkedIn"
                    className="w-9 h-9 rounded-full border border-[#C8A45D]/40 bg-[#101211]/60 text-[#E8D6AB] flex items-center justify-center hover:border-[#E8D6AB] transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                ) : (
                  <span
                    title="LinkedIn URL configurable via VITE_LINKEDIN_URL"
                    aria-label="LinkedIn (configurable)"
                    className="w-9 h-9 rounded-full border border-[#C8A45D]/20 bg-[#101211]/35 text-[#E8D6AB]/40 flex items-center justify-center"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </span>
                )}

                {BRAND.youtubeUrl ? (
                  <a
                    href={BRAND.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Mealzo on YouTube"
                    className="w-9 h-9 rounded-full border border-[#C8A45D]/40 bg-[#101211]/60 text-[#E8D6AB] flex items-center justify-center hover:border-[#E8D6AB] transition-colors"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                  </a>
                ) : (
                  <span
                    title="YouTube URL configurable via VITE_YOUTUBE_URL"
                    aria-label="YouTube (configurable)"
                    className="w-9 h-9 rounded-full border border-[#C8A45D]/20 bg-[#101211]/35 text-[#E8D6AB]/40 flex items-center justify-center"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#F6F1E8]/55 mt-2">
                Instagram: {BRAND.instagramHandle}
              </p>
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
