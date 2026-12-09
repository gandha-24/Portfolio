import { useEffect, useRef, useState } from 'react';
import { Application } from '@splinetool/runtime';

type SplineActiveCamera = {
  zoom?: number;
  cameraType?: string;
  setZoom?: (cameraType: string, zoomValue: number) => void;
  updateProjectionMatrix?: () => void;
};

type SplineInternalApp = Application & {
  _scene?: { activeCamera?: SplineActiveCamera };
  _requestRenderAutoMode?: () => void;
};

function getResponsiveZoom(width: number): number {
  if (width < 480) return 0.56;
  if (width < 640) return 0.66;
  if (width < 768) return 0.76;
  if (width < 1024) return 0.88;
  return 1;
}

export function SplineSceneCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<Application | null>(null);
  const baseCameraZoomRef = useRef<number | null>(null);
  const readyRef = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let cancelled = false;

    const applyResponsiveZoom = () => {
      const app = appRef.current as SplineInternalApp | null;
      if (!app || !readyRef.current) return;
      const factor = getResponsiveZoom(window.innerWidth);
      try {
        const cam = app._scene?.activeCamera;
        if (cam) {
          if (baseCameraZoomRef.current === null && typeof cam.zoom === 'number' && cam.zoom > 0) {
            baseCameraZoomRef.current = cam.zoom;
          }
          const baseZoom = baseCameraZoomRef.current ?? 1;
          const nextZoom = baseZoom * factor;
          if (typeof cam.setZoom === 'function' && cam.cameraType) {
            cam.setZoom(cam.cameraType, nextZoom);
          } else {
            cam.zoom = nextZoom;
          }
          cam.updateProjectionMatrix?.();
          app._requestRenderAutoMode?.();
        } else {
          app.setZoom(factor);
        }
      } catch {
        // Ignore if camera zoom unsupported on instance
      }
    };

    const initSpline = async () => {
      try {
        const app = new Application(canvas, { renderer: 'webgl' });
        appRef.current = app;
        await app.load('/spline/scene.splinecode');
        if (cancelled) {
          app.dispose();
          return;
        }
        readyRef.current = true;
        app.setBackgroundColor('rgba(0, 0, 0, 0)');
        app.setGlobalEvents(true);
        applyResponsiveZoom();
        setLoaded(true);
      } catch {
        if (!cancelled) {
          setLoadError(true);
        }
      }
    };

    void initSpline();
    window.addEventListener('resize', applyResponsiveZoom, { passive: true });

    // Pause Spline WebGL rendering when scrolled away to preserve GPU & battery
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        const app = appRef.current;
        if (!app || !readyRef.current) return;
        try {
          if (entry.isIntersecting) {
            if (app.isStopped) app.play();
          } else {
            if (!app.isStopped) app.stop();
          }
        } catch {
          // Ignore if runtime not ready yet
        }
      },
      { rootMargin: '250px', threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    return () => {
      cancelled = true;
      readyRef.current = false;
      window.removeEventListener('resize', applyResponsiveZoom);
      visibilityObserver.disconnect();
      if (appRef.current) {
        try {
          appRef.current.dispose();
        } catch {
          // Safe cleanup on unmount
        }
        appRef.current = null;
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

      {/* Soft bottom pedestal blend into dark backdrop without obscuring backdrop typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#01040b] via-[#01040b]/55 to-transparent"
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
