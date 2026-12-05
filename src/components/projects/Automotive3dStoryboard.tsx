import { useState } from 'react';
import { IconCube } from '@tabler/icons-react';
import type { StoryboardScene } from '../../data/projectsData';

export function Automotive3dStoryboard({
  scenes,
  externalScene,
  onSceneChange,
}: {
  scenes: StoryboardScene[];
  externalScene?: number;
  onSceneChange?: (idx: number) => void;
}) {
  const [internalScene, setInternalScene] = useState(0);
  const sceneIdx = externalScene ?? internalScene;

  const setScene = (idx: number) => {
    setInternalScene(idx);
    onSceneChange?.(idx);
  };

  const currentScene = scenes[sceneIdx] ?? scenes[0];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-rose-400/25 bg-[#021229]/85 backdrop-blur-xl shadow-[0_28px_72px_rgba(0,8,24,0.8)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-rose-300">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          Scene {currentScene.step} / {scenes[scenes.length - 1].step} · {currentScene.title}
        </span>
        <span className="inline-flex items-center gap-1 rounded-md border border-rose-400/30 bg-rose-400/10 px-2 py-0.5 text-[10px] text-rose-200">
          <IconCube size={12} /> Concept Breakdown
        </span>
      </div>

      {/* Minimal Honest Storyboard Stage (no fabricated 3D asset) */}
      <div className="relative p-5 sm:p-6 space-y-2.5 bg-[radial-gradient(ellipse_at_70%_20%,rgba(251,55,128,0.1),transparent_60%)]">
        {scenes.map((s, idx) => {
          const isActive = idx === sceneIdx;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setScene(idx)}
              className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer ${
                isActive
                  ? 'border-rose-400/50 bg-rose-500/12 text-white'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-bold uppercase tracking-wider">
                  {s.step} · {s.title}
                </span>
                {isActive && (
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-300">
                    Active
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-300/90">{s.caption}</p>
            </button>
          );
        })}
      </div>

      <div className="border-t border-white/10 bg-[#010e20]/80 px-4 py-3">
        <p className="text-xs text-slate-300">
          Interactive 3D web architecture combining React, Three.js, Blender GLTF models and GSAP ScrollTrigger.
        </p>
      </div>
    </div>
  );
}
