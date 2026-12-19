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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#0F0E0E]/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 text-left shadow-2xl space-y-6"
        style={{
          backgroundColor: 'var(--panel)',
          borderColor: 'var(--line)',
          color: 'var(--fg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-5 right-5 p-2 rounded-full border transition-colors cursor-pointer"
          style={{
            borderColor: 'var(--line)',
            color: 'var(--muted)',
          }}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pr-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-medium mb-2" style={{ color: 'var(--muted)' }}>
            <span>Project {project.number}</span>
            <span>·</span>
            <span>{project.status}</span>
            <span>·</span>
            <span>{project.category}</span>
          </div>

          <h3 id="modal-title" className="text-2xl sm:text-3xl font-semibold">
            {project.name}
          </h3>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
            {project.statusNote}
          </p>
        </div>

        {project.thumbnailUrl && (
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border" style={{ borderColor: 'var(--line)' }}>
            <img
              src={project.thumbnailUrl}
              alt={project.thumbnailAlt || `${project.name} screenshot`}
              className="w-full h-full object-cover object-center block"
            />
          </div>
        )}

        <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-line)' }}>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--muted)' }}>
            Project Overview
          </h4>
          <p className="text-sm leading-relaxed">{project.overview}</p>
        </div>

        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--muted)' }}>
            Problem &amp; Purpose
          </h4>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            {project.purpose}
          </p>
        </div>

        <div className="p-4 rounded-xl border-l-2" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--fg)' }}>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1">
            My Contribution &amp; Implementation
          </h4>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            {project.implementation}
          </p>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-2.5" style={{ color: 'var(--muted)' }}>
              Key Highlights
            </h4>
            <div className="space-y-2">
              {project.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                  <span className="leading-relaxed">{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t" style={{ borderColor: 'var(--line)' }}>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-2.5" style={{ color: 'var(--muted)' }}>
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techTags.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full border text-xs font-medium"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--line)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--line)' }}>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider cursor-pointer"
            style={{ color: 'var(--muted)' }}
          >
            Close [Esc]
          </button>

          <div className="flex items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium"
                style={{ borderColor: 'var(--line)' }}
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
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: 'var(--btn-bg)',
                  color: 'var(--btn-fg)',
                }}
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
