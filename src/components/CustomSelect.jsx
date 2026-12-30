import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

export default function CustomSelect({
  id,
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  error,
}) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(() =>
    Math.max(0, options.indexOf(value))
  );
  const wrapRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) {
        setHighlighted(Math.max(0, options.indexOf(value)));
        setOpen(true);
      } else if (options[highlighted] !== undefined) {
        onChange(options[highlighted]);
        setOpen(false);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setHighlighted((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setHighlighted((prev) => (prev - 1 + options.length) % options.length);
      }
    }
  };

  return (
    <div ref={wrapRef} className="relative">
      {label && (
        <label
          htmlFor={id}
          className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E8D6AB]/85 mb-2"
        >
          {label}
        </label>
      )}

      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="listbox"
        aria-invalid={Boolean(error)}
        onClick={() => {
          setHighlighted(Math.max(0, options.indexOf(value)));
          setOpen((prev) => !prev);
        }}
        onKeyDown={handleKeyDown}
        className={`w-full rounded-xl bg-[#101211]/75 border px-4 py-3 text-sm text-left flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer focus:outline-none ${
          open
            ? 'border-[#E8D6AB] ring-1 ring-[#E8D6AB]/50 text-[#F6F1E8]'
            : 'border-[#C8A45D]/28 hover:border-[#C8A45D]/65 text-[#F6F1E8]'
        }`}
      >
        <span className={value ? 'truncate text-[#F6F1E8]' : 'truncate text-[#F6F1E8]/45'}>
          {value || placeholder}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#C8A45D] shrink-0"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 z-40 mt-1 rounded-xl border border-[#C8A45D]/45 bg-[#121514]/98 backdrop-blur-xl shadow-[0_22px_50px_rgba(0,0,0,0.65)] py-1.5 max-h-64 overflow-y-auto origin-top"
          >
            {options.map((opt, idx) => {
              const isSelected = opt === value;
              const isFocused = idx === highlighted;
              return (
                <li
                  key={opt}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlighted(idx)}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`px-4 py-2.5 text-sm flex items-center justify-between gap-3 cursor-pointer transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#092B24] text-[#E8D6AB] font-medium'
                      : isFocused
                      ? 'bg-[#C8A45D]/14 text-[#F6F1E8]'
                      : 'text-[#F6F1E8]/80 hover:bg-[#C8A45D]/10'
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-1.5 text-xs text-[#E87525] font-medium">{error}</p>
      )}
    </div>
  );
}
