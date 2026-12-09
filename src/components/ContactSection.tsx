import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconBrandX,
  IconMail,
} from '@tabler/icons-react';

const LazySplineSceneCanvas = lazy(() =>
  import('./contact/SplineSceneCanvas').then((m) => ({ default: m.SplineSceneCanvas }))
);

gsap.registerPlugin(ScrollTrigger);

interface DockContactItem {
  id: string;
  platform: string;
  detail: string;
  href: string;
  external: boolean;
  icon: typeof IconMail;
  glowColor: string;
  hoverBorder: string;
  iconTint: string;
}

const DOCK_ITEMS: DockContactItem[] = [
  {
    id: 'email',
    platform: 'Email',
    detail: 'gandhaswaroopanvm@gmail.com',
    href: 'mailto:gandhaswaroopanvm@gmail.com',
    external: false,
    icon: IconMail,
    glowColor: 'rgba(34, 211, 238, 0.38)',
    hoverBorder: 'border-cyan-400/60',
    iconTint: 'text-cyan-300',
  },
  {
    id: 'whatsapp',
    platform: 'WhatsApp',
    detail: '+91 7708382018',
    href: 'https://wa.me/917708382018',
    external: true,
    icon: IconBrandWhatsapp,
    glowColor: 'rgba(52, 211, 153, 0.38)',
    hoverBorder: 'border-emerald-400/60',
    iconTint: 'text-emerald-300',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    detail: '@gandha.__.official._',
    href: 'https://www.instagram.com/gandha.__.official._?fqnt=eXYyenhudXAzcnM3',
    external: true,
    icon: IconBrandInstagram,
    glowColor: 'rgba(251, 55, 128, 0.4)',
    hoverBorder: 'border-rose-400/60',
    iconTint: 'text-rose-300',
  },
  {
    id: 'x',
    platform: 'X (Twitter)',
    detail: '@Gandha_24',
    href: 'https://x.com/Gandha_24',
    external: true,
    icon: IconBrandX,
    glowColor: 'rgba(56, 189, 248, 0.38)',
    hoverBorder: 'border-sky-400/60',
    iconTint: 'text-slate-100',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    detail: 'gandhaswaroopan',
    href: 'https://www.linkedin.com/in/gandhaswaroopan',
    external: true,
    icon: IconBrandLinkedin,
    glowColor: 'rgba(96, 165, 250, 0.38)',
    hoverBorder: 'border-blue-400/60',
    iconTint: 'text-sky-300',
  },
];

function getDockItemTransform(activeIdx: number | null, itemIdx: number): {
  scale: number;
  translateY: number;
} {
  if (activeIdx === null) return { scale: 1, translateY: 0 };
  const distance = Math.abs(activeIdx - itemIdx);
  if (distance === 0) return { scale: 1.34, translateY: -10 };
  if (distance === 1) return { scale: 1.15, translateY: -4 };
  if (distance === 2) return { scale: 1.05, translateY: -1 };
  return { scale: 1, translateY: 0 };
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [shouldLoadSpline, setShouldLoadSpline] = useState(false);

  const activeIdx = hoveredIdx ?? focusedIdx;

  // Defer downloading @splinetool/runtime & scene.splinecode until user scrolls near Contact
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldLoadSpline) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadSpline(true);
          observer.disconnect();
        }
      },
      { rootMargin: '900px 0px' }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldLoadSpline]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-dock-reveal',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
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
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-x-clip bg-gradient-to-b from-[#010b1c] via-[#010713] to-[#01040b] px-4 pt-24 pb-8 sm:px-8 sm:pt-28 sm:pb-10"
    >
      {/* Subtle cinematic ambient cyan & magenta rim lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[16%] z-0 h-[42vh] w-[58vw] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[14%] z-0 h-[40vh] w-[52vw] -translate-x-1/2 rounded-full bg-rose-500/10 blur-[150px]"
      />

      {/* Oversized Background Typography behind the 3D model (matching Hero CREATOR style) */}
      <div
        aria-hidden="false"
        className="contact-dock-reveal pointer-events-none absolute inset-0 z-[5] flex items-start sm:items-center justify-center px-3 sm:px-6 pt-[17dvh] sm:pt-0 sm:pb-[24dvh] md:pb-[20dvh] select-none"
      >
        <h2
          id="contact-heading"
          className="font-display text-[19vw] sm:text-[11.2vw] md:text-[10.5vw] lg:text-[9.2vw] font-black uppercase tracking-[-0.04em] leading-[0.86] text-center sm:whitespace-nowrap"
          style={{
            background:
              'linear-gradient(180deg, rgba(176, 212, 248, 0.42) 0%, rgba(118, 158, 206, 0.25) 56%, rgba(56, 78, 108, 0.09) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          LET&apos;S{' '}
          <span className="block sm:inline">CONNECT</span>
        </h2>
      </div>

      {/* Full-Screen Centered Spline 3D Model Canvas (deferred until approaching viewport) */}
      <div className="absolute inset-0 z-10">
        {shouldLoadSpline && (
          <Suspense fallback={null}>
            <LazySplineSceneCanvas />
          </Suspense>
        )}
      </div>

      {/* Open stage spacer pushing unboxed contact dock cleanly to bottom edge */}
      <div className="pointer-events-none relative z-10 min-h-[68dvh] sm:min-h-[72dvh] w-full flex-1" />

      {/* 2. Apple macOS-Style Full-Screen Width Contact Icon Dock */}
      <nav
        aria-label="Contact links"
        className="contact-dock-reveal relative z-30 w-full max-w-[1360px] mx-auto"
      >
        <ul
          onMouseLeave={() => setHoveredIdx(null)}
          className="flex w-full items-end justify-evenly gap-2 sm:gap-6 md:gap-8 py-2"
        >
          {DOCK_ITEMS.map((item, idx) => {
            const IconComp = item.icon;
            const isHoveredOrFocused = activeIdx === idx;
            const { scale, translateY } = getDockItemTransform(activeIdx, idx);

            return (
              <li key={item.id} className="relative flex flex-col items-center">
                {/* Elegant floating tooltip above magnified icon (edge-safe on narrow mobile) */}
                <div
                  role="tooltip"
                  className={`pointer-events-none absolute bottom-full z-30 mb-8 sm:mb-9 whitespace-nowrap rounded-xl border border-white/15 bg-[#03132b]/95 px-3.5 py-2 text-center backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.7)] transition-all duration-200 motion-reduce:transition-none ${
                    idx === 0
                      ? 'left-0 sm:left-1/2 sm:-translate-x-1/2'
                      : idx === DOCK_ITEMS.length - 1
                        ? 'right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2'
                        : 'left-1/2 -translate-x-1/2'
                  } ${
                    isHoveredOrFocused
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-2'
                  }`}
                >
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-white">
                    {item.platform}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-cyan-200/90">
                    {item.detail}
                  </p>
                </div>

                {/* Dock Glass Icon Button */}
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={`${item.platform}: ${item.detail}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setFocusedIdx(idx)}
                  onBlur={() => setFocusedIdx((prev) => (prev === idx ? null : prev))}
                  style={{
                    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                    boxShadow: isHoveredOrFocused
                      ? `0 12px 28px ${item.glowColor}, inset 0 1px 0 rgba(255,255,255,0.32)`
                      : 'inset 0 1px 0 rgba(255,255,255,0.16), 0 8px 20px rgba(0,6,18,0.55)',
                    transformOrigin: 'bottom center',
                  }}
                  className={`flex h-11 w-11 sm:h-14 sm:w-14 md:h-[68px] md:w-[68px] items-center justify-center rounded-2xl border bg-gradient-to-b from-white/[0.11] to-[#020d1f]/90 backdrop-blur-xl transition-[transform,box-shadow,border-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                    isHoveredOrFocused ? item.hoverBorder : 'border-white/16'
                  }`}
                >
                  <IconComp
                    stroke={1.8}
                    className={`h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 transition-colors duration-200 ${
                      isHoveredOrFocused ? item.iconTint : 'text-slate-200'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
