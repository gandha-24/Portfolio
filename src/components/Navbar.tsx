import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IconMenu2, IconX } from '@tabler/icons-react';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string>('Home');
  const [navVisible, setNavVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('home');
    const aboutEl = document.getElementById('about');
    const skillsEl = document.getElementById('skills');
    const projectsEl = document.getElementById('projects');
    const experienceEl = document.getElementById('experience');
    const contactEl = document.getElementById('contact');

    let rafId = 0;

    const syncNavbarVisibility = () => {
      if (!heroEl || !aboutEl) return;

      const vh = window.innerHeight || document.documentElement.clientHeight;
      const heroRect = heroEl.getBoundingClientRect();
      const aboutRect = aboutEl.getBoundingClientRect();

      // Hero scrub animation runs from top-top to bottom-bottom (progress 0 -> 1 ends at heroRect.bottom <= vh).
      // Reveal the navbar only after all hero animation frames complete and About becomes active in the viewport.
      const heroAnimationComplete = heroRect.bottom <= vh + 1;
      const aboutSectionActive = aboutRect.top <= vh * 0.42;
      const shouldShow = heroAnimationComplete && aboutSectionActive;

      setNavVisible((prev) => {
        if (prev && !shouldShow) {
          setMobileOpen(false);
        }
        return shouldShow;
      });
      setScrolled(heroRect.bottom <= vh + 1);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncNavbarVisibility();
      });
    };

    syncNavbarVisibility();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    ScrollTrigger.addEventListener('refresh', syncNavbarVisibility);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === 'home' && entry.isIntersecting) {
            if (entry.boundingClientRect.bottom > window.innerHeight * 0.45) {
              setActiveLink('Home');
            }
          }
          if (entry.target.id === 'about' && entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            setActiveLink('About');
          }
          if (entry.target.id === 'skills' && entry.isIntersecting && entry.intersectionRatio >= 0.2) {
            setActiveLink('Skills');
          }
          if (entry.target.id === 'projects' && entry.isIntersecting && entry.intersectionRatio >= 0.1) {
            setActiveLink('Projects');
          }
          if (entry.target.id === 'experience' && entry.isIntersecting && entry.intersectionRatio >= 0.2) {
            setActiveLink('Experience');
          }
          if (entry.target.id === 'contact' && entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            setActiveLink('Contact');
          }
        }
      },
      { threshold: [0.1, 0.2, 0.35, 0.5] }
    );

    if (heroEl) observer.observe(heroEl);
    if (aboutEl) observer.observe(aboutEl);
    if (skillsEl) observer.observe(skillsEl);
    if (projectsEl) observer.observe(projectsEl);
    if (experienceEl) observer.observe(experienceEl);
    if (contactEl) observer.observe(contactEl);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      ScrollTrigger.removeEventListener('refresh', syncNavbarVisibility);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      aria-hidden={!navVisible}
      inert={!navVisible ? true : undefined}
      className={`fixed top-0 inset-x-0 z-40 transition-[transform,opacity,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        navVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      } ${
        scrolled
          ? 'bg-[#011329]/75 backdrop-blur-md border-b border-white/[0.06]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Left: Minimal personal portfolio mark */}
        <a
          href="#home"
          onClick={() => setActiveLink('Home')}
          className="group inline-flex items-center text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded-lg py-1"
        >
          <span className="font-display text-[15px] font-bold tracking-[0.12em] uppercase text-white/95 transition-colors group-hover:text-cyan-200 whitespace-nowrap">
            AI-NATIVE CREATOR
          </span>
        </a>

        {/* Right: Desktop single-line links */}
        <ul className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((item) => {
            const isActive = activeLink === item.label;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setActiveLink(item.label)}
                  className={`relative py-1.5 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded ${
                    isActive ? 'text-white' : 'text-slate-300/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-cyan-400 to-rose-400 transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition-colors hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          {mobileOpen ? <IconX size={20} stroke={1.75} /> : <IconMenu2 size={20} stroke={1.75} />}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mx-4 mt-1 rounded-2xl border border-white/15 bg-[#021936]/90 p-4 backdrop-blur-xl shadow-2xl"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeLink === item.label;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => {
                        setActiveLink(item.label);
                        setMobileOpen(false);
                      }}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
