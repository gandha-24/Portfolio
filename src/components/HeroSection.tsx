import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 116;
const CREATOR_LETTERS = ['C', 'R', 'E', 'A', 'T', 'O', 'R'] as const;
const REVEAL_START_FRAME = 70;
const LETTER_STEP_FRAMES = 5.2;
const LETTER_FADE_SPAN = 6.5;

function getFrameUrl(frameNumber: number): string {
  const padded = String(frameNumber).padStart(3, '0');
  return `/output/ezgif-frame-${padded}.webp`;
}

function clamp01(val: number): number {
  return val < 0 ? 0 : val > 1 ? 1 : val;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function yieldToIdle(timeoutMs = 200): Promise<void> {
  return new Promise((resolve) => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(() => resolve(), { timeout: timeoutMs });
    } else {
      window.setTimeout(resolve, 32);
    }
  });
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const loadingSetRef = useRef<Set<number>>(new Set());
  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const needsDrawRef = useRef<boolean>(true);
  const inViewRef = useRef<boolean>(true);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      targetFrameRef.current = TOTAL_FRAMES - 1;
      currentFrameRef.current = TOTAL_FRAMES - 1;
    }

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        needsDrawRef.current = true;
      }
      scheduleRender();
    };

    const findNearestDecodedFrame = (targetIdx: number): HTMLImageElement | null => {
      const direct = framesRef.current[targetIdx];
      if (direct) return direct;

      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (targetIdx - offset >= 0 && framesRef.current[targetIdx - offset]) {
          return framesRef.current[targetIdx - offset];
        }
        if (targetIdx + offset < TOTAL_FRAMES && framesRef.current[targetIdx + offset]) {
          return framesRef.current[targetIdx + offset];
        }
      }
      return null;
    };

    const drawFrameToCanvas = (frameIdx: number) => {
      const img = findNearestDecodedFrame(frameIdx);
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const imgW = img.naturalWidth || 1920;
      const imgH = img.naturalHeight || 1080;

      const scaleByHeight = (ch * 0.9) / imgH;
      const scaleByWidth = (cw * 1.18) / 1145;
      const scale = Math.min(scaleByHeight, scaleByWidth);

      const dw = imgW * scale;
      const dh = imgH * scale;
      const dx = (cw - dw) / 2 - dw * 0.045;
      const dy = ch - dh;

      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const updateCreatorLetters = (frameFloatOneBased: number) => {
      for (let i = 0; i < CREATOR_LETTERS.length; i++) {
        const el = letterRefs.current[i];
        if (!el) continue;

        if (prefersReducedMotion) {
          el.style.opacity = '1';
          el.style.transform = 'translate3d(0, 0, 0)';
          continue;
        }

        const startFrame = REVEAL_START_FRAME + i * LETTER_STEP_FRAMES;
        const rawProgress = clamp01((frameFloatOneBased - startFrame) / LETTER_FADE_SPAN);
        const eased = easeOutCubic(rawProgress);

        el.style.opacity = eased.toFixed(4);
        el.style.transform = `translate3d(0, ${((1 - eased) * 28).toFixed(2)}px, 0)`;
      }
    };

    // On-demand render loop: runs at 60fps only when active/animating inside viewport, 0% idle CPU
    const renderTick = () => {
      rafId = 0;
      if (cancelled || !inViewRef.current) return;

      const target = targetFrameRef.current;
      const diff = target - currentFrameRef.current;
      const settling = Math.abs(diff) >= 0.015 && !prefersReducedMotion;

      if (!settling) {
        currentFrameRef.current = target;
      } else {
        currentFrameRef.current += diff * 0.28;
      }

      const roundedIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(currentFrameRef.current)));
      const oneBasedFloat = currentFrameRef.current + 1;

      updateCreatorLetters(oneBasedFloat);

      if (roundedIdx !== lastDrawnFrameRef.current || needsDrawRef.current) {
        drawFrameToCanvas(roundedIdx);
        if (framesRef.current[roundedIdx]) {
          lastDrawnFrameRef.current = roundedIdx;
          needsDrawRef.current = false;
        }
      }

      if (settling || needsDrawRef.current) {
        scheduleRender();
      }
    };

    function scheduleRender() {
      if (rafId || cancelled || !inViewRef.current) return;
      rafId = window.requestAnimationFrame(renderTick);
    }

    const loadFrame = (index: number): Promise<void> => {
      if (index < 0 || index >= TOTAL_FRAMES) return Promise.resolve();
      if (framesRef.current[index] || loadingSetRef.current.has(index)) return Promise.resolve();

      loadingSetRef.current.add(index);
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = getFrameUrl(index + 1);

        const finish = () => {
          loadingSetRef.current.delete(index);
          if (cancelled) return resolve();
          framesRef.current[index] = img;
          needsDrawRef.current = true;
          scheduleRender();
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(finish).catch(finish);
          } else {
            finish();
          }
        };
        img.onerror = () => {
          loadingSetRef.current.delete(index);
          resolve();
        };
      });
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Pause Hero RAF loop cleanly whenever scrolled past Hero
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          needsDrawRef.current = true;
          scheduleRender();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '120px' }
    );
    visibilityObserver.observe(section);

    // Priority preload opening frames (1..10), then idle-yielding progressive batches of 3
    const runPreloadQueue = async () => {
      if (prefersReducedMotion) {
        await loadFrame(TOTAL_FRAMES - 1);
        return;
      }

      const initialPriority = Array.from({ length: 10 }, (_, i) => i);
      await Promise.all(initialPriority.map((i) => loadFrame(i)));

      const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
      if (nav.connection?.saveData) return;

      const remaining = Array.from({ length: TOTAL_FRAMES - 10 }, (_, i) => i + 10);
      const batchSize = 3;
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) break;
        await yieldToIdle(250);
        if (cancelled) break;
        const slice = remaining.slice(i, i + batchSize);
        await Promise.all(slice.map((idx) => loadFrame(idx)));
      }
    };
    void runPreloadQueue();

    const gsapCtx = gsap.context(() => {
      if (prefersReducedMotion) return;

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const nextTarget = clamp01(self.progress) * (TOTAL_FRAMES - 1);
          targetFrameRef.current = nextTarget;
          scheduleRender();

          const rounded = Math.round(nextTarget);
          for (let offset = -2; offset <= 4; offset++) {
            const candidate = rounded + offset;
            if (candidate >= 0 && candidate < TOTAL_FRAMES && !framesRef.current[candidate]) {
              void loadFrame(candidate);
            }
          }
        },
      });
    }, sectionRef);

    scheduleRender();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      gsapCtx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-[300dvh] w-full bg-[#010409] select-none"
    >
      {/* Sentinel for transparent-to-frosted navbar transition */}
      <div
        id="hero-top-sentinel"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[100dvh] w-px"
      />

      {/* Sticky 100dvh Hero Stage */}
      <div className="sticky top-0 h-[100dvh] min-h-[600px] w-full overflow-hidden">
        {/* 1. Clean dark studio backdrop (almost-black navy left -> dark burgundy right, zero fire/neon) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(104deg, #010409 0%, #04070c 35%, #0c0b12 52%, #180609 76%, #200d11 92%, #17060e 100%)',
          }}
        />

        {/* Minimal dark blue atmospheric gradient behind subject */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 40% 46% at 50% 38%, rgba(45, 51, 87, 0.34) 0%, rgba(16, 48, 76, 0.14) 44%, rgba(4, 7, 12, 0) 76%)',
          }}
        />

        {/* Soft dark cyan left / dark burgundy right rim undertones */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 30% 48% at 28% 54%, rgba(14, 116, 144, 0.08) 0%, transparent 72%), radial-gradient(ellipse 34% 50% at 74% 50%, rgba(159, 18, 57, 0.14) 0%, transparent 76%)',
          }}
        />

        {/* 2. Progressive Frame-70 CREATOR Background Typography (behind portrait canvas) */}
        <div
          aria-hidden="false"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pb-[6dvh] sm:pb-[4dvh] md:pb-[2dvh]"
        >
          <h1 className="sr-only">CREATOR | Gandha Swaroopan, AI-Native Creator Portfolio</h1>

          <div
            aria-label="CREATOR"
            className="flex items-center justify-center whitespace-nowrap"
          >
            {CREATOR_LETTERS.map((letter, idx) => (
              <span
                key={`${letter}-${idx}`}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                style={{ opacity: 0, transform: 'translate3d(0, 28px, 0)' }}
                className="hero-creator-letter text-[21.5vw] sm:text-[21vw] md:text-[20.8vw] lg:text-[20.5vw]"
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        {/* 3. Scroll-Controlled HTML5 Canvas Rendering 116 Sequence Frames */}
        <canvas
          ref={canvasRef}
          aria-label="Cinematic scroll-driven portrait sequence"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />

        {/* Bottom gradient fade seamlessly connecting Hero into About Me */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-16 bg-gradient-to-t from-[#011126] via-[#04060b]/45 to-transparent"
        />
      </div>
    </section>
  );
}
