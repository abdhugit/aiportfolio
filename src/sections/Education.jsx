import { FiCalendar, FiMapPin } from 'react-icons/fi';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SectionWrapper from '../components/SectionWrapper';
import { EDUCATION_ITEMS, EDUCATION_SECTION_META } from '../data/education';

function Education() {
  return (
    <SectionWrapper id="education">
      <Reveal>
        <SectionHeading
          label={EDUCATION_SECTION_META.label}
          title={EDUCATION_SECTION_META.title}
          subtitle={EDUCATION_SECTION_META.subtitle}
        />
      </Reveal>

      {/* Vertical timeline with staggered entry reveals */}
      <ol className="relative ml-3 space-y-8 border-l border-border-subtle pl-6 sm:ml-4 sm:pl-8">
        {EDUCATION_ITEMS.map((item, index) => (
          <li key={item.id} className="group relative">
            {/* Timeline marker dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-accent-secondary bg-bg-primary transition-transform duration-200 group-hover:scale-125 group-hover:bg-accent-secondary sm:-left-[39px]"
            />

            <Reveal delay={80 + index * 110}>
              <article className="rounded-2xl border border-border-subtle bg-bg-secondary p-4 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-medium text-accent-secondary">
                      {item.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-text-muted sm:text-right">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-text-secondary">
                    {item.highlights.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}

export default Education;
