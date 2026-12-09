import { memo, useCallback, useEffect, useId, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  siAndroidstudio,
  siArduino,
  siClaude,
  siDavinciresolve,
  siEspressif,
  siGithub,
  siGooglegemini,
  siKotlin,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siPrisma,
  siReact,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';
import {
  IconBrandOpenai,
  IconBrandVscode,
  IconChevronDown,
  IconCpu,
  IconDeviceMobile,
  IconMovie,
  IconPhotoSpark,
  IconRouter,
  IconScissors,
  IconSparkles,
  IconTopologyStar3,
} from '@tabler/icons-react';
import toolsUsedImage from '../assets/optimized/tools-used.webp';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/skillsData';

gsap.registerPlugin(ScrollTrigger);

function BrandPathIcon({
  path,
  color,
  size = 20,
  label,
}: {
  path: string;
  color: string;
  size?: number;
  label: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} role="img" aria-label={label}>
      <path d={path} />
    </svg>
  );
}

function renderToolIcon(toolId: string, color: string, name: string) {
  const size = 20;
  switch (toolId) {
    case 'chatgpt':
      return <IconBrandOpenai size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'gemini':
      return <BrandPathIcon path={siGooglegemini.path} color={color} size={size} label={name} />;
    case 'google-flow':
      return <IconMovie size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'midjourney':
      return <IconPhotoSpark size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'comfyui':
      return <IconTopologyStar3 size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'ollama':
      return <BrandPathIcon path={siOllama.path} color={color} size={size} label={name} />;
    case 'n8n':
      return <BrandPathIcon path={siN8n.path} color={color} size={size} label={name} />;
    case 'claude':
      return <BrandPathIcon path={siClaude.path} color={color} size={size} label={name} />;
    case 'vscode':
      return <IconBrandVscode size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'android-studio':
      return <BrandPathIcon path={siAndroidstudio.path} color={color} size={size} label={name} />;
    case 'kotlin':
      return <BrandPathIcon path={siKotlin.path} color={color} size={size} label={name} />;
    case 'nodejs':
      return <BrandPathIcon path={siNodedotjs.path} color={color} size={size} label={name} />;
    case 'nextjs':
      return <BrandPathIcon path={siNextdotjs.path} color={color} size={size} label={name} />;
    case 'react':
      return <BrandPathIcon path={siReact.path} color={color} size={size} label={name} />;
    case 'typescript':
      return <BrandPathIcon path={siTypescript.path} color={color} size={size} label={name} />;
    case 'tailwindcss':
      return <BrandPathIcon path={siTailwindcss.path} color={color} size={size} label={name} />;
    case 'prisma':
      return <BrandPathIcon path={siPrisma.path} color={color} size={size} label={name} />;
    case 'postgresql':
      return <BrandPathIcon path={siPostgresql.path} color={color} size={size} label={name} />;
    case 'github':
      return <BrandPathIcon path={siGithub.path} color={color} size={size} label={name} />;
    case 'capcut':
      return <IconScissors size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'davinci-resolve':
      return <BrandPathIcon path={siDavinciresolve.path} color={color} size={size} label={name} />;
    case 'esp32':
      return <BrandPathIcon path={siEspressif.path} color={color} size={size} label={name} />;
    case 'arduino':
      return <BrandPathIcon path={siArduino.path} color={color} size={size} label={name} />;
    case 'sensors':
      return <IconCpu size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'iot-hardware':
      return <IconRouter size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'mobile-sync':
      return <IconDeviceMobile size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    case 'ai-automation':
      return <IconSparkles size={size} stroke={1.75} style={{ color }} aria-label={name} />;
    default:
      return <IconCpu size={size} stroke={1.75} style={{ color }} aria-label={name} />;
  }
}

const SkillCategoryCard = memo(function SkillCategoryCard({
  category,
  expanded,
  onToggle,
  stretchHeight,
}: {
  category: SkillCategory;
  expanded: boolean;
  onToggle: () => void;
  stretchHeight: boolean;
}) {
  const detailsId = useId();
  const isCyan = category.accent === 'cyan';

  const borderClasses = isCyan
    ? 'border-cyan-400/25 hover:border-cyan-300/50 shadow-[0_24px_60px_rgba(0,8,24,0.72),0_0_40px_rgba(34,211,238,0.1)]'
    : 'border-rose-400/25 hover:border-rose-300/50 shadow-[0_24px_60px_rgba(0,8,24,0.72),0_0_40px_rgba(244,63,94,0.1)]';

  const badgeAccent = isCyan
    ? 'border-cyan-400/35 bg-cyan-400/12 text-cyan-200'
    : 'border-rose-400/35 bg-rose-400/12 text-rose-200';

  const buttonAccent = isCyan
    ? 'border-cyan-400/35 bg-cyan-400/12 text-cyan-200 hover:bg-cyan-400/22 hover:border-cyan-300/60'
    : 'border-rose-400/35 bg-rose-400/12 text-rose-200 hover:bg-rose-400/22 hover:border-rose-300/60';

  return (
    <article
      className={`skill-card glass-skill-card relative flex flex-col rounded-2xl border p-6 sm:p-7 transition-colors duration-300 ${
        stretchHeight ? 'h-full' : 'self-start'
      } ${borderClasses}`}
    >
      {/* Top section: badge, title & frosted explanation */}
      <div>
        <div className="flex items-center justify-between gap-4">
          <span
            className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.18em] ${badgeAccent}`}
          >
            {category.number}
          </span>
        </div>

        <h3 className="mt-3.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
          {category.title}
        </h3>

        <div className="glass-explanation-box mt-3.5 rounded-xl px-4 py-3">
          <p className="text-sm sm:text-[14.5px] text-slate-200/95 leading-relaxed">
            {category.shortExplanation}
          </p>
        </div>
      </div>

      {/* Middle: Technology icons & names (grows evenly so footer stays aligned across row) */}
      <div className="mt-5 flex-1 content-start flex flex-wrap gap-2.5">
        {category.tools.map((tool) => (
          <div
            key={tool.id}
            className="group/icon inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-3 py-2 text-xs sm:text-[13px] font-medium text-slate-100 backdrop-blur-md transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.11] hover:text-white"
          >
            <span className="flex shrink-0 items-center justify-center transition-opacity duration-200 group-hover/icon:brightness-125">
              {renderToolIcon(tool.id, tool.color, tool.name)}
            </span>
            <span>{tool.name}</span>
          </div>
        ))}
      </div>

      {/* Bottom aligned block: "What I build" glass explanation + expandable details */}
      <div className="mt-5">
        <div className="glass-explanation-box rounded-xl px-4 py-3.5">
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
              isCyan ? 'text-cyan-300' : 'text-rose-300'
            }`}
          >
            What I Build
          </p>
          <p className="mt-1 text-xs sm:text-[13.5px] text-slate-200/95 leading-relaxed">
            {category.whatIBuild}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-white/[0.1]">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={onToggle}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] backdrop-blur-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 cursor-pointer ${buttonAccent}`}
          >
            <span>{expanded ? 'HIDE DETAILS' : 'VIEW DETAILS'}</span>
            <IconChevronDown
              size={16}
              stroke={2.2}
              className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={detailsId}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-3 pt-1">
                  {category.tools.map((tool) => (
                    <div
                      key={tool.id}
                      className="glass-explanation-box rounded-xl p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        {renderToolIcon(tool.id, tool.color, tool.name)}
                        <h4 className="font-display text-sm font-bold text-white">{tool.name}</h4>
                      </div>
                      <p className="mt-1 text-xs text-slate-300/85">{tool.whatItDoes}</p>
                      <ul className="mt-2 space-y-1">
                        {tool.howIUseIt.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-100/90 leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isCyan ? 'bg-cyan-400' : 'bg-rose-400'
                              }`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {category.prototypes && (
                    <div className="space-y-2.5 pt-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-300">
                        Prototype &amp; Project Experience
                      </p>
                      {category.prototypes.map((proto) => (
                        <div
                          key={proto.title}
                          className="glass-explanation-box rounded-xl border-rose-400/25 p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display text-sm font-bold text-white">
                              {proto.title}
                            </h4>
                            <span className="rounded-md border border-rose-400/35 bg-rose-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-200">
                              {proto.badge}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs sm:text-[13px] text-slate-100/90 leading-relaxed">
                            {proto.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
});

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleCategory = useCallback((id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const row1Expanded = Boolean(expandedIds[SKILL_CATEGORIES[0].id] || expandedIds[SKILL_CATEGORIES[1].id]);
  const row2Expanded = Boolean(expandedIds[SKILL_CATEGORIES[2].id] || expandedIds[SKILL_CATEGORIES[3].id]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Heading & showcase reveal when section enters
      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
        defaults: { ease: 'power3.out' },
      });

      introTl
        .fromTo(
          '.skills-heading-reveal',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 }
        )
        .fromTo(
          '.skills-showcase-reveal',
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.16
        );

      // 2. Skill category cards & descriptions reveal smoothly when card grid enters
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-cards-grid',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative w-full overflow-hidden bg-[#011126] py-24 sm:py-28 lg:py-32"
    >
      {/* Ambient navy, teal & magenta depth matching Hero and About sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 45% at 50% 24%, rgba(2, 46, 94, 0.42) 0%, rgba(1, 17, 38, 0.95) 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-[18%] z-0 h-[46vh] w-[38vw] rounded-full bg-cyan-400/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[10%] top-[28%] z-0 h-[46vh] w-[38vw] rounded-full bg-rose-500/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="skills-heading-reveal inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-cyan-400" />
            <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-cyan-300">
              WHAT I WORK WITH
            </span>
            <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-rose-400" />
          </div>

          <h2 className="skills-heading-reveal mt-4 font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-[-0.03em] leading-[1.04] text-white">
            MY SKILLS &amp; TECHNOLOGIES
          </h2>

          <p className="skills-heading-reveal mx-auto mt-4 max-w-[62ch] text-[15px] sm:text-base lg:text-[17px] text-slate-300/90 leading-relaxed">
            An ecosystem of AI tools, development technologies and creative applications that I use
            to transform ideas into real-world digital experiences.
          </p>
        </div>
      </div>

      {/* Full-screen Edge-to-Edge Visual Showcase using public/images/tools-used.webp */}
      <div className="skills-showcase-reveal relative z-10 mt-10 sm:mt-12 w-full overflow-hidden">
        <img
          src={toolsUsedImage}
          alt="Gandha Swaroopan alongside his AI Tools, Web and App Development, and Video Editing and Content technology stack"
          loading="lazy"
          decoding="async"
          draggable={false}
          className="block w-full h-auto object-contain select-none"
        />
        {/* Seamless top & bottom navy vignette fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 sm:h-20 bg-gradient-to-b from-[#011126] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#011126] to-transparent"
        />
      </div>

      {/* Four Glassmorphism Skill Category Cards (equal row alignment) */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="skills-cards-grid mt-12 sm:mt-14 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
          {SKILL_CATEGORIES.map((category, index) => {
            const rowExpanded = index < 2 ? row1Expanded : row2Expanded;
            return (
              <SkillCategoryCard
                key={category.id}
                category={category}
                expanded={Boolean(expandedIds[category.id])}
                onToggle={() => toggleCategory(category.id)}
                stretchHeight={!rowExpanded}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
