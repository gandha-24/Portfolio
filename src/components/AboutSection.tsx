import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';
import aboutPortraitImage from '../assets/optimized/about.webp';
import studioBgClean from '../assets/cinematic-bg-clean.webp';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          end: 'bottom 15%',
          toggleActions: 'play none none reverse',
        },
        defaults: { ease: 'power3.out' },
      });

      // 1. Background ambient glow and section label reveal smoothly
      tl.fromTo(
        '.about-backdrop-reveal',
        { opacity: 0 },
        { opacity: 1, duration: 0.45 }
      )
        .fromTo(
          '.about-eyebrow',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4 },
          0.08
        )
        // 2. Portrait enters with subtle fade and upward movement
        .fromTo(
          '.about-portrait-reveal',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.12
        )
        // 3. Name appears with staggered text reveal
        .fromTo(
          '.about-name-word',
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
          0.2
        )
        // 4. Professional title fades in
        .fromTo(
          '.about-title-reveal',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.42 },
          0.38
        )
        // 5. Biography text appears with subtle stagger
        .fromTo(
          '.about-bio-line',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 },
          0.48
        )
        // 6. CTA buttons appear last
        .fromTo(
          '.about-cta-reveal',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.08 },
          0.72
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden bg-[#011126] pt-24 pb-12 sm:pt-28 sm:pb-16 md:pb-0 lg:pt-28"
    >
      {/* Seamless continuation from Hero bottom (#011126) into studio navy backdrop */}
      <div aria-hidden="true" className="about-backdrop-reveal pointer-events-none absolute inset-0 z-0">
        <img
          src={studioBgClean}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #011126 0%, rgba(1, 20, 44, 0.76) 24%, rgba(1, 26, 56, 0.72) 72%, #011126 100%)',
          }}
        />
      </div>

      {/* Subtle teal and magenta studio ambient lighting */}
      <div
        aria-hidden="true"
        className="about-backdrop-reveal pointer-events-none absolute left-[46%] top-[18%] z-0 h-[52vh] w-[32vw] rounded-full bg-cyan-400/14 blur-[135px]"
      />
      <div
        aria-hidden="true"
        className="about-backdrop-reveal pointer-events-none absolute -right-[8%] top-[24%] z-0 h-[52vh] w-[34vw] rounded-full bg-rose-500/14 blur-[140px]"
      />

      {/* Two-column About Me layout */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-6 lg:gap-8">
          {/* LEFT SIDE: Personal Information */}
          <div className="md:col-span-6 flex flex-col items-start text-left max-w-[600px] md:pb-24 lg:pb-28">
            {/* Small label */}
            <div className="about-eyebrow mb-4 inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-cyan-400" />
              <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-cyan-300">
                GET TO KNOW ME
              </span>
            </div>

            {/* Main heading with staggered masked reveal */}
            <h2 className="font-display text-4xl sm:text-5xl md:text-[2.6rem] lg:text-[3.45rem] xl:text-[4rem] font-black uppercase tracking-[-0.03em] leading-[1.02] text-white">
              <span className="inline-block overflow-hidden align-bottom pb-1">
                <span className="about-name-word inline-block">GANDHA</span>
              </span>{' '}
              <span className="inline-block overflow-hidden align-bottom pb-1">
                <span className="about-name-word inline-block">SWAROOPAN</span>
              </span>
            </h2>

            {/* Professional title */}
            <p className="about-title-reveal mt-3 font-display text-sm sm:text-base lg:text-lg font-bold uppercase tracking-[0.2em] bg-gradient-to-r from-cyan-300 via-sky-200 to-rose-300 bg-clip-text text-transparent">
              AI-NATIVE CREATOR
            </p>

            {/* Short biography */}
            <p className="about-bio-line mt-6 text-[15px] sm:text-base lg:text-[17px] text-slate-200/90 leading-relaxed max-w-[54ch]">
              I&apos;m a technology enthusiast and AI-native creator who transforms ideas into
              real-world digital experiences. I build modern websites, web applications, intelligent
              AI solutions, automation systems and immersive digital experiences by combining
              creativity, technology and AI.
            </p>

            {/* Additional description */}
            <p className="about-bio-line mt-4 text-sm sm:text-[15px] text-slate-400 leading-relaxed max-w-[52ch]">
              I enjoy experimenting with emerging technologies, building innovative products and
              finding creative ways to solve real-world problems.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#projects"
                className="about-cta-reveal group inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl bg-cyan-400 px-6 py-3.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#01162e] shadow-[0_0_28px_rgba(34,211,238,0.3)] transition-all duration-300 hover:bg-cyan-300 hover:shadow-[0_0_36px_rgba(34,211,238,0.48)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>VIEW MY PROJECTS</span>
                <IconArrowRight
                  size={17}
                  stroke={2.2}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="about-cta-reveal group inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-300 hover:border-cyan-300/50 hover:bg-white/[0.11] hover:shadow-[0_0_24px_rgba(34,211,238,0.18)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>LET&apos;S CONNECT</span>
                <IconArrowUpRight
                  size={17}
                  stroke={2}
                  className="text-cyan-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: Transparent Portrait without rectangular card */}
          <div className="md:col-span-6 md:self-end relative flex items-end justify-center md:justify-end pointer-events-none">
            <div className="about-portrait-reveal relative flex items-end justify-center md:justify-end w-full">
              {/* Subtle teal and magenta ambient glow behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[8%] left-1/2 md:left-auto md:right-[6%] -translate-x-1/2 md:translate-x-0 h-[78%] w-[82%] md:w-[78%] rounded-full bg-gradient-to-r from-cyan-400/24 via-sky-500/10 to-rose-500/24 blur-[80px]"
              />

              <div className="relative aspect-square w-full max-w-[360px] sm:max-w-[430px] md:aspect-auto md:w-auto md:max-w-none flex items-end justify-end overflow-hidden md:overflow-visible">
                <img
                  src={aboutPortraitImage}
                  alt="Gandha Swaroopan, AI-Native Creator"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="portrait-soft-mask relative h-full w-full object-cover object-right-bottom md:h-[58dvh] lg:h-[80dvh] xl:h-[86dvh] md:max-h-[800px] md:w-auto md:max-w-none md:object-contain md:object-right-bottom drop-shadow-[0_24px_48px_rgba(0,8,24,0.85)] select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
