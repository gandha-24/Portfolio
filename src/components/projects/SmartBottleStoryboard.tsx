import { useEffect, useRef, useState } from 'react';
import { IconDeviceMobile, IconFlame, IconSnowflake, IconTemperature, IconWifi } from '@tabler/icons-react';
import bottleCutawayImg from '../../assets/optimized/bottle.webp';
import type { StoryboardScene } from '../../data/projectsData';
import { useInViewport } from './useInViewport';

export function SmartBottleStoryboard({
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
  const [mode, setMode] = useState<'heat' | 'cool'>('heat');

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
      className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#021229]/85 backdrop-blur-xl shadow-[0_28px_72px_rgba(0,8,24,0.8)]"
    >
      {/* Top telemetry bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-cyan-300">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          Scene {currentScene.step} / {scenes[scenes.length - 1].step} · {currentScene.title}
        </span>
        <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] text-amber-200">
          Prototype Cutaway
        </span>
      </div>

      {/* Real Bottle.png Cutaway Stage + Scene Hotspots */}
      <div className="relative h-[360px] sm:h-[420px] w-full flex items-center justify-center bg-[#0c0d11] overflow-hidden p-3">
        {/* Subtle studio glow matching active Heating / Cooling / Cutaway scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              sceneIdx === 4 && mode === 'heat'
                ? 'radial-gradient(circle at 50% 52%, rgba(249, 115, 22, 0.16), transparent 62%)'
                : 'radial-gradient(circle at 50% 52%, rgba(34, 211, 238, 0.14), transparent 62%)',
          }}
        />

        <img
          src={bottleCutawayImg}
          alt="Smart Temperature-Controlled Bottle internal cutaway showing stainless chamber, DS18B20 probe, TEC1-12715 Peltier, heatsink fan, ESP32, IBT-2 and 4x 32700 LiFePO4 cells"
          decoding="sync"
          draggable={false}
          className="relative h-full w-auto max-w-full object-contain select-none transition-transform duration-700"
          style={{
            transform: sceneIdx === 1 || sceneIdx === 2 ? 'scale(1.04)' : 'scale(1)',
          }}
        />

        {/* Scene 2: Internal Hardware Stack Callout */}
        {sceneIdx === 1 && (
          <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-cyan-400/30 bg-[#021630]/90 px-3 py-2 text-[11px] text-slate-200 backdrop-blur-md">
            <p className="font-semibold text-cyan-300">Internal Power &amp; Thermal Stack</p>
            <p className="text-slate-300">TEC1-12715 • Heatsink Fan • 4×32700 LiFePO4</p>
          </div>
        )}

        {/* Scene 3: DS18B20 & AHT20 Sensor Telemetry */}
        {sceneIdx >= 2 && sceneIdx <= 4 && (
          <div className="pointer-events-none absolute left-4 top-4 space-y-2">
            <div className="glass-explanation-box rounded-xl px-3 py-2 text-xs">
              <div className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                <IconTemperature size={14} />
                <span>DS18B20 Water Probe</span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-200">
                {mode === 'heat' ? 'Heating Mode Tested' : 'Cooling Mode Refining'}
              </p>
            </div>
            <div className="glass-explanation-box rounded-xl px-3 py-2 text-xs">
              <div className="flex items-center gap-1.5 text-rose-300 font-semibold">
                <IconTemperature size={14} />
                <span>AHT20 Ambient Sensor</span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-300">External thermal reference</p>
            </div>
          </div>
        )}

        {/* Scene 4 & 5: ESP32 Link & Smartphone Heat/Cool Controls */}
        {(sceneIdx === 3 || sceneIdx === 4) && (
          <div className="absolute right-4 bottom-4 w-[196px] rounded-2xl border border-cyan-400/30 bg-[#031938]/92 p-3 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
              <span className="inline-flex items-center gap-1">
                <IconDeviceMobile size={13} /> Blynk / Kotlin
              </span>
              <IconWifi size={13} className="text-emerald-400" />
            </div>

            {sceneIdx === 3 ? (
              <p className="mt-2 text-[11px] leading-relaxed text-slate-200">
                ESP32 + IBT-2 syncing DS18B20 &amp; AHT20 telemetry with smartphone app.
              </p>
            ) : (
              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setMode('heat')}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                    mode === 'heat'
                      ? 'border-orange-400/60 bg-orange-500/20 text-orange-200'
                      : 'border-white/10 bg-white/[0.04] text-slate-300'
                  }`}
                >
                  <IconFlame size={15} />
                  <span>Heat</span>
                  <span className="text-[8px] font-normal text-emerald-300">Tested</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('cool')}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                    mode === 'cool'
                      ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                      : 'border-white/10 bg-white/[0.04] text-slate-300'
                  }`}
                >
                  <IconSnowflake size={15} />
                  <span>Cool</span>
                  <span className="text-[8px] font-normal text-amber-300">Refining</span>
                </button>
              </div>
            )}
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
                  ? 'border-cyan-400/60 bg-cyan-400/20 text-cyan-200'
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
