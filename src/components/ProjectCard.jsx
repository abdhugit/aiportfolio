import { FaGithub } from 'react-icons/fa';
import { FiCheck, FiExternalLink, FiStar } from 'react-icons/fi';
import { useState } from 'react';
import Button from './Button';

// Only treat http(s) links as clickable URLs so TODO placeholders or empty strings
// never render broken anchor tags.
function isRealUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

function ProjectCard({ project }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const hasGithub = isRealUrl(project.github);
  const hasLive = isRealUrl(project.live);

  function handleMouseMove(event) {
    if (
      window.matchMedia('(pointer: fine)').matches === false ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-yRatio * 10).toFixed(2)),
      rotateY: Number((xRatio * 10).toFixed(2)),
    });
    setGlow({
      x: Number((((event.clientX - rect.left) / rect.width) * 100).toFixed(2)),
      y: Number((((event.clientY - rect.top) / rect.height) * 100).toFixed(2)),
    });
  }

  function handleMouseLeave() {
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlow({ x: 50, y: 50 });
  }

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`project-card-3d group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-bg-secondary transition-[transform,box-shadow,border-color] duration-300 ${
        project.featured
          ? 'border-accent/50 shadow-lg shadow-accent/5 hover:border-accent hover:shadow-accent/15'
          : 'border-border-subtle hover:border-accent/50 hover:shadow-black/30'
      }`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(${tilt.rotateX || tilt.rotateY ? 12 : 0}px)`,
        transformStyle: 'preserve-3d',
        '--pointer-x': `${glow.x}%`,
        '--pointer-y': `${glow.y}%`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle at var(--pointer-x) var(--pointer-y), rgba(34,211,238,0.16), transparent 28%)',
        }}
      />

      {/* Thumbnail */}
      <div
        className="relative z-10 overflow-hidden rounded-t-2xl border-b border-border-subtle bg-bg-primary"
        style={{ transform: 'translateZ(28px)', transformStyle: 'preserve-3d' }}
      >
        {project.images?.length ? (
          <div className="grid aspect-video grid-cols-2 grid-rows-2 gap-1 bg-bg-primary">
            {project.images.slice(0, 4).map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`${project.title} screenshot ${index + 1}`}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                loading="lazy"
              />
            ))}
          </div>
        ) : (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            loading="lazy"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="absolute inset-x-0 bottom-3 flex translate-y-3 items-center justify-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          {hasLive ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-bg-primary/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md"
            >
              Open live project
              <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : hasGithub ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-bg-primary/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md"
            >
              View source
              <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        {/* Category & Featured badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-border-subtle bg-bg-primary/90 px-2.5 py-1 text-xs font-medium text-text-secondary backdrop-blur-sm">
            {project.category}
          </span>

          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-accent-secondary/40 bg-bg-primary/90 px-2.5 py-1 text-xs font-medium text-accent-secondary backdrop-blur-sm">
              <FiStar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Featured</span>
            </span>
          )}
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="font-heading text-xl font-bold text-text-primary">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {project.summary}
        </p>

        {/* Tech stack tags */}
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border-subtle bg-bg-tertiary px-2.5 py-1 text-xs font-medium text-text-primary"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Key features */}
        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Key Features
          </h4>
          <ul className="mt-2 space-y-1.5 text-sm text-text-secondary">
            {project.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <FiCheck
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-accent-secondary"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Role & Key Takeaway */}
        <dl className="mt-5 space-y-2 rounded-xl border border-border-subtle bg-bg-primary/50 p-3.5 text-xs sm:text-sm">
          <div>
            <dt className="inline font-semibold text-text-primary">Role: </dt>
            <dd className="inline text-text-secondary">{project.role}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-text-primary">
              Learned:{' '}
            </dt>
            <dd className="inline text-text-secondary">{project.learned}</dd>
          </div>
        </dl>

        {/* Action links (Live button hidden automatically when missing) */}
        {(hasGithub || hasLive || project.github) && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-4">
            {hasGithub ? (
              <Button
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                <span>Source Code</span>
              </Button>
            ) : (
              project.github && (
                <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-border-subtle px-3 py-2 text-xs text-text-muted">
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  <span>{project.github}</span>
                </span>
              )
            )}

            {hasLive && (
              <Button
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <span>Live Demo</span>
                <FiExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
