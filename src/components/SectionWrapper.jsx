/**
 * Shared layout container for page sections below the Hero.
 * Individual elements inside each section use <Reveal> for staggered scroll animations.
 */
function SectionWrapper({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-6xl border-t border-border-subtle px-4 py-14 sm:px-6 sm:py-20 lg:px-8 ${className}`}
    >
      {children}
    </section>
  );
}

export default SectionWrapper;
