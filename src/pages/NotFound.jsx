import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { BRAND_ASSETS } from '../data/assets';
import PrimaryButton from '../components/PrimaryButton';
import { useReducedMotion } from '../hooks/useMediaQuery';

export default function NotFound({ onReturnHome }) {
  const reducedMotion = useReducedMotion();

  const handleReturn = () => {
    if (onReturnHome) {
      onReturnHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <main className="min-h-screen bg-[#101211] text-[#F6F1E8] flex flex-col items-center justify-center px-6 py-20 text-center relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(9,43,36,0.4),rgba(16,18,17,0.95)_70%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-xl flex flex-col items-center">
        <motion.div
          animate={reducedMotion ? {} : { y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
          className="w-28 h-28 rounded-full border border-[#C8A45D]/45 bg-[#171A18] flex items-center justify-center p-4 mb-8 shadow-[0_0_50px_rgba(200,164,93,0.2)]"
        >
          <img
            src={BRAND_ASSETS.emblemTransparent}
            alt="Mealzo Emblem"
            className="w-full h-full object-contain"
          />
        </motion.div>

        <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C8A45D] mb-4">
          404 • Off Menu
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-[#F6F1E8] leading-[1.08]">
          Looks Like This Dish Isn&apos;t on the Menu.
        </h1>

        <p className="mt-5 text-sm sm:text-base text-[#F6F1E8]/72 max-w-md leading-relaxed">
          The page you requested has moved or isn&apos;t plated here. Return to our
          main dining showcase to explore Mealzo&apos;s curated hospitality ecosystem.
        </p>

        <div className="mt-9">
          <PrimaryButton variant="gold" onClick={handleReturn}>
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </PrimaryButton>
        </div>
      </div>
    </main>
  );
}
