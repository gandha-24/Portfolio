import { useEffect, useRef, useState } from 'react';
import { IconArrowRight, IconCode, IconCpu, IconTerminal2 } from '@tabler/icons-react';
import type { StoryboardScene } from '../../data/projectsData';
import { useInViewport } from './useInViewport';

const LOCAL_MODELS = [
  { name: 'Qwen 2.5 VL', tag: 'Multimodal Vision' },
  { name: 'DeepSeek Coder', tag: 'Code Generation' },
  { name: 'Llama 3.1', tag: 'General Reasoning' },
  { name: 'Mistral', tag: 'Fast Local Inference' },
  { name: 'Qwen 2.5 Coder', tag: 'Dev Automation' },
] as const;

export function LocalLlmStoryboard({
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
  const [selectedModel, setSelectedModel] = useState<string>('Qwen 2.5 Coder');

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
      className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-[#021229]/85 backdrop-blur-xl shadow-[0_28px_72px_rgba(0,8,24,0.8)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-sky-300">
          <span className="h-2 w-2 rounded-full bg-sky-400" />
          Scene {currentScene.step} / {scenes[scenes.length - 1].step} · {currentScene.title}
        </span>
        <span className="rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[10px] text-sky-200">
          1 Active Model Per Inference
        </span>
      </div>

      {/* Futuristic Local Workstation Stage */}
      <div className="relative h-[340px] sm:h-[390px] w-full p-4 sm:p-5 flex flex-col justify-between bg-[radial-gradient(ellipse_at_70%_25%,rgba(56,189,248,0.16),transparent_60%)]">
        {/* Top Workstation Header */}
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#010c1c]/85 px-3.5 py-2 text-[11px] font-mono text-slate-300">
          <span className="inline-flex items-center gap-2 text-cyan-300">
            <IconTerminal2 size={14} />
            <span>ollama://localhost:11434</span>
          </span>
          <span className="text-[10px] text-emerald-300">
            {sceneIdx >= 1 ? 'RUNTIME READY' : 'BOOTING NODE'}
          </span>
        </div>

        {/* Scene 3+: Selectable Local Model Modules */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-2">
          {LOCAL_MODELS.map((m) => {
            const isSelected = selectedModel === m.name;
            return (
              <button
                key={m.name}
                type="button"
                onClick={() => setSelectedModel(m.name)}
                className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-cyan-400/60 bg-cyan-400/15 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                } ${sceneIdx < 2 ? 'opacity-35' : 'opacity-100'}`}
              >
                <p className="text-[11px] font-bold text-white truncate">{m.name}</p>
                <p className="text-[9.5px] text-slate-400 truncate">{m.tag}</p>
              </button>
            );
          })}
        </div>

        {/* Scene 4 & 5: Request -> Active Local Model Pipeline */}
        <div className="glass-explanation-box rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-slate-200">
            UI / Python
          </span>
          <IconArrowRight
            size={15}
            className={`transition-colors ${sceneIdx >= 3 ? 'text-cyan-300' : 'text-slate-600'}`}
          />
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono transition-colors ${
              sceneIdx >= 4
                ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                : 'border-white/10 bg-white/[0.04] text-slate-400'
            }`}
          >
            <IconCpu size={13} />
            <span>{selectedModel}</span>
          </span>
          <IconArrowRight
            size={15}
            className={`transition-colors ${sceneIdx >= 4 ? 'text-emerald-300' : 'text-slate-600'}`}
          />
          <span
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono transition-colors ${
              sceneIdx === 5
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                : 'border-white/10 bg-white/[0.04] text-slate-400'
            }`}
          >
            <IconCode size={13} />
            <span>Local Output</span>
          </span>
        </div>

        {/* Scene 6: Code-Generation Workflow Output */}
        <div className="rounded-xl border border-white/10 bg-[#010b19]/90 p-3 font-mono text-[10.5px] sm:text-[11px] leading-relaxed text-slate-300">
          <p className="text-cyan-400"># Local inference via Python + Ollama ({selectedModel})</p>
          <p className="text-slate-200">
            response = ollama.chat(model=&quot;{selectedModel.toLowerCase().replaceAll(' ', '-')}&quot;, messages=[...])
          </p>
          <p className={sceneIdx >= 4 ? 'text-emerald-300' : 'text-slate-500'}>
            {sceneIdx === 5
              ? '-> Generated automation helper locally without cloud API call.'
              : '-> Running single active model locally on workstation...'}
          </p>
        </div>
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
                  ? 'border-sky-400/60 bg-sky-400/20 text-sky-200'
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
