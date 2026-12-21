import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SectionWrapper from '../components/SectionWrapper';
import { SKILL_GROUPS, SKILLS_SECTION_META } from '../data/skills';

function Skills() {
  return (
    <SectionWrapper id="skills">
      <Reveal>
        <SectionHeading
          label={SKILLS_SECTION_META.label}
          title={SKILLS_SECTION_META.title}
          subtitle={SKILLS_SECTION_META.subtitle}
        />
      </Reveal>

      {/* Level legend so the visual distinction is immediately clear */}
      <Reveal delay={75}>
        <div className="mb-8 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-text-secondary">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded border border-border-subtle bg-bg-tertiary"
            />
            <span>Comfortable</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded border border-dashed border-accent-secondary/60 bg-bg-secondary"
            />
            <span>Actively Learning</span>
          </span>
        </div>
      </Reveal>

      {/* Skill groups reveal as they enter the viewport */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((group, index) => (
          <Reveal key={group.category} delay={80 + index * 90} variant="scale">
            <div className="h-full rounded-2xl border border-border-subtle bg-bg-secondary p-4 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40">
              <h3 className="font-heading text-lg font-semibold text-text-primary">
                {group.category}
              </h3>

              <ul className="skills-list mt-4 flex flex-wrap gap-3">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;
                  const isLearning = skill.level === 'learning';

                  return (
                    <li
                      key={skill.name}
                      className={`inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm transition-all duration-200 hover:-translate-y-0.5 ${
                        isLearning
                          ? 'border border-dashed border-accent-secondary/45 bg-bg-primary/60 text-text-secondary hover:border-accent-secondary/75'
                          : 'border border-border-subtle bg-bg-tertiary/70 text-text-primary hover:border-accent/50'
                      }`}
                    >
                      <Icon
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 ${
                          isLearning ? 'text-accent-secondary' : 'text-accent'
                        }`}
                      />
                      <span className="font-medium">{skill.name}</span>

                      {isLearning && (
                        <span className="rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-2 py-0.5 text-[11px] font-medium text-accent-secondary">
                          Learning
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Skills;
