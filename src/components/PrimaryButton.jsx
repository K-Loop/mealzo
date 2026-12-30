import { useRef } from 'react';
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery';

export default function PrimaryButton({
  children,
  variant = 'gold',
  href,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  ...rest
}) {
  const btnRef = useRef(null);
  const finePointer = useMediaQuery('(pointer: fine)');
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (!finePointer || reducedMotion || disabled || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    btnRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    btnRef.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const variants = {
    gold: 'bg-gradient-to-r from-[#C8A45D] via-[#E8D6AB] to-[#C8A45D] text-[#101211] border border-[#E8D6AB]/60 shadow-[0_10px_28px_rgba(200,164,93,0.22)] hover:shadow-[0_14px_34px_rgba(200,164,93,0.36)]',
    emerald:
      'bg-[#092B24] text-[#E8D6AB] border border-[#C8A45D]/50 hover:bg-[#0D3B31] hover:border-[#E8D6AB]',
    outline:
      'bg-[#101211]/75 backdrop-blur-md text-[#E8D6AB] border border-[#C8A45D]/65 hover:bg-[#C8A45D]/20 hover:border-[#E8D6AB]',
    ivoryOutline:
      'bg-transparent text-[#101211] border border-[#101211]/30 hover:bg-[#101211] hover:text-[#F6F1E8]',
  };

  const shared = `group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant] || variants.gold} ${className}`;

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={shared}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={shared}
      {...rest}
    >
      {children}
    </button>
  );
}
