import React, { useEffect } from 'react';
import { ArrowLeft, Download, ExternalLink, FileText, Moon, Sun } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData';

interface ResumePageProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onBack: () => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({ theme, onToggleTheme, onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
    >
      {/* Clean Minimal Top Bar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg) 82%, transparent)',
          borderColor: 'var(--line)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-[72px] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-transform duration-200 hover:-translate-x-0.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--panel)',
              borderColor: 'var(--line)',
              color: 'var(--fg)',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-full border cursor-pointer transition-opacity hover:opacity-80"
              style={{
                backgroundColor: 'var(--panel)',
                borderColor: 'var(--line)',
                color: 'var(--fg)',
              }}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={RESUME_CONFIG.path}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-medium transition-opacity hover:opacity-85"
              style={{
                backgroundColor: 'var(--panel)',
                borderColor: 'var(--line)',
                color: 'var(--fg)',
              }}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>

            <a
              href={RESUME_CONFIG.path}
              download={RESUME_CONFIG.fileName}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--btn-bg)',
                color: 'var(--btn-fg)',
              }}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Viewer Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'var(--muted)' }}
            >
              Curriculum Vitae · PDF
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-1">
              {PERSONAL_INFO.name} — Resume
            </h1>
          </div>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            {RESUME_CONFIG.fileName} · Updated {RESUME_CONFIG.lastUpdated}
          </p>
        </div>

        <div
          className="flex-1 min-h-[600px] h-[78vh] rounded-2xl border overflow-hidden shadow-lg"
          style={{
            backgroundColor: 'var(--panel)',
            borderColor: 'var(--line)',
          }}
        >
          <object
            data={`${RESUME_CONFIG.path}#view=FitH`}
            type="application/pdf"
            aria-label={`${PERSONAL_INFO.name} Resume PDF`}
            className="w-full h-full block"
          >
            <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center space-y-4">
              <FileText className="w-10 h-10" style={{ color: 'var(--accent)' }} />
              <div className="space-y-1 max-w-md">
                <p className="text-base font-semibold">
                  Inline PDF preview is unavailable on this browser
                </p>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                  Open the PDF in a new browser tab or download the file directly to view it.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={RESUME_CONFIG.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--card)',
                    borderColor: 'var(--line)',
                    color: 'var(--fg)',
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open in New Tab</span>
                </a>
                <a
                  href={RESUME_CONFIG.path}
                  download={RESUME_CONFIG.fileName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--btn-bg)',
                    color: 'var(--btn-fg)',
                  }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </main>
    </div>
  );
};
