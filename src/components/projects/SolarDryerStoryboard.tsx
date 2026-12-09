import { useEffect, useRef, useState } from 'react';
import { IconSun, IconTemperature, IconWind } from '@tabler/icons-react';
import solarAgarbatiImg from '../../assets/optimized/solar-agarbati.webp';
import type { StoryboardScene } from '../../data/projectsData';
import { useInViewport } from './useInViewport';

export function SolarDryerStoryboard({
  scenes,
  externalScene,
  onSceneChange,
}: {
  scenes: StoryboardScene[];
  externalScene?: number;
  onSceneChange?: (idx: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(containerRef);
  const [internalScene, setInternalScene] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const sceneIdx = externalScene ?? internalScene;
  const setScene = (idx: number) => {
    setAutoPlay(false);
    setInternalScene(idx);
    onSceneChange?.(idx);
  };

  useEffect(() => {
    if (!inView || !autoPlay || externalScene !== undefined) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setInternalScene((prev) => (prev + 1) % scenes.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [inView, autoPlay, externalScene, scenes.length]);

  const currentScene = scenes[sceneIdx] ?? scenes[0];

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-[#021229]/85 backdrop-blur-xl shadow-[0_28px_72px_rgba(0,8,24,0.8)]"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-amber-300">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Scene {currentScene.step} / {scenes[scenes.length - 1].step} · {currentScene.title}
        </span>
        <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 text-[10px] text-cyan-200">
          Design Sizing Concept
        </span>
      </div>

      {/* Real Solar Agarbati.png System Visual + Interactive Callout Overlays */}
      <div className="relative h-[360px] sm:h-[420px] w-full flex items-center justify-center bg-[#091524] overflow-hidden p-2 sm:p-3">
        <img
          src={solarAgarbatiImg}
          alt="AgroNova+ Solar Agarbatti Drying and Packaging System showing multi-tier heated chamber, DC fans, heating element and packaging unit"
          decoding="sync"
          draggable={false}
          className="h-full w-full rounded-2xl object-contain select-none transition-transform duration-700"
          style={{
            transform: sceneIdx === 6 ? 'scale(1.03)' : 'scale(1)',
          }}
        />

        {/* Scene Stage Highlight Badges */}
        <div className="pointer-events-none absolute left-4 top-4 flex flex-col gap-1.5 text-[10px]">
          <div className="rounded-lg border border-amber-400/35 bg-[#02142b]/88 px-2.5 py-1.5 text-amber-200 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <IconSun size={13} /> Est. Input: 2.0 kW (2.5 m² / 800 W/m²)
            </span>
          </div>
          {sceneIdx >= 2 && (
            <div className="rounded-lg border border-cyan-400/35 bg-[#02142b]/88 px-2.5 py-1.5 text-cyan-200 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <IconTemperature size={13} /> Target: 40–50°C (ESP32 + MCP9808)
              </span>
            </div>
          )}
          {sceneIdx >= 3 && (
            <div className="rounded-lg border border-white/20 bg-[#02142b]/88 px-2.5 py-1.5 text-slate-200 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <IconWind size={13} /> 8 kg Batch · ~1.91 kg Water · 4–6 hrs Est.
              </span>
            </div>
          )}
        </div>

        {/* Scene 7: Packaging Unit Focus */}
        {sceneIdx === 6 && (
          <div className="pointer-events-none absolute right-4 bottom-4 rounded-xl border border-cyan-400/35 bg-[#02142b]/90 px-3 py-2 text-[11px] font-semibold text-cyan-200 backdrop-blur-md">
            Drying Trays → Automated Packaging Unit
          </div>
        )}
      </div>

      {/* Caption & Interactive Scene Scrubber */}
      <div className="border-t border-white/10 bg-[#010e20]/80 px-4 py-3">
        <p className="text-xs text-slate-200">{currentScene.caption}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {scenes.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setScene(idx)}
              className={`rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                idx === sceneIdx
                  ? 'border-amber-400/60 bg-amber-400/20 text-amber-200'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {s.step}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
