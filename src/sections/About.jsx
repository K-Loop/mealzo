import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Ecosystem from './Ecosystem';
import { BRAND_ASSETS } from '../data/assets';

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#F6F1E8] text-[#101211] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle gold architectural hairline */}
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C8A45D]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-[1320px] mx-auto">
        <SectionHeading
          eyebrow="About Mealzo"
          title="More Than Food. A Connected Dining Ecosystem."
          description="Mealzo is a food and beverage aggregator connecting corporate teams with a curated network of trusted restaurants, cloud kitchens, caterers and specialty food partners to deliver high-quality, diverse and reliable dining solutions."
          align="center"
          tone="ivory"
        />

        {/* Wide Editorial Kitchen & Hospitality Operation Photograph */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 relative overflow-hidden rounded-3xl border border-[#C8A45D]/45 shadow-[0_30px_80px_rgba(16,18,17,0.18)] aspect-[16/9] max-h-[540px] w-full group"
          data-cursor="explore"
        >
          <img
            src={BRAND_ASSETS.aboutOperation}
            alt="Professional chefs preparing fresh corporate gourmet dishes in a modern commercial kitchen"
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101211]/75 via-[#101211]/25 to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-[#F6F1E8]">
            <span className="px-4 py-1.5 rounded-full bg-[#101211]/80 backdrop-blur-md border border-[#C8A45D]/45 text-[10px] tracking-[0.24em] uppercase text-[#E8D6AB]">
              Curated Culinary Operations
            </span>
            <span className="text-xs sm:text-sm text-[#F6F1E8]/90 font-light">
              Vetted commercial kitchens • Fresh ingredients • Standardized hygiene
            </span>
          </div>
        </motion.div>

        <Ecosystem />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#C8A45D]/25 pt-10 text-center md:text-left">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#8F6C2B] font-semibold">
              01 / Single Orchestration
            </p>
            <p className="mt-2 text-sm text-[#171A18]/78 leading-relaxed">
              One dedicated relationship &amp; billing layer replacing fragmented vendor follow-ups.
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#8F6C2B] font-semibold">
              02 / Curated Supply
            </p>
            <p className="mt-2 text-sm text-[#171A18]/78 leading-relaxed">
              Every kitchen is vetted for licensing, culinary consistency, hygiene, and packaging discipline.
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#8F6C2B] font-semibold">
              03 / Built to Scale
            </p>
            <p className="mt-2 text-sm text-[#171A18]/78 leading-relaxed">
              Seamlessly adapts from 25-person executive boards to multi-thousand employee workplaces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
