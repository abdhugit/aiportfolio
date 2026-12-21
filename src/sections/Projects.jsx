import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SectionWrapper from '../components/SectionWrapper';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  PROJECTS_SECTION_META,
} from '../data/projects';

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <SectionWrapper id="projects">
      <Reveal>
        <SectionHeading
          label={PROJECTS_SECTION_META.label}
          title={PROJECTS_SECTION_META.title}
          subtitle={PROJECTS_SECTION_META.subtitle}
        />
      </Reveal>

      {/* Filter tabs: All / Web / Academic */}
      <Reveal delay={75}>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex w-full flex-wrap gap-2 sm:w-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((project) => project.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-300 sm:px-4 ${
                    isSelected
                      ? 'border-accent bg-accent text-white shadow-lg shadow-accent/20'
                      : 'border-border-subtle bg-bg-secondary text-text-secondary hover:-translate-y-0.5 hover:border-accent/50 hover:text-text-primary'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs ${
                      isSelected ? 'text-white/75' : 'text-text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-sm text-text-muted" aria-live="polite">
            Showing <span className="font-semibold text-text-primary">{filteredProjects.length}</span>{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
      </Reveal>

      {/* Responsive grid with staggered card reveals */}
      <div
        key={activeCategory}
        className="project-grid-3d grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
      >
        {filteredProjects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={(index % 2) * 100}
            variant="scale"
            className="h-full"
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Projects;
