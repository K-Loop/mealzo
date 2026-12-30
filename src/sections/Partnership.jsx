import { motion } from 'framer-motion';
import { Building2, ChefHat, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';
import { BRAND_ASSETS } from '../data/assets';

export default function Partnership({ onChooseJourney }) {
  const triggerJourney = (type) => {
    onChooseJourney?.(type);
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
      id="partners"
      className="relative bg-[#101211] text-[#F6F1E8] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C8A45D]/18"
    >
      <div className="max-w-[1320px] mx-auto">
        <SectionHeading
          eyebrow="Partner With Mealzo"
          title="Let's Create Better Food Experiences Together."
          align="center"
          tone="dark"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* LEFT — FOR ORGANIZATIONS (shifts to warm champagne-gold & espresso luxury tone on hover) */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5 }}
            className="group relative rounded-3xl overflow-hidden border border-[#C8A45D]/35 bg-[#171A18] min-h-[430px] flex flex-col justify-between p-8 sm:p-10 transition-all duration-500 hover:border-[#E8D6AB] hover:shadow-[0_28px_70px_rgba(200,164,93,0.22)]"
          >
            <img
              src={BRAND_ASSETS.partnership.organizations}
              alt="Corporate workplace dining environment"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101211]/95 via-[#101211]/48 to-transparent transition-opacity duration-500 group-hover:opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#2B2110]/85 via-[#1A140B]/70 to-[#C8A45D]/32 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101211]/80 border border-[#C8A45D]/40 text-[10px] tracking-[0.24em] uppercase text-[#E8D6AB] transition-colors duration-300 group-hover:bg-[#C8A45D] group-hover:text-[#101211] group-hover:border-[#E8D6AB]">
                <Building2 className="w-3.5 h-3.5 text-[#C8A45D] transition-colors group-hover:text-[#101211]" />
                For Organizations
              </span>
              <span className="text-xs tracking-[0.22em] text-[#C8A45D]/75 group-hover:text-[#E8D6AB] uppercase transition-colors">
                Clients
              </span>
            </div>

            <div className="relative z-10 mt-16">
              <h3 className="font-serif text-3xl sm:text-4xl text-[#F6F1E8] group-hover:text-[#E8D6AB] leading-[1.1] transition-colors duration-300">
                Bring Better Food to Your Workplace.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#F6F1E8]/80 group-hover:text-[#F6F1E8]/95 max-w-md leading-relaxed transition-colors duration-300">
                Streamline your office dining and event hospitality with Mealzo.
              </p>

              <div className="mt-7">
                <PrimaryButton
                  variant="gold"
                  onClick={() => triggerJourney('organization')}
                >
                  GET IN TOUCH
                  <ArrowRight className="w-3.5 h-3.5" />
                </PrimaryButton>
              </div>
            </div>
          </motion.article>

          {/* RIGHT — FOR KITCHENS & CATERERS (holds rich deep emerald green color steadily & deepens on hover) */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5 }}
            className="group relative rounded-3xl overflow-hidden border border-[#C8A45D]/40 bg-[#092B24] min-h-[430px] flex flex-col justify-between p-8 sm:p-10 transition-all duration-500 hover:border-[#E8D6AB] hover:shadow-[0_28px_70px_rgba(9,43,36,0.65)]"
          >
            <img
              src={BRAND_ASSETS.partnership.partners}
              alt="Curated culinary partner kitchen environment"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-luminosity transition-all duration-700 group-hover:scale-105 group-hover:opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06221C]/96 via-[#092B24]/82 to-[#092B24]/58 transition-all duration-500 group-hover:from-[#07332A]/95 group-hover:via-[#0B3D32]/78 group-hover:to-[#0E4A3D]/55" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#092B24]/90 border border-[#C8A45D]/50 text-[10px] tracking-[0.24em] uppercase text-[#E8D6AB] transition-colors duration-300 group-hover:bg-[#E8D6AB] group-hover:text-[#092B24]">
                <ChefHat className="w-3.5 h-3.5 text-[#C8A45D] group-hover:text-[#092B24]" />
                For Kitchens &amp; Caterers
              </span>
              <span className="text-xs tracking-[0.22em] text-[#E8D6AB]/80 uppercase">
                Vendors
              </span>
            </div>

            <div className="relative z-10 mt-16">
              <h3 className="font-serif text-3xl sm:text-4xl text-[#F6F1E8] leading-[1.1]">
                Grow Your Reach With Mealzo.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#F6F1E8]/86 max-w-md leading-relaxed">
                Join our curated partner network and connect with corporate food requirements.
              </p>

              <div className="mt-7">
                <PrimaryButton
                  variant="emerald"
                  onClick={() => triggerJourney('partner')}
                >
                  BECOME A PARTNER
                  <ArrowRight className="w-3.5 h-3.5" />
                </PrimaryButton>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
