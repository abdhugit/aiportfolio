import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SectionWrapper from '../components/SectionWrapper';
import { ABOUT_DATA } from '../data/about';
import { FiCode, FiMapPin, FiAward, FiBriefcase } from 'react-icons/fi';

function About() {
  const highlightIcons = [FiMapPin, FiAward, FiBriefcase, FiCode];

  return (
    <SectionWrapper id="about">
      <Reveal>
        <SectionHeading label={ABOUT_DATA.label} title={ABOUT_DATA.title} />
      </Reveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal
          delay={80}
          variant="scale"
          className="mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:col-span-5 lg:max-w-none"
        >
          <div className="about-profile-card group relative overflow-hidden rounded-3xl border border-border-subtle bg-bg-secondary p-5 shadow-2xl shadow-black/30 sm:p-6">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl"
            />
            <div className="relative text-center">
              <div className="relative mx-auto h-36 w-36 rounded-full border-2 border-accent/50 bg-bg-primary p-2 shadow-[0_16px_40px_rgba(37,99,235,0.18)] transition-transform duration-500 group-hover:scale-105 sm:h-40 sm:w-40">
                <div
                  aria-hidden="true"
                  className="absolute inset-[-7px] rounded-full border border-accent-secondary/20"
                />
                <img
                  src={ABOUT_DATA.profileImage.src}
                  alt={ABOUT_DATA.profileImage.alt}
                  className="h-full w-full rounded-full object-cover object-[center_28%]"
                />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-text-primary sm:text-2xl">
                {ABOUT_DATA.profileImage.caption}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-accent-secondary">
                Full-Stack Developer
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-2.5">
              {ABOUT_DATA.highlights.map((item, index) => {
                const Icon = highlightIcons[index];

                return (
                  <div
                    key={item.label}
                    className="flex min-h-[68px] items-center gap-3 rounded-xl border border-border-subtle bg-bg-primary/60 p-3 transition-all duration-300 hover:border-accent/40 hover:bg-bg-primary"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent-secondary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 text-left">
                      <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-text-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 font-heading text-xs font-semibold leading-snug text-text-primary sm:text-sm">
                        {item.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal delay={140} className="space-y-5">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-[1.85] text-text-secondary sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </SectionWrapper>
  );
}

export default About;
