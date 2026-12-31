import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SERVICES } from '../data/mealzoContent';
import { BRAND_ASSETS } from '../data/assets';
import { useReducedMotion } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

const TONE_STYLES = {
  dark: {
    wrap: 'bg-[#101211] text-[#F6F1E8] border-[#C8A45D]/18',
    eyebrow: 'text-[#C8A45D]',
    desc: 'text-[#F6F1E8]/75',
    feature: 'text-[#F6F1E8]/85',
    number: 'text-[#C8A45D]/20',
  },
  emerald: {
    wrap: 'bg-[#092B24] text-[#F6F1E8] border-[#C8A45D]/28',
    eyebrow: 'text-[#E8D6AB]',
    desc: 'text-[#F6F1E8]/80',
    feature: 'text-[#F6F1E8]/90',
    number: 'text-[#E8D6AB]/18',
  },
  ivory: {
    wrap: 'bg-[#F6F1E8] text-[#101211] border-[#C8A45D]/35',
    eyebrow: 'text-[#8F6C2B]',
    desc: 'text-[#171A18]/78',
    feature: 'text-[#101211]/88',
    number: 'text-[#C8A45D]/28',
  },
};

export default function Services({ onSelectService }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray('.service-editorial-row');
      blocks.forEach((row, idx) => {
        const media = row.querySelector('.service-media-inner');
        const img = row.querySelector('.service-img');
        const copy = row.querySelectorAll('.service-stagger');
        const fromLeft = idx % 2 === 0;

        if (media) {
          gsap.fromTo(
            media,
            {
              x: fromLeft ? -48 : 48,
              clipPath: fromLeft ? 'inset(0% 18% 0% 0%)' : 'inset(0% 0% 0% 18%)',
              opacity: 0,
            },
            {
              x: 0,
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (copy.length) {
          gsap.fromTo(
            copy,
            { x: fromLeft ? 28 : -28, y: 14, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleEnquire = (serviceLabel) => {
    onSelectService?.(serviceLabel);
    const contact = document.getElementById('contact');
    if (contact) {
      if (window.__mealzoLenis) {
        window.__mealzoLenis.scrollTo(contact, { offset: -68, duration: 1.15 });
      } else {
        contact.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="services" ref={containerRef} className="bg-[#101211] overflow-x-clip">
      {/* Intro Header */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-16 sm:pt-32 sm:pb-20">
        <SectionHeading
          eyebrow="Our Core Services & Solutions"
          title="Five Bespoke Pillars of Corporate Hospitality."
          description="From everyday recurring workplace nutrition to multi-vendor executive summits — engineered as cohesive culinary experiences."
          tone="dark"
        />
      </div>

      {/* Alternating Editorial Service Experiences */}
      <div className="divide-y divide-[#C8A45D]/15">
        {SERVICES.map((svc, idx) => {
          const style = TONE_STYLES[svc.tone] || TONE_STYLES.dark;
          const reverse = idx % 2 === 1;
          const imgSrc = BRAND_ASSETS.services[idx];

          return (
            <article
              key={svc.slug}
              className={`service-editorial-row relative py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t ${style.wrap}`}
            >
              <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Image Column */}
                <div
                  className={`lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                  data-cursor="explore"
                >
                  <div className="service-media-inner relative overflow-hidden rounded-2xl border border-[#C8A45D]/30 shadow-[0_28px_70px_rgba(0,0,0,0.35)] aspect-[4/3]">
                    <img
                      src={imgSrc}
                      alt={`${svc.label} — ${svc.headline}`}
                      loading="lazy"
                      className="service-img w-full h-full object-cover will-change-transform"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101211]/65 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-5 left-5 px-3.5 py-1.5 rounded-full bg-[#101211]/80 backdrop-blur-md border border-[#C8A45D]/40 text-[10px] tracking-[0.24em] uppercase text-[#E8D6AB]">
                      Service {svc.number}
                    </span>
                  </div>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={`lg:col-span-5 relative ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <span
                    className={`service-stagger block font-serif text-6xl sm:text-7xl leading-none select-none mb-3 ${style.number}`}
                    aria-hidden="true"
                  >
                    {svc.number}
                  </span>

                  <p
                    className={`service-stagger text-[11px] font-semibold tracking-[0.28em] uppercase mb-3 ${style.eyebrow}`}
                  >
                    SERVICE {svc.number} — {svc.label}
                  </p>

                  <h3 className="service-stagger font-serif text-3xl sm:text-5xl font-medium leading-[1.08]">
                    {svc.headline}
                  </h3>

                  <p className={`service-stagger mt-5 text-base leading-relaxed ${style.desc}`}>
                    {svc.description}
                  </p>

                  <ul className="service-stagger mt-7 space-y-3 pt-6 border-t border-[#C8A45D]/25">
                    {svc.features.map((feat) => (
                      <li key={feat} className={`flex items-start gap-3 text-sm sm:text-base ${style.feature}`}>
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#C8A45D]/18 border border-[#C8A45D]/50 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#C8A45D]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-stagger mt-8">
                    <button
                      type="button"
                      onClick={() => handleEnquire(svc.label)}
                      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase border-b pb-1.5 transition-colors cursor-pointer ${
                        svc.tone === 'ivory'
                          ? 'text-[#101211] border-[#8F6C2B] hover:text-[#8F6C2B]'
                          : 'text-[#E8D6AB] border-[#C8A45D] hover:text-white'
                      }`}
                    >
                      Request Proposal
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
