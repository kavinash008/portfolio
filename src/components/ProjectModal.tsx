import React, { useEffect } from 'react';
import { X, Github, ExternalLink, CheckCircle } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#080F20]/85 transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm bg-[#101F46] border border-[#243F75] p-6 sm:p-8 text-left shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 p-2 rounded-sm text-[#AEBBCB] hover:text-[#E8EDF4] hover:bg-[#243F75] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pr-10">
          <div className="flex items-center gap-2.5 mb-2 font-label text-xs uppercase tracking-wider">
            <span className="font-semibold text-[#C6A15B]">● {project.status}</span>
            <span className="text-[#526985]">/</span>
            <span className="text-[#AEBBCB]">{project.category}</span>
          </div>

          <h3 id="modal-title" className="text-2xl sm:text-3xl font-semibold text-[#E8EDF4] font-serif">
            {project.name}
          </h3>
          <p className="text-xs font-label text-[#AEBBCB] mt-1">
            {project.statusNote}
          </p>
        </div>

        {/* Optional Thumbnail Preview */}
        {project.thumbnailUrl && (
          <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#243F75] bg-[#080F20]">
            <img
              src={project.thumbnailUrl}
              alt={project.thumbnailAlt || `${project.name} screenshot`}
              className="w-full h-full object-cover object-top block"
            />
          </div>
        )}

        {/* Overview */}
        <div className="p-4 rounded-sm bg-[#080F20]/80 border border-[#243F75]">
          <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#C6A15B] mb-1.5">
            Project Overview
          </h4>
          <p className="text-sm text-[#E8EDF4] leading-relaxed">
            {project.overview}
          </p>
        </div>

        {/* Purpose */}
        <div>
          <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#C6A15B] mb-1.5">
            Purpose
          </h4>
          <p className="text-sm text-[#AEBBCB] leading-relaxed">
            {project.purpose}
          </p>
        </div>

        {/* Implementation */}
        <div className="p-4 rounded-sm bg-[#080F20]/80 border-l-2 border-[#C6A15B]">
          <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#E8EDF4] mb-1">
            Implementation
          </h4>
          <p className="text-sm text-[#AEBBCB] leading-relaxed">
            {project.implementation}
          </p>
        </div>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div>
            <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#C6A15B] mb-2.5">
              Key Functionality
            </h4>
            <div className="space-y-2">
              {project.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E8EDF4]">
                  <CheckCircle className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technologies */}
        <div className="pt-4 border-t border-[#243F75]">
          <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#AEBBCB] mb-2.5">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techTags.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-sm bg-[#080F20] border border-[#243F75] text-[#E8EDF4] text-xs font-label font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#243F75] flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-label font-semibold uppercase tracking-wider text-[#AEBBCB] hover:text-[#E8EDF4] cursor-pointer"
          >
            Close [Esc]
          </button>

          <div className="flex items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#243F75] hover:bg-[#526985] text-[#E8EDF4] text-xs font-label font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#C6A15B] hover:bg-[#E8EDF4] text-[#080F20] text-xs font-label font-semibold uppercase tracking-[0.12em] transition-colors"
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
