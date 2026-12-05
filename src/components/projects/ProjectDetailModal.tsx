import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IconCheck, IconLayersIntersect, IconX } from '@tabler/icons-react';
import type { ProjectItem } from '../../data/projectsData';
import { SmartBottleStoryboard } from './SmartBottleStoryboard';
import { SolarDryerStoryboard } from './SolarDryerStoryboard';
import { AgriDroneStoryboard } from './AgriDroneStoryboard';
import { LocalLlmStoryboard } from './LocalLlmStoryboard';

function renderProjectVisual(project: ProjectItem) {
  switch (project.id) {
    case 'smart-temperature-bottle':
      return <SmartBottleStoryboard scenes={project.storyboardScenes} />;
    case 'agronova-solar-dryer':
      return <SolarDryerStoryboard scenes={project.storyboardScenes} />;
    case 'agricultural-drone-concept':
      return <AgriDroneStoryboard scenes={project.storyboardScenes} />;
    case 'local-llm-experimentation':
      return <LocalLlmStoryboard scenes={project.storyboardScenes} />;
    case 'immersive-3d-websites':
      return null;
    default:
      return null;
  }
}

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#010a18]/85 p-3 sm:p-6 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-skill-card relative max-h-[92dvh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/15 p-5 sm:p-8 lg:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 font-display text-xs font-bold tracking-[0.16em] text-cyan-300">
                    PROJECT {project.number}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-200 transition-colors hover:border-white/35 hover:bg-white/[0.12] hover:text-white cursor-pointer"
              >
                <IconX size={20} />
              </button>
            </div>

            {/* Interactive Visual Demonstration inside Modal */}
            <div className="mt-6">{renderProjectVisual(project)}</div>

            {/* Overview, Problem & Approach */}
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="glass-explanation-box rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                  Overview
                </p>
                <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-slate-200">
                  {project.detail.overview}
                </p>
              </div>
              <div className="glass-explanation-box rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-300">
                  Problem Addressed
                </p>
                <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-slate-200">
                  {project.detail.problem}
                </p>
              </div>
              <div className="glass-explanation-box rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300">
                  My Approach
                </p>
                <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-slate-200">
                  {project.detail.approach}
                </p>
              </div>
            </div>

            {/* Specs / Hardware / Design Calculations (when applicable) */}
            {project.detail.specs && (
              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
                  {project.detail.specsLabel}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.detail.specs.map((sp) => (
                    <div key={sp.label} className="glass-explanation-box rounded-xl p-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {sp.label}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-white">{sp.value}</p>
                      {sp.note && <p className="mt-0.5 text-[11px] text-slate-300">{sp.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Architecture & Development Process */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="glass-explanation-box rounded-2xl p-5">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                  <IconLayersIntersect size={15} />
                  <span>System Architecture</span>
                </p>
                <ul className="mt-3 space-y-2">
                  {project.detail.architecture.map((line, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-explanation-box rounded-2xl p-5">
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                  <IconCheck size={15} />
                  <span>Development Process &amp; Contribution</span>
                </p>
                <ul className="mt-3 space-y-2">
                  {project.detail.developmentProcess.map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                      <span className="font-mono text-[11px] font-bold text-emerald-300">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technologies & Honest Status Footer */}
            <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-300 sm:max-w-sm sm:text-right">
                <span className="font-semibold text-white">Status: </span>
                {project.status}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
