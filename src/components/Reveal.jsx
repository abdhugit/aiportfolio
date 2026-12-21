import useScrollReveal from '../hooks/useScrollReveal';

const HIDDEN_STATE_CLASSES = {
  up: 'opacity-0 translate-y-3 blur-[2px] sm:translate-y-5 sm:blur-[3px]',
  scale: 'opacity-0 translate-y-3 scale-[0.99] blur-[2px] sm:translate-y-4 sm:scale-[0.98] sm:blur-[3px]',
};

const VISIBLE_STATE_CLASS = 'opacity-100 translate-y-0 scale-100 blur-0';

/**
 * Lightweight scroll-triggered reveal wrapper supporting staggered delays
 * and smooth deceleration easing, while respecting `prefers-reduced-motion`.
 */
function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}) {
  const { ref, isVisible } = useScrollReveal();
  const hiddenClass = HIDDEN_STATE_CLASSES[variant] || HIDDEN_STATE_CLASSES.up;

  return (
    <div
      ref={ref}
      data-reveal-visible={isVisible}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-stagger transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform,filter] ${
        isVisible ? VISIBLE_STATE_CLASS : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default Reveal;
