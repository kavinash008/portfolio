import React, { useEffect } from 'react';
import { X, Github, ExternalLink, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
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
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#242923]/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF9F5] border-2 border-[#123B2F] p-6 sm:p-8 text-left shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 p-2 rounded-lg text-[#575E55] hover:text-[#123B2F] hover:bg-[#F0EEE6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header & Status */}
        <div className="pr-10">
          <div className="flex items-center gap-2.5 mb-2 font-mono text-xs">
            <span
              className={`font-semibold ${
                project.status === 'Completed'
                  ? 'text-[#175C46]'
                  : project.status === 'In Development'
                  ? 'text-[#C6A15B]'
                  : 'text-[#123B2F]'
              }`}
            >
              ● {project.status}
            </span>
            <span className="text-[#8A9287]">·</span>
            <span className="text-[#575E55]">{project.category}</span>
          </div>

          <h3 id="modal-title" className="text-2xl sm:text-3xl font-bold text-[#123B2F] font-serif">
            {project.name}
          </h3>
          <p className="text-xs font-mono text-[#8A9287] mt-1">
            {project.statusNote}
          </p>
        </div>

        {/* 1. What the project does */}
        <div className="p-4 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5]">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#123B2F] mb-1.5">
            System Overview & Architecture
          </h4>
          <p className="text-sm text-[#242923] leading-relaxed">
            {project.fullDescription}
          </p>
        </div>

        {/* 2. Problem Addressed */}
        <div>
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#C6A15B] mb-1.5">
            Problem Statement
          </h4>
          <p className="text-sm text-[#575E55] leading-relaxed">
            {project.problemAddressed}
          </p>
        </div>

        {/* 3. My Personal Contribution */}
        <div className="p-4 rounded-xl bg-[#FFFFFF] border-l-4 border-[#123B2F] shadow-xs">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#123B2F] mb-1">
            Engineering Contribution
          </h4>
          <p className="text-sm text-[#242923] leading-relaxed">
            {project.myContribution}
          </p>
        </div>

        {/* Key Features */}
        {project.highlights && project.highlights.length > 0 && (
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#575E55] mb-2">
              Key Technical Features
            </h4>
            <div className="space-y-2">
              {project.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#242923]">
                  <CheckCircle className="w-4 h-4 text-[#175C46] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="pt-4 border-t border-[#E5E1D5]">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#575E55] mb-2">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techTags.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-[#F0EEE6] border border-[#E5E1D5] text-[#123B2F] text-xs font-mono font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="pt-4 border-t border-[#E5E1D5] flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono font-semibold text-[#575E55] hover:text-[#123B2F] cursor-pointer"
          >
            Close Modal [Esc]
          </button>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#123B2F] hover:bg-[#175C46] text-[#FAF9F5] text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View on GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
