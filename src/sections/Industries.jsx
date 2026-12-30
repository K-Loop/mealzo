import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { INDUSTRIES } from '../data/mealzoContent';
import { BRAND_ASSETS } from '../data/assets';
import { useReducedMotion } from '../hooks/useMediaQuery';

export default function Industries({ onEnquireIndustry }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  const handleEnquire = (industryTitle) => {
    onEnquireIndustry?.(industryTitle);
    const contact = document.getElementById('contact');
    if (contact) {
      if (window.__mealzoLenis) {
        window.__mealzoLenis.scrollTo(contact, { offset: -68, duration: 1.1 });
      } else {
        contact.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="industries"
      className="relative bg-[#F6F1E8] text-[#101211] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Food Solutions for Every Workplace."
            description="Tailored hospitality architecture designed for high-performing organizations, healthcare campuses, and landmark corporate events."
            tone="ivory"
          />
          <p className="text-xs tracking-[0.22em] uppercase text-[#8F6C2B] font-semibold shrink-0">
            Select a sector to explore
          </p>
        </div>

        {/* Desktop Expanding Cinematic Panels */}
        <div className="hidden lg:flex gap-4 h-[520px]">
          {INDUSTRIES.map((ind, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.div
                key={ind.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                data-cursor="explore"
                layout={!reducedMotion}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl overflow-hidden border cursor-pointer flex flex-col justify-end transition-colors duration-500 ${
                  isActive
                    ? 'flex-[2.2] border-[#C8A45D] shadow-[0_28px_65px_rgba(16,18,17,0.24)]'
                    : 'flex-1 border-[#C8A45D]/35 hover:border-[#C8A45D]'
                }`}
              >
                <img
                  src={BRAND_ASSETS.industries[idx]}
                  alt={ind.title}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#101211]/88 via-[#101211]/25 to-transparent'
                      : 'bg-gradient-to-t from-[#101211]/82 via-[#101211]/35 to-transparent'
                  }`}
                />

                <div className="relative z-10 p-7 text-[#F6F1E8]">
                  <span className="inline-block text-[10px] tracking-[0.26em] uppercase text-[#C8A45D] font-semibold mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl xl:text-3xl font-medium text-[#E8D6AB]">
                    {ind.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#F6F1E8]/85 font-medium">
                    {ind.summary}
                  </p>

                  {isActive && (
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="mt-4 pt-4 border-t border-[#C8A45D]/30"
                    >
                      <p className="text-sm text-[#F6F1E8]/76 leading-relaxed max-w-md">
                        {ind.detail}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEnquire(ind.title);
                        }}
                        className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E8D6AB] hover:text-white cursor-pointer"
                      >
                        Plan Dining Program
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D]" />
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Responsive Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {INDUSTRIES.map((ind, idx) => (
            <article
              key={ind.id}
              className="relative rounded-2xl overflow-hidden border border-[#C8A45D]/40 bg-[#101211] text-[#F6F1E8] min-h-[340px] flex flex-col justify-end p-6"
            >
              <img
                src={BRAND_ASSETS.industries[idx]}
                alt={ind.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101211]/95 via-[#101211]/55 to-transparent" />
              <div className="relative z-10">
                <span className="text-[10px] tracking-[0.24em] uppercase text-[#C8A45D]">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl text-[#E8D6AB] mt-1">{ind.title}</h3>
                <p className="text-sm text-[#F6F1E8]/85 mt-1 font-medium">{ind.summary}</p>
                <p className="text-xs text-[#F6F1E8]/72 mt-2 leading-relaxed">{ind.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
