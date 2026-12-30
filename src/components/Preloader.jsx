import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND_ASSETS } from '../data/assets';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const start = Date.now();
    const duration = 750;
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed >= duration) {
        clearInterval(interval);
        setExiting(true);
        onCompleteRef.current?.();
        setTimeout(() => setUnmounted(true), 450);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  if (unmounted) return null;

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#101211] flex flex-col items-center justify-center px-6 transition-opacity duration-500 ease-out pointer-events-none ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
      aria-label="Loading Mealzo experience"
    >
      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg
          className="absolute inset-0 w-full h-full -rotate-90"
          viewBox="0 0 132 132"
          aria-hidden="true"
        >
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke="rgba(200, 164, 93, 0.14)"
            strokeWidth="1.5"
          />
          <circle
            cx="66"
            cy="66"
            r={radius}
            fill="none"
            stroke="url(#mealzoGoldArc)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
          <defs>
            <linearGradient id="mealzoGoldArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C8A45D" />
              <stop offset="50%" stopColor="#E8D6AB" />
              <stop offset="100%" stopColor="#E87525" />
            </linearGradient>
          </defs>
        </svg>

        <motion.img
          src={BRAND_ASSETS.emblemTransparent}
          alt="Mealzo Official Emblem"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-20 h-20 object-contain drop-shadow-[0_0_24px_rgba(200,164,93,0.3)]"
        />
      </div>

      <div className="mt-8 text-center">
        <p className="font-serif text-xl tracking-[0.22em] text-[#E8D6AB] uppercase">
          Mealzo
        </p>
        <p className="mt-1 text-[10px] tracking-[0.34em] text-[#C8A45D]/80 uppercase">
          Foods &amp; Beverages
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <div className="w-28 h-[1px] bg-[#C8A45D]/20 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#C8A45D] to-[#E8D6AB] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[11px] font-medium tabular-nums text-[#E8D6AB]/75">
            {String(progress).padStart(2, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
