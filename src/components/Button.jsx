import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-accent text-white hover:bg-accent-hover border border-transparent shadow-sm shadow-accent/20',
  outline:
    'bg-transparent text-text-primary border border-border-subtle hover:border-accent hover:text-accent-secondary',
};

const SIZE_CLASSES = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

/**
 * Reusable Button component supporting primary and outline variants.
 * - Pass `to` to render a React Router <Link> (internal route navigation).
 * - Pass `href` to render an <a> tag (anchor links like #projects or external URLs).
 * - Omit both to render a standard <button>.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  type = 'button',
  className = '',
  ...rest
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-secondary disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const combinedClasses = `${baseClasses} ${variantClass} ${sizeClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClasses} {...rest}>
      {children}
    </button>
  );
}

export default Button;
