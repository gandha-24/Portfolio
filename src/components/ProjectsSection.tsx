import { lazy, memo, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  IconArrowRight,
  IconCpu,
  IconCube,
  IconDrone,
  IconSun,
  IconTemperature,
} from '@tabler/icons-react';
import bottleCutawayImg from '../assets/optimized/bottle.webp';
import solarAgarbatiImg from '../assets/optimized/solar-agarbati.webp';
import dronePhoto from '../../Project/drone.jpeg';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/projectsData';
import { LocalLlmStoryboard } from './projects/LocalLlmStoryboard';

const LazyProjectDetailModal = lazy(() =>
  import('./projects/ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal }))
);

gsap.registerPlugin(ScrollTrigger);

const PROJECT_ICONS: Record<string, typeof IconTemperature> = {
  'smart-temperature-bottle': IconTemperature,
  'agronova-solar-dryer': IconSun,
  'agricultural-drone-concept': IconDrone,
  'local-llm-experimentation': IconCpu,
  'immersive-3d-websites': IconCube,
};

const ACCENT_STYLES = {
  cyan: {
    cardBorder: 'border-indigo-400/20 hover:border-cyan-400/40',
    numberBadge: 'border-cyan-400/35 bg-cyan-400/10 text-cyan-300',
    categoryText: 'text-cyan-300/90',
    button:
      'border-cyan-400/40 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20 hover:border-cyan-300/70',
  },
  amber: {
    cardBorder: 'border-indigo-400/20 hover:border-sky-400/40',
    numberBadge: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    categoryText: 'text-amber-300/90',
    button:
      'border-amber-400/40 bg-amber-400/10 text-amber-200 hover:bg-amber-400/20 hover:border-amber-300/70',
  },
  emerald: {
    cardBorder: 'border-indigo-400/20 hover:border-emerald-400/40',
    numberBadge: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
    categoryText: 'text-emerald-300/90',
    button:
      'border-emerald-400/40 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/20 hover:border-emerald-300/70',
  },
  sky: {
    cardBorder: 'border-indigo-400/20 hover:border-sky-400/40',
    numberBadge: 'border-sky-400/35 bg-sky-400/10 text-sky-300',
    categoryText: 'text-sky-300/90',
    button:
      'border-sky-400/40 bg-sky-400/10 text-sky-200 hover:bg-sky-400/20 hover:border-sky-300/70',
  },
  magenta: {
    cardBorder: 'border-purple-400/22 hover:border-rose-400/40',
    numberBadge: 'border-purple-400/35 bg-purple-400/12 text-purple-300',
    categoryText: 'text-rose-300/90',
    button:
      'border-rose-400/40 bg-rose-400/10 text-rose-200 hover:bg-rose-400/20 hover:border-rose-300/70',
  },
} as const;

interface ImageAssetSpec {
  src: string;
  alt: string;
  fit: 'cover' | 'contain';
  backdropClass: string;
}

const PROJECT_IMAGES: Record<string, ImageAssetSpec> = {
  'smart-temperature-bottle': {
    src: bottleCutawayImg,
    alt: 'Smart Temperature-Controlled Bottle internal cutaway showing stainless tank, DS18B20 probe, TEC1-12715 Peltier, heatsink fan, ESP32, IBT-2 and LiFePO4 cells',
    fit: 'contain',
    backdropClass: 'bg-[#0b0d12]',
  },
  'agronova-solar-dryer': {
    src: solarAgarbatiImg,
    alt: 'AgroNova+ Solar Agarbatti Drying and Packaging System showing multi-tier heated chamber, DC fans, heating tube and automated packaging unit',
    fit: 'cover',
    backdropClass: 'bg-[#091524]',
  },
  'agricultural-drone-concept': {
    src: dronePhoto,
    alt: 'Custom agricultural drone hardware prototype with onboard power regulation, charging module and ultrasonic/sensor assembly',
    fit: 'contain',
    backdropClass: 'bg-[#07111f]',
  },
};

function ProjectMediaPanel({ project }: { project: ProjectItem }) {
  const asset = PROJECT_IMAGES[project.id];

  if (asset) {
    return (
      <div
        className={`group/media relative h-[280px] sm:h-[320px] lg:h-[350px] w-full overflow-hidden rounded-2xl border border-white/10 ${asset.backdropClass}`}
      >
        <img
          src={asset.src}
          alt={asset.alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={`h-full w-full select-none transition-transform duration-500 ease-out motion-reduce:transition-none group-hover/media:scale-[1.04] ${
            asset.fit === 'cover' ? 'object-cover' : 'object-contain p-2'
          }`}
        />
      </div>
    );
  }

  if (project.id === 'local-llm-experimentation') {
    return (
      <div className="transition-transform duration-500 ease-out motion-reduce:transition-none hover:scale-[1.015]">
        <LocalLlmStoryboard scenes={project.storyboardScenes} />
      </div>
    );
  }

  return null;
}

const ProjectCard = memo(function ProjectCard({
  project,
  index,
  onExplore,
}: {
  project: ProjectItem;
  index: number;
  onExplore: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const style = ACCENT_STYLES[project.accent];
  const IconComp = PROJECT_ICONS[project.id] ?? IconCube;

  // Alternating alignment: 01 Text Left / Image Right, 02 Image Left / Text Right, 03 Text Left / Image Right, etc.
  const isTextLeft = index % 2 === 0;
  const hasVisual =
    Boolean(PROJECT_IMAGES[project.id]) || project.id === 'local-llm-experimentation';

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={cardRef}
      aria-labelledby={`project-heading-${project.id}`}
      className={`rounded-3xl border bg-[#060f22]/90 backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-[0_24px_64px_rgba(0,6,20,0.68)] transition-colors duration-300 ${style.cardBorder}`}
    >
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-10">
        {/* Project Visual Column (~42% width on tablet/desktop when present) */}
        {hasVisual && (
          <div
            className={`md:col-span-5 ${
              isTextLeft ? 'md:order-2' : 'md:order-1'
            }`}
          >
            <ProjectMediaPanel project={project} />
          </div>
        )}

        {/* Project Explanation Column (~58% width, or 100% when no visual applies) */}
        <div
          className={`${
            hasVisual
              ? `md:col-span-7 ${isTextLeft ? 'md:order-1' : 'md:order-2'}`
              : 'md:col-span-12'
          } flex flex-col items-start`}
        >
          {/* A. Number + Outlined Icon + Category */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 font-display text-xs font-bold tracking-[0.16em] ${style.numberBadge}`}
            >
              <IconComp size={15} stroke={1.85} aria-hidden="true" />
              <span>{project.number}</span>
            </span>
            <span className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] ${style.categoryText}`}>
              {project.category}
            </span>
          </div>

          {/* B. Bold White Heading */}
          <h3
            id={`project-heading-${project.id}`}
            className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2rem] font-black uppercase tracking-[-0.02em] leading-[1.1] text-white"
          >
            {project.title}
          </h3>

          {/* C. Concise Technical Summary & Key Contributions */}
          <p
            className={`mt-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-300/95 ${
              hasVisual ? 'max-w-[62ch]' : 'max-w-3xl'
            }`}
          >
            {project.shortDescription}
          </p>

          <div className={`mt-4 w-full ${hasVisual ? 'max-w-[62ch]' : 'max-w-3xl'}`}>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Key Contributions
            </p>
            <ul className="mt-2 space-y-1.5">
              {project.contributions.slice(0, 3).map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-relaxed text-slate-300"
                >
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Status & Details Trigger */}
          <div className="mt-6 flex w-full flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
            <p className="text-xs text-slate-400 max-w-[46ch] leading-relaxed">
              <span className="font-semibold text-slate-200">Status: </span>
              {project.status}
            </p>

            <button
              type="button"
              onClick={() => onExplore(project)}
              className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${style.button}`}
            >
              <span>EXPLORE PROJECT</span>
              <IconArrowRight
                size={15}
                stroke={2.1}
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
});

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleExplore = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header-reveal',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-hidden bg-[#011126] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle architectural blueprint grid & ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-[12%] z-0 h-[44vh] w-[38vw] rounded-full bg-cyan-400/8 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] top-[52%] z-0 h-[44vh] w-[38vw] rounded-full bg-purple-500/8 blur-[145px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="projects-header-reveal inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-cyan-400" />
            <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-cyan-300">
              MY WORK &amp; EXPERIMENTS
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-rose-400" />
          </div>

          <h2 className="projects-header-reveal mt-4 font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-[-0.03em] leading-[1.04] text-white">
            FEATURED PROJECTS.
          </h2>

          <p className="projects-header-reveal mx-auto mt-4 max-w-[58ch] text-[15px] sm:text-base lg:text-[17px] text-slate-300/90 leading-relaxed">
            Hardware prototypes, embedded systems, local AI workflows and interactive web builds.
          </p>
        </div>

        {/* Full-Width Alternating Horizontal Project Cards */}
        <div className="mt-14 sm:mt-16 space-y-8 sm:space-y-10">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onExplore={handleExplore}
            />
          ))}
        </div>
      </div>

      {/* Lazy-Loaded Project Specification Modal */}
      {selectedProject && (
        <Suspense fallback={null}>
          <LazyProjectDetailModal
            project={selectedProject}
            onClose={handleCloseModal}
          />
        </Suspense>
      )}
    </section>
  );
}
