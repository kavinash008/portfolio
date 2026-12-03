import React, { useEffect } from 'react';
import { X, Github, CheckCircle } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#112250]/65 transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm bg-[#F5F0E9] border border-[#112250] p-6 sm:p-8 text-left shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 p-2 rounded-sm text-[#3C5070] hover:text-[#112250] hover:bg-[#D8CBC2]/35 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pr-10">
          <div className="flex items-center gap-2.5 mb-2 font-label text-xs uppercase tracking-wider">
            <span className="font-semibold text-[#112250]">● {project.status}</span>
            <span className="text-[#D8CBC2]">/</span>
            <span className="text-[#3C5070]">{project.category}</span>
          </div>

          <h3 id="modal-title" className="text-2xl sm:text-3xl font-semibold text-[#112250] font-serif">
            {project.name}
          </h3>
          <p className="text-xs font-label text-[#3C5070] mt-1">
            {project.statusNote}
          </p>
        </div>

        {/* Overview */}
        <div className="p-4 rounded-sm bg-white/75 border border-[#D8CBC2]">
          <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#3C5070] mb-1.5">
            Project Overview
          </h4>
          <p className="text-sm text-[#112250] leading-relaxed">
            {project.overview}
          </p>
        </div>

        {/* Purpose */}
        <div>
          <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#3C5070] mb-1.5">
            Purpose
          </h4>
          <p className="text-sm text-[#3C5070] leading-relaxed">
            {project.purpose}
          </p>
        </div>

        {/* Implementation */}
        <div className="p-4 rounded-sm bg-white/75 border-l-2 border-[#112250]">
          <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#112250] mb-1">
            Implementation
          </h4>
          <p className="text-sm text-[#3C5070] leading-relaxed">
            {project.implementation}
          </p>
        </div>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div>
            <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#3C5070] mb-2.5">
              Key Functionality
            </h4>
            <div className="space-y-2">
              {project.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#112250]">
                  <CheckCircle className="w-4 h-4 text-[#3C5070] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technologies */}
        <div className="pt-4 border-t border-[#D8CBC2]">
          <h4 className="text-[11px] font-label font-semibold uppercase tracking-[0.16em] text-[#3C5070] mb-2.5">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techTags.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-sm bg-[#D8CBC2]/35 border border-[#D8CBC2] text-[#112250] text-xs font-label font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#D8CBC2] flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-label font-semibold uppercase tracking-wider text-[#3C5070] hover:text-[#112250] cursor-pointer"
          >
            Close [Esc]
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#112250] hover:bg-[#3C5070] text-[#F5F0E9] text-xs font-label font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-[#E0C68F]" />
              <span>View on GitHub</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
