import { useState } from 'react';
import { FiArrowUpRight, FiMail, FiPhone, FiSend } from 'react-icons/fi';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SectionWrapper from '../components/SectionWrapper';
import { SOCIAL_ICONS } from '../components/SocialLinks';
import { CONTACT_DATA } from '../data/contact';

function isValidEmailAddress(value) {
  return (
    typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  const hasRealEmail = isValidEmailAddress(CONTACT_DATA.email);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  /*
    Currently opens the visitor's email client using `mailto:` (no backend needed).

    HOW TO UPGRADE LATER WITHOUT CHANGING THE LAYOUT:
    - Formspree: Make `handleSubmit` async and POST JSON to
      `https://formspree.io/f/<your-form-id>` with `fetch()`, then show a
      success/error message in `statusMessage`.
    - EmailJS: Call `emailjs.send(serviceId, templateId, formState, publicKey)`
      inside `handleSubmit` and update `statusMessage` on resolve/reject.
  */
  function handleSubmit(event) {
    event.preventDefault();

    if (!hasRealEmail) {
      setStatusMessage(
        'TODO: Replace the placeholder email in src/data/contact.js to activate mailto sending.'
      );
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );

    window.location.href = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Opening your email client with your message...');
  }

  return (
    <SectionWrapper id="contact">
      <Reveal>
        <SectionHeading
          label={CONTACT_DATA.label}
          title={CONTACT_DATA.title}
          subtitle={CONTACT_DATA.subtitle}
        />
      </Reveal>

      {/* Open to work banner */}
      <Reveal delay={75}>
        <p className="mb-8 inline-flex max-w-full items-center gap-2.5 rounded-full border border-border-subtle bg-bg-secondary px-4 py-2 text-xs sm:text-sm font-medium text-text-primary">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-accent-secondary animate-pulse"
          />
          <span>{CONTACT_DATA.openToWork}</span>
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left column: Staggered Email, LinkedIn, GitHub cards */}
        <div className="lg:col-span-5 space-y-4">
          <Reveal delay={90} variant="scale">
            {hasRealEmail ? (
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-secondary p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-tertiary text-accent">
                    <FiMail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                      Email
                    </p>
                    <p className="truncate font-heading text-sm sm:text-base font-semibold text-text-primary group-hover:text-accent-secondary transition-colors">
                      {CONTACT_DATA.email}
                    </p>
                  </div>
                </div>
                <FiArrowUpRight
                  className="h-5 w-5 shrink-0 text-text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <div className="flex items-center gap-4 rounded-2xl border border-dashed border-border-subtle bg-bg-secondary p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-tertiary text-accent">
                  <FiMail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                    Email
                  </p>
                  <p className="truncate font-heading text-sm sm:text-base font-semibold text-text-secondary">
                    {CONTACT_DATA.email}
                  </p>
                </div>
              </div>
            )}
          </Reveal>

          <Reveal delay={150} variant="scale">
            <a
              href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-secondary p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-tertiary text-accent">
                  <FiPhone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                    Phone
                  </p>
                  <p className="font-heading text-sm font-semibold text-text-primary transition-colors group-hover:text-accent-secondary sm:text-base">
                    {CONTACT_DATA.phone}
                  </p>
                </div>
              </div>
              <FiArrowUpRight
                className="h-5 w-5 shrink-0 text-text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          {CONTACT_DATA.socialLinks.map((social, index) => {
            const Icon = SOCIAL_ICONS[social.id];
            return (
              <Reveal key={social.id} delay={230 + index * 80} variant="scale">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-secondary p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bg-tertiary text-accent">
                      {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                        {social.label}
                      </p>
                      <p className="truncate font-heading text-sm sm:text-base font-semibold text-text-primary group-hover:text-accent-secondary transition-colors">
                        {social.href.replace(/^https?:\/\/(www\.)?/, '')}
                      </p>
                    </div>
                  </div>
                  <FiArrowUpRight
                    className="h-5 w-5 shrink-0 text-text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            );
          })}
        </div>

        {/* Right column: Simple mailto contact form (upgradeable to Formspree / EmailJS) */}
        <Reveal delay={140} variant="scale" className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-text-primary"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-text-primary"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-text-primary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formState.message}
                onChange={handleChange}
                placeholder="Write a short message..."
                className="mt-2 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button type="submit" variant="primary" size="lg">
                <FiSend className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </Button>

              <p className="text-xs text-text-muted">
                Uses your default mail app (upgradeable to Formspree / EmailJS).
              </p>
            </div>

            {statusMessage && (
              <p
                role="status"
                className="rounded-lg border border-border-subtle bg-bg-primary px-4 py-2.5 text-xs sm:text-sm text-accent-secondary"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}

export default Contact;
