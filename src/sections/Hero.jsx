import {
  FiArrowRight,
  FiCode,
  FiDownload,
  FiLayers,
  FiMail,
} from 'react-icons/fi';
import {
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
} from 'react-icons/si';
import Button from '../components/Button';
import { HERO_DATA } from '../data/hero';
import { SITE_INFO } from '../data/navigation';

function FloatingHeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="hero-visual relative mx-auto grid aspect-square w-full max-w-[300px] place-items-center sm:max-w-[380px] lg:max-w-[430px]"
      style={{ perspective: '1200px' }}
    >
      <div className="hero-backplate absolute inset-[12%] rounded-[2rem] border border-accent/20 bg-gradient-to-br from-accent/10 via-bg-secondary/20 to-accent-secondary/5 shadow-2xl shadow-accent/10" />
      <div className="hero-orbit hero-orbit-outer absolute inset-[5%] rounded-full border border-accent/20" />
      <div className="hero-orbit hero-orbit-inner absolute inset-[17%] rounded-full border border-dashed border-accent-secondary/20" />
      <div className="absolute inset-[18%] rounded-full bg-accent/15 blur-3xl" />

      <div className="hero-float-card relative z-10 w-[68%] rounded-3xl border border-white/10 bg-bg-secondary/90 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.5),0_0_45px_rgba(37,99,235,0.16)] backdrop-blur-xl sm:p-5">
        <div className="flex items-center justify-between border-b border-border-subtle pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[9px] text-text-muted sm:text-[10px]">
            developer.js
          </span>
        </div>

        <div className="py-5 font-mono text-[10px] leading-6 sm:py-7 sm:text-xs">
          <p className="text-text-muted">
            <span className="text-accent-secondary">const</span> developer = {'{'}
          </p>
          <p className="pl-3 text-text-secondary">
            name: <span className="text-emerald-300">'Abdulla Anas'</span>,
          </p>
          <p className="pl-3 text-text-secondary">
            focus: <span className="text-emerald-300">'Web Development'</span>,
          </p>
          <p className="pl-3 text-text-secondary">
            learning: <span className="text-emerald-300">'MERN Stack'</span>
          </p>
          <p className="text-text-muted">{'}'};</p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-accent/20 bg-bg-primary/70 px-3 py-2">
          <FiCode className="h-4 w-4 shrink-0 text-accent-secondary" />
          <span className="text-[10px] font-medium text-text-secondary sm:text-xs">
            Turning ideas into interfaces
          </span>
          <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary animate-pulse" />
        </div>
      </div>

      <div       className="hero-float-badge hero-float-badge-react absolute left-0 top-[17%] inline-flex items-center gap-2 rounded-2xl border border-border-subtle bg-bg-secondary/90 px-3 py-2 text-xs font-medium text-text-primary shadow-xl backdrop-blur-md sm:left-[2%] sm:px-4 sm:py-3">
        <SiReact className="h-4 w-4 text-sky-400 sm:h-5 sm:w-5" />
        <span>React</span>
      </div>
      <div className="hero-float-badge hero-float-badge-node absolute right-0 top-[31%] inline-flex items-center gap-2 rounded-2xl border border-border-subtle bg-bg-secondary/90 px-3 py-2 text-xs font-medium text-text-primary shadow-xl backdrop-blur-md sm:right-[-2%] sm:px-4 sm:py-3">
        <SiNodedotjs className="h-4 w-4 text-emerald-400 sm:h-5 sm:w-5" />
        <span>Node.js</span>
      </div>
      <div className="hero-float-badge hero-float-badge-js absolute bottom-[20%] left-[1%] inline-flex items-center gap-2 rounded-2xl border border-border-subtle bg-bg-secondary/90 px-3 py-2 text-xs font-medium text-text-primary shadow-xl backdrop-blur-md sm:left-0 sm:px-4 sm:py-3">
        <SiJavascript className="h-4 w-4 text-amber-300 sm:h-5 sm:w-5" />
        <span>JavaScript</span>
      </div>
      <div className="hero-float-badge hero-float-badge-data absolute bottom-[12%] right-[2%] inline-flex items-center gap-2 rounded-2xl border border-border-subtle bg-bg-secondary/90 px-3 py-2 text-xs font-medium text-text-primary shadow-xl backdrop-blur-md sm:right-[1%] sm:px-4 sm:py-3">
        <SiMongodb className="h-4 w-4 text-emerald-400 sm:h-5 sm:w-5" />
        <span>MongoDB</span>
      </div>

      <div className="absolute right-[18%] top-[8%] grid h-9 w-9 place-items-center rounded-xl border border-accent-secondary/20 bg-bg-secondary/80 text-accent-secondary shadow-lg sm:h-11 sm:w-11">
        <FiLayers className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center overflow-hidden px-3 py-5 sm:px-6 sm:py-8 lg:px-8"
    >
      <div className="hero-stage relative isolate grid w-full grid-cols-1 items-center gap-6 overflow-hidden rounded-[2rem] border border-border-subtle bg-bg-secondary/40 px-4 py-6 shadow-2xl shadow-black/20 sm:gap-8 sm:px-8 sm:py-9 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-10">
        <div aria-hidden="true" className="hero-stage-glow pointer-events-none absolute inset-0" />

        <div className="hero-copy-panel relative z-10 order-1 min-w-0 rounded-3xl border border-white/5 bg-bg-primary/55 p-5 backdrop-blur-sm sm:p-7 lg:col-span-7 lg:p-9">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-secondary/20 bg-accent-secondary/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-accent-secondary sm:text-sm animate-fade-in-up">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary animate-pulse" aria-hidden="true" />
            {HERO_DATA.greeting}
          </p>

          <h1 className="mt-5 font-heading text-[clamp(2.4rem,8vw,5rem)] font-bold leading-[1.02] tracking-tight text-transparent bg-gradient-to-br from-text-primary via-text-primary to-accent-secondary bg-clip-text animate-fade-in-up animate-delay-100">
            {HERO_DATA.name}
          </h1>

          <p className="mt-4 max-w-xl font-heading text-base font-semibold leading-snug text-text-secondary sm:text-xl animate-fade-in-up animate-delay-150">
            {HERO_DATA.role}
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base animate-fade-in-up animate-delay-200">
            {HERO_DATA.intro}
          </p>

          <div className="mt-5 animate-fade-in-up animate-delay-200">
            <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-border-subtle bg-bg-secondary px-3.5 py-1.5 text-xs font-medium text-text-primary sm:text-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-accent-secondary animate-pulse"
              />
              <span>{HERO_DATA.availability}</span>
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4 animate-fade-in-up animate-delay-300">
            <Button href="#projects" variant="primary" size="lg">
              <span>View Projects</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              href={SITE_INFO.resumeUrl}
              download="Abdulla-Anas-Resume.pdf"
              variant="outline"
              size="lg"
            >
              <FiDownload className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </Button>

            <Button href="#contact" variant="outline" size="lg">
              <FiMail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </Button>
          </div>
        </div>

        <div className="relative z-10 order-2 min-w-0 lg:col-span-5 animate-fade-in-up animate-delay-150">
          <FloatingHeroVisual />
        </div>
      </div>
    </section>
  );
}

export default Hero;
