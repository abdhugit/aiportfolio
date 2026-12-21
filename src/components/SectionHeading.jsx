/**
 * Reusable section heading with an indexed eyebrow label (e.g. "01 / ABOUT")
 * and a semantic h2 title.
 */
function SectionHeading({
  label,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignmentClasses =
    align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`section-heading-text flex flex-col gap-2 mb-10 sm:mb-12 ${alignmentClasses} ${className}`}>
      {label && (
        <span className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-accent-secondary">
          {label}
        </span>
      )}

      <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary">
        {title}
      </h2>

      {subtitle && (
        <p className="max-w-2xl text-sm sm:text-base text-text-secondary">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
