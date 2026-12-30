export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
}) {
  const isIvory = tone === 'ivory';
  const alignClasses =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-[1px] w-7 bg-[#C8A45D]" aria-hidden="true" />
          <span
            className={`text-[11px] font-semibold tracking-[0.28em] uppercase ${
              isIvory ? 'text-[#8F6C2B]' : 'text-[#C8A45D]'
            }`}
          >
            {eyebrow}
          </span>
          {align === 'center' && (
            <span className="h-[1px] w-7 bg-[#C8A45D]" aria-hidden="true" />
          )}
        </div>
      )}

      <h2
        className={`font-serif font-medium text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-[-0.015em] ${
          isIvory ? 'text-[#101211]' : 'text-[#F6F1E8]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed max-w-2xl ${
            isIvory ? 'text-[#171A18]/78' : 'text-[#F6F1E8]/74'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
