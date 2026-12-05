import { useEffect, useRef, useState } from 'react';
import { IconBroadcast, IconWaveSine } from '@tabler/icons-react';
import dronePhoto from '../../../Project/drone.jpeg';
import type { StoryboardScene } from '../../data/projectsData';
import { useInViewport } from './useInViewport';

export function AgriDroneStoryboard({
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
    }, 3500);
    return () => window.clearInterval(timer);
  }, [inView, autoPlay, externalScene, scenes.length]);

  const currentScene = scenes[sceneIdx] ?? scenes[0];

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl border border-emerald-400/25 bg-[#021229]/85 backdrop-blur-xl shadow-[0_28px_72px_rgba(0,8,24,0.8)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Scene {currentScene.step} / {scenes[scenes.length - 1].step} · {currentScene.title}
        </span>
        <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-200">
          Hardware Prototype
        </span>
      </div>

      {/* Real Drone Hardware Photo Stage */}
      <div className="relative h-[360px] sm:h-[420px] w-full flex items-center justify-center bg-[#061321] overflow-hidden p-2 sm:p-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.14), transparent 65%)',
          }}
        />

        <img
          src={dronePhoto}
          alt="Custom quadcopter prototype with onboard power regulation, charging module and ultrasonic/sensor hardware"
          decoding="sync"
          draggable={false}
          className="relative h-full w-auto max-w-full rounded-2xl object-contain select-none transition-transform duration-700"
          style={{
            transform: sceneIdx === 2 ? 'scale(1.03)' : 'scale(1)',
          }}
        />

        {/* Scene 4 & 5 Technical Telemetry Labels */}
        {sceneIdx >= 3 && (
          <div className="pointer-events-none absolute left-4 bottom-4 flex flex-col gap-2">
            <div className="glass-explanation-box rounded-xl px-3 py-2 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-cyan-300">
                <IconBroadcast size={14} />
                <span>LoRa SX1278 Link Study</span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-300">
                Drone ↔ Ground Control Station concept
              </p>
            </div>
            <div className="glass-explanation-box rounded-xl px-3 py-2 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-300">
                <IconWaveSine size={14} />
                <span>Ultrasonic Deterrence Study</span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-300">
                Experimental acoustic animal deterrence concept
              </p>
            </div>
          </div>
        )}
      </div>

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
                  ? 'border-emerald-400/60 bg-emerald-400/20 text-emerald-200'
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
