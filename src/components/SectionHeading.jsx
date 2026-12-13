export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}) {
  const alignClasses =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto max-w-2xl';

  return (
    <div className={`flex flex-col ${alignClasses}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFD400] text-[#202124] mb-3.5 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D71920]" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight ${
          dark ? 'text-[#FFFFFF]' : 'text-[#202124]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-[#E5E7EB]' : 'text-[#5F6368]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
