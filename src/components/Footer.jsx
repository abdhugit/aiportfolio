import { FiArrowUp } from 'react-icons/fi';
import { SITE_INFO } from '../data/navigation';
import SocialLinks from './SocialLinks';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        {/* Copyright */}
        <p className="text-sm text-text-secondary text-center sm:text-left">
          &copy; {currentYear} {SITE_INFO.name}. Built with React &amp; Tailwind CSS.
        </p>

        {/* Social links & Back to top */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <SocialLinks />

          <span aria-hidden="true" className="h-4 w-px bg-border-subtle" />

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-bg-tertiary hover:text-accent-secondary transition-colors"
          >
            <span>Back to top</span>
            <FiArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
