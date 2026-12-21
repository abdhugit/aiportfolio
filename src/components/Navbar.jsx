import { useEffect, useRef, useState } from 'react';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { NAV_LINKS, SITE_INFO } from '../data/navigation';
import Button from './Button';
import SocialLinks from './SocialLinks';

function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuButtonRef = useRef(null);

  // Track which section is currently in the upper-middle band of the viewport
  useEffect(() => {
    const sectionElements = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter(Boolean);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        // Trigger when a section enters the band 25%–55% down from the top
        rootMargin: '-25% 0px -55% 0px',
        threshold: 0,
      }
    );

    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Track page scroll for glass elevation and subtle top progress indicator
  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setIsScrolled(scrollTop > 16);
      setScrollProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu with Escape and return focus to the toggle button
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  function handleNavClick(sectionId) {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 lg:px-8">
      {/* Keyboard-only skip link for fast navigation past the header */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Floating glass navbar bar */}
      <nav
        aria-label="Primary navigation"
        className={`relative mx-auto flex h-14 sm:h-15 max-w-6xl items-center justify-between gap-3 overflow-hidden rounded-2xl border px-3.5 sm:px-5 transition-all duration-300 backdrop-blur-xl ${
          isScrolled
            ? 'border-border-subtle bg-bg-secondary/85 shadow-xl shadow-black/40'
            : 'border-border-subtle/60 bg-bg-secondary/55 shadow-md shadow-black/20'
        }`}
      >
        {/* Brand / Monogram Logo */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg py-1 pr-1"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-bg-tertiary font-heading text-xs font-bold text-text-primary transition-colors group-hover:border-accent-secondary/60"
          >
            A<span className="text-accent-secondary">A</span>
          </span>
          <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-text-primary transition-colors group-hover:text-accent-secondary">
            {SITE_INFO.name}
          </span>
        </a>

        {/* Desktop segmented pill navigation */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-border-subtle/80 bg-bg-primary/65 p-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-bg-tertiary text-accent-secondary shadow-sm ring-1 ring-accent-secondary/25'
                      : 'text-text-secondary hover:bg-bg-tertiary/50 hover:text-text-primary'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent-secondary"
                    />
                  )}
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop social icons + Download Resume CTA */}
        <div className="hidden lg:flex items-center gap-2">
          <SocialLinks itemClassName="hover:text-accent-secondary" />

          <span
            aria-hidden="true"
            className="mx-1 h-5 w-px bg-border-subtle"
          />

          <Button
            href={SITE_INFO.resumeUrl}
            download="Abdulla-Anas-Resume.pdf"
            variant="primary"
            className="rounded-xl px-4 py-2 text-sm shadow-md shadow-accent/20"
          >
            <FiDownload className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </Button>
        </div>

        {/* Mobile menu toggle button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-border-subtle bg-bg-primary/60 p-2 text-text-primary hover:border-accent hover:text-accent-secondary transition-colors cursor-pointer"
        >
          {isMenuOpen ? (
            <FiX className="h-5 w-5" aria-hidden="true" />
          ) : (
            <FiMenu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        {/* Subtle scroll progress bar along the bottom edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-accent via-accent-secondary to-accent"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </nav>

      {/* Mobile floating dropdown menu (mounted only when open so closed links aren't tabbable) */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden mx-auto mt-2 max-w-6xl rounded-2xl border border-border-subtle bg-bg-secondary/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl animate-fade-in-up"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => handleNavClick(link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-bg-tertiary text-accent-secondary ring-1 ring-accent-secondary/25'
                        : 'text-text-secondary hover:bg-bg-tertiary/60 hover:text-text-primary'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-accent-secondary"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
            <SocialLinks itemClassName="border border-border-subtle bg-bg-primary/50 p-2.5" />

            <Button
              href={SITE_INFO.resumeUrl}
              download="Abdulla-Anas-Resume.pdf"
              variant="primary"
              className="rounded-xl"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiDownload className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
