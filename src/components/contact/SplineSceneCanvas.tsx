import { useEffect, useRef, useState } from 'react';
import { Application } from '@splinetool/runtime';

export function SplineSceneCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let cancelled = false;
    let app: Application | null = null;

    const initSpline = async () => {
      try {
        app = new Application(canvas, { renderer: 'webgl' });
        await app.load('/spline/scene.splinecode');
        app.setBackgroundColor('rgba(0, 0, 0, 0)');
        app.setGlobalEvents(true);
        if (!cancelled) {
          setLoaded(true);
        }
      } catch {
        if (!cancelled) {
          setLoadError(true);
        }
      }
    };

    void initSpline();

    return () => {
      cancelled = true;
      if (app) {
        try {
          app.dispose();
        } catch {
          // Safe cleanup on unmount
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden bg-transparent"
    >
      {/* Centered full-screen Spline WebGL Canvas with full mouse move & drag interaction */}
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D Spline scene"
        className="relative z-10 block h-full w-full cursor-grab active:cursor-grabbing outline-none"
      />

      {/* Soft cinematic edge vignette blending the 3D scene naturally into the dark navy-black backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#010b1c] via-[#010b1c]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#01040b] via-[#01040b]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 sm:w-28 bg-gradient-to-r from-[#010713] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 sm:w-28 bg-gradient-to-l from-[#010713] to-transparent"
      />

      {/* Non-blocking subtle loader until Spline geometry finishes */}
      {!loaded && !loadError && (
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-3">
          <span className="h-7 w-7 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-200/80">
            Loading 3D Experience
          </span>
        </div>
      )}

      {loadError && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center p-6 text-center text-xs text-slate-300">
          Interactive 3D scene could not initialize WebGL in this browser context.
        </div>
      )}
    </div>
  );
}
