import { useEffect, useRef, useState } from 'react';
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery';

export default function CustomCursor() {
  const hasFinePointer = useMediaQuery('(pointer: fine)');
  const reducedMotion = useReducedMotion();
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [cursorMode, setCursorMode] = useState('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasFinePointer || reducedMotion) {
      document.body.classList.remove('has-custom-cursor');
      return undefined;
    }

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target;
      if (target?.closest('[data-cursor="explore"]')) {
        setCursorMode('explore');
      } else if (target?.closest('a, button, [role="button"], input, select, textarea')) {
        setCursorMode('interactive');
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    const render = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [hasFinePointer, reducedMotion, visible]);

  if (!hasFinePointer || reducedMotion) return null;

  const isExplore = cursorMode === 'explore';
  const isInteractive = cursorMode === 'interactive';

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[90] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-200 flex items-center justify-center ${
          isExplore
            ? 'w-16 h-16 border-[#E8D6AB] bg-[#101211]/60 backdrop-blur-xs'
            : isInteractive
            ? 'w-10 h-10 border-[#E8D6AB]/90 bg-[#C8A45D]/10'
            : 'w-7 h-7 border-[#C8A45D]/55 bg-transparent'
        }`}
      >
        {isExplore && (
          <span className="text-[9px] tracking-[0.2em] uppercase text-[#E8D6AB] font-medium">
            View
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full bg-[#E8D6AB] transition-[width,height,opacity] duration-150 ${
          isExplore ? 'w-1 h-1 opacity-0' : isInteractive ? 'w-1.5 h-1.5 opacity-90' : 'w-1.5 h-1.5 opacity-85'
        }`}
      />
    </div>
  );
}
