import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IconBriefcase, IconCode, IconVideo } from '@tabler/icons-react';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceEntry {
  number: string;
  organization: string;
  role: string;
  description: string;
  accent: 'cyan' | 'magenta' | 'sky';
  icon: typeof IconCode;
}

const EXPERIENCES: ExperienceEntry[] = [
  {
    number: '01',
    organization: 'NEXVIX Innovation',
    role: 'Developer',
    description:
      'Developing applications, websites and innovative technology solutions using modern development tools.',
    accent: 'cyan',
    icon: IconCode,
  },
  {
    number: '02',
    organization: 'Adshift',
    role: 'AI Video Editor',
    description:
      'Creating AI-generated videos, cinematic visuals and promotional content using AI video generation and editing tools.',
    accent: 'magenta',
    icon: IconVideo,
  },
  {
    number: '03',
    organization: 'Freelance',
    role: 'Video Editor & App / Website Developer',
    description:
      'Delivering freelance projects involving video editing, Android application development and website creation.',
    accent: 'sky',
    icon: IconBriefcase,
  },
];

const ACCENT_MAP = {
  cyan: {
    border: 'border-indigo-400/20 hover:border-cyan-400/45',
    glow: 'hover:shadow-[0_22px_56px_rgba(34,211,238,0.14)]',
    nodeBg: 'border-cyan-400/50 bg-[#041831] text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.28)]',
    badge: 'border-cyan-400/35 bg-cyan-400/12 text-cyan-300',
    roleText: 'bg-gradient-to-r from-cyan-300 to-sky-300 bg-clip-text text-transparent',
  },
  magenta: {
    border: 'border-indigo-400/20 hover:border-rose-400/45',
    glow: 'hover:shadow-[0_22px_56px_rgba(251,55,128,0.14)]',
    nodeBg: 'border-rose-400/50 bg-[#1a0a1e] text-rose-300 shadow-[0_0_20px_rgba(251,55,128,0.28)]',
    badge: 'border-rose-400/35 bg-rose-500/12 text-rose-300',
    roleText: 'bg-gradient-to-r from-rose-300 to-fuchsia-300 bg-clip-text text-transparent',
  },
  sky: {
    border: 'border-indigo-400/20 hover:border-sky-400/45',
    glow: 'hover:shadow-[0_22px_56px_rgba(56,189,248,0.14)]',
    nodeBg: 'border-sky-400/50 bg-[#051a36] text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.28)]',
    badge: 'border-sky-400/35 bg-sky-400/12 text-sky-300',
    roleText: 'bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent',
  },
} as const;

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.experience-header-reveal',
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

      gsap.fromTo(
        '.experience-card-reveal',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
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
      id="experience"
      aria-labelledby="experience-heading"
      className="relative w-full scroll-mt-16 overflow-hidden bg-gradient-to-b from-[#011126] via-[#010e21] to-[#010b1c] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle blueprint grid & ambient cyan/magenta lighting matching existing portfolio */}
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
        className="pointer-events-none absolute -left-[10%] top-[18%] z-0 h-[44vh] w-[38vw] rounded-full bg-cyan-400/8 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] bottom-[16%] z-0 h-[44vh] w-[38vw] rounded-full bg-rose-500/8 blur-[145px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="experience-header-reveal inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-cyan-400" />
            <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-cyan-300">
              WORK &amp; CREATIVE JOURNEY
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-rose-400" />
          </div>

          <h2
            id="experience-heading"
            className="experience-header-reveal mt-4 font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-[-0.03em] leading-[1.04] text-white"
          >
            EXPERIENCE.
          </h2>

          <p className="experience-header-reveal mx-auto mt-4 max-w-[54ch] text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-slate-300/90">
            Software engineering, AI video production and independent development work.
          </p>
        </div>

        {/* Structured Vertical Timeline */}
        <div className="relative mx-auto mt-14 sm:mt-16 max-w-4xl">
          {/* Continuous vertical timeline rail (desktop / tablet) */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-6 top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-cyan-400/50 via-rose-400/45 to-sky-400/50"
          />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((item) => {
              const IconComp = item.icon;
              const style = ACCENT_MAP[item.accent];

              return (
                <article
                  key={item.number}
                  aria-labelledby={`exp-title-${item.number}`}
                  className="experience-card-reveal relative sm:pl-20"
                >
                  {/* Timeline Node Marker */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:flex absolute left-0 top-7 h-12 w-12 items-center justify-center rounded-2xl border backdrop-blur-xl transition-transform duration-300 ${style.nodeBg}`}
                  >
                    <IconComp size={22} stroke={1.8} />
                  </div>

                  {/* Experience Card */}
                  <div
                    className={`group rounded-3xl border bg-[#060f22]/90 backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_64px_rgba(0,6,20,0.68)] transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${style.border} ${style.glow}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 font-display text-xs font-bold tracking-[0.16em] ${style.badge}`}
                        >
                          <IconComp size={14} stroke={1.85} className="sm:hidden" aria-hidden="true" />
                          <span>{item.number}</span>
                        </span>

                        <span className={`font-display text-sm sm:text-base font-bold tracking-[0.04em] ${style.roleText}`}>
                          {item.role}
                        </span>
                      </div>
                    </div>

                    <h3
                      id={`exp-title-${item.number}`}
                      className="mt-3.5 font-display text-2xl sm:text-3xl font-black tracking-[-0.02em] leading-[1.12] text-white"
                    >
                      {item.organization}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15.5px] leading-relaxed text-slate-300/90 max-w-[68ch]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
