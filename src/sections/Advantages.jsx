import { motion } from 'framer-motion';
import {
  UserCheck,
  UtensilsCrossed,
  ShieldCheck,
  Clock3,
  Handshake,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ADVANTAGES } from '../data/mealzoContent';

const ADVANTAGE_ICONS = [
  UserCheck,
  UtensilsCrossed,
  ShieldCheck,
  Clock3,
  Handshake,
];

export default function Advantages() {
  return (
    <section
      id="advantages"
      className="relative bg-[#092B24] text-[#F6F1E8] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Ambient gold radial glow */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(200,164,93,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(16,18,17,0.7),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C8A45D]/55 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="The Mealzo Advantage"
            title="Why Choose Mealzo?"
            description="More than just food. A smarter, simpler, and strictly vetted hospitality framework built for long-term organizational trust."
            align="center"
            tone="dark"
          />
        </motion.div>

        {/* Balanced 6-col architectural bento grid: 3 symmetrical cards on row 1, 2 wide flagship cards on row 2 (zero empty gap) */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {ADVANTAGES.map((adv, idx) => {
            const Icon = ADVANTAGE_ICONS[idx];
            const spanClass =
              idx < 3
                ? 'lg:col-span-2'
                : idx === 3
                ? 'lg:col-span-3'
                : 'md:col-span-2 lg:col-span-3';

            return (
              <motion.article
                key={adv.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-2xl border border-[#C8A45D]/30 bg-[#101211]/65 backdrop-blur-sm p-7 sm:p-8 transition-all duration-500 hover:border-[#E8D6AB] hover:bg-gradient-to-br hover:from-[#123930] hover:via-[#15241F] hover:to-[#221D13] hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${spanClass}`}
              >
                {/* Top animated champagne-gold light hairline on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E8D6AB] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="flex items-center justify-between mb-6">
                  <span className="w-12 h-12 rounded-full border border-[#C8A45D]/55 bg-[#092B24] text-[#E8D6AB] flex items-center justify-center shadow-[0_0_24px_rgba(200,164,93,0.18)] transition-all duration-400 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-[#C8A45D] group-hover:to-[#E8D6AB] group-hover:text-[#101211] group-hover:border-[#E8D6AB]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] tracking-[0.26em] text-[#C8A45D]/70 group-hover:text-[#E8D6AB] font-semibold transition-colors duration-300">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[#E8D6AB] group-hover:text-white tracking-[0.02em] transition-colors duration-300">
                  {adv.title}
                </h3>
                <p className="mt-3 text-sm text-[#F6F1E8]/76 group-hover:text-[#F6F1E8]/92 leading-relaxed transition-colors duration-300">
                  {adv.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
