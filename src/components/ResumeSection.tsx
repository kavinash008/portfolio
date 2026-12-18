import React from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData';

export const ResumeSection: React.FC = () => {
  if (!RESUME_CONFIG.isAvailable) return null;

  return (
    <section
      id="resume"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--fg)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 text-left reveal">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] block mb-2">
              Curriculum Vitae · PDF
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--fg)]">
              Resume &amp; Credentials
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] mt-2 max-w-2xl leading-relaxed">
              Review {PERSONAL_INFO.name}&rsquo;s academic background, technical skills, projects, and verified achievements directly below or download a copy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME_CONFIG.path}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--panel)] hover:bg-[var(--card)] border border-[var(--line)] text-[var(--fg)] text-xs font-medium tracking-tight transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Resume</span>
            </a>

            <a
              href={RESUME_CONFIG.path}
              download={RESUME_CONFIG.fileName}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--btn-bg)] hover:opacity-90 text-[var(--btn-fg)] text-xs font-medium tracking-tight transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Embedded PDF Preview Frame */}
        <div className="rounded-2xl bg-[var(--panel)] border border-[var(--line)] overflow-hidden shadow-lg reveal delay-75">
          {/* Document Bar */}
          <div className="px-4 sm:px-6 py-3.5 border-b border-[var(--line)] bg-[var(--card)] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[var(--fg)] font-medium">
              <FileText className="w-4 h-4 text-[var(--accent)]" />
              <span>{RESUME_CONFIG.fileName}</span>
            </div>
            <span className="text-[11px] text-[var(--muted)]">
              Updated {RESUME_CONFIG.lastUpdated}
            </span>
          </div>

          {/* PDF Viewer with Graceful Fallback */}
          <div className="w-full h-[460px] sm:h-[640px] lg:h-[780px] bg-[var(--bg)]">
            <object
              data={`${RESUME_CONFIG.path}#view=FitH`}
              type="application/pdf"
              aria-label={`${PERSONAL_INFO.name} Resume PDF Preview`}
              className="w-full h-full block"
            >
              <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                <FileText className="w-10 h-10 text-[var(--accent)]" />
                <div className="space-y-1 max-w-md">
                  <p className="text-base font-semibold text-[var(--fg)]">
                    Inline PDF preview is unavailable on this browser
                  </p>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    Open the PDF in a new browser tab or download it directly to view the full resume.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={RESUME_CONFIG.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--fg)] text-xs font-medium"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Resume</span>
                  </a>
                  <a
                    href={RESUME_CONFIG.path}
                    download={RESUME_CONFIG.fileName}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] text-xs font-medium"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>
            </object>
          </div>
        </div>
      </div>
    </section>
  );
};
