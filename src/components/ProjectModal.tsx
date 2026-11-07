import React, { useEffect } from 'react';
import { X, Github, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D0F16] border border-white/[0.12] p-6 sm:p-8 text-left shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header & Status */}
        <div>
          <div className="flex items-center gap-2.5 mb-2 font-mono text-xs">
            <span
              className={
                project.status === 'Completed'
                  ? 'text-emerald-400 font-medium'
                  : project.status === 'In Development'
                  ? 'text-amber-400 font-medium'
                  : 'text-indigo-300 font-medium'
              }
            >
              ● {project.status}
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">{project.category}</span>
          </div>

          <h3 className="text-2xl font-bold text-white font-display">
            {project.name}
          </h3>
        </div>

        {/* 1. What the project does */}
        <div>
          <h4 className="text-xs font-mono text-slate-400 mb-1.5">
            What the Project Does
          </h4>
          <p className="text-sm text-slate-200 leading-relaxed">
            {project.fullDescription}
          </p>
        </div>

        {/* 2. Problem Addressed */}
        <div>
          <h4 className="text-xs font-mono text-slate-400 mb-1.5">
            Problem Addressed
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {project.problemAddressed}
          </p>
        </div>

        {/* 3. My Personal Contribution */}
        <div>
          <h4 className="text-xs font-mono text-slate-400 mb-1.5">
            Personal Contribution
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {project.myContribution}
          </p>
        </div>

        {/* Key Features */}
        {project.highlights && project.highlights.length > 0 && (
          <div>
            <h4 className="text-xs font-mono text-slate-400 mb-2">
              Implemented Features
            </h4>
            <div className="space-y-1.5">
              {project.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Architecture Components */}
        {project.architecture && project.architecture.length > 0 && (
          <div>
            <h4 className="text-xs font-mono text-slate-400 mb-2">
              Technical Structure
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.architecture.map((arch, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-xs text-slate-300 font-mono flex items-center gap-2"
                >
                  <span className="text-indigo-400">0{i + 1}.</span>
                  <span>{arch}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Technologies Used */}
        <div>
          <h4 className="text-xs font-mono text-slate-400 mb-1.5">
            Technologies Used
          </h4>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300 font-mono">
            {project.techTags.map((tech, i) => (
              <React.Fragment key={tech}>
                <span className="text-indigo-200">{tech}</span>
                {i < project.techTags.length - 1 && <span className="text-slate-600">·</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 5. Current Status Note */}
        <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-start gap-2.5 text-xs text-slate-300">
          <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-medium text-white">Development Status: </span>
            {project.statusNote}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.12] rounded-xl transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            Close (Esc)
          </button>
        </div>
      </div>
    </div>
  );
};
