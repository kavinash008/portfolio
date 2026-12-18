import React from 'react';
import { ArrowUpRight, Layers, Users } from 'lucide-react';
import { ORYNEX_INFO } from '../data/portfolioData';

interface OrynexSectionProps {
  onStartEnquiry: (defaultScope?: string) => void;
}

export const OrynexSection: React.FC<OrynexSectionProps> = ({ onStartEnquiry }) => {
  return (
    <section
      id="orynex"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[var(--line)] bg-[var(--panel)] text-[var(--fg)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 text-left reveal">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] block mb-2">
              Entrepreneurship · Venture
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--card)] border border-[var(--line)] font-semibold text-xl text-[var(--fg)]">
                O.
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--fg)]">
                {ORYNEX_INFO.name}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--muted)] mt-3 max-w-2xl leading-relaxed">
              {ORYNEX_INFO.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="px-4 py-2.5 rounded-full bg-[var(--card)] border border-[var(--line)] text-xs flex items-center gap-2.5">
              <Users className="w-4 h-4 text-[var(--accent)]" />
              <div>
                <span className="text-[var(--muted)]">Founded by </span>
                <strong className="text-[var(--fg)] font-semibold">{ORYNEX_INFO.founder}</strong>
                <span className="text-[var(--muted)]"> &amp; </span>
                <strong className="text-[var(--fg)] font-semibold">{ORYNEX_INFO.coFounder}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onStartEnquiry('Website')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--btn-bg)] hover:opacity-90 text-[var(--btn-fg)] text-xs font-medium tracking-tight transition-opacity cursor-pointer"
            >
              <span>Work with ORYNEX</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Services & Selected Work */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          {/* Services (Col 8) */}
          <div className="lg:col-span-8 reveal delay-75">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)] mb-4">
              Core Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ORYNEX_INFO.services.map((service) => (
                <div
                  key={service.title}
                  className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--line)] hover:border-[var(--accent)] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Layers className="w-4 h-4 text-[var(--accent)]" />
                      <h4 className="text-lg font-semibold text-[var(--fg)]">
                        {service.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Work (Col 4) */}
          <div className="lg:col-span-4 reveal delay-150">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)] mb-4">
              Selected Venture Work
            </h3>
            <div className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--line)] space-y-4">
              {ORYNEX_INFO.selectedWork.map((work) => (
                <a
                  key={work.title}
                  href={work.url}
                  target={work.url.startsWith('http') ? '_blank' : undefined}
                  rel={work.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--line)] hover:border-[var(--accent)] transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                      {work.title}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)] group-hover:text-[var(--fg)]" />
                  </div>
                  <p className="text-[11px] text-[var(--muted)] mt-1">
                    {work.category}
                  </p>
                </a>
              ))}

              <div className="pt-2 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => onStartEnquiry()}
                  className="w-full py-2.5 px-4 rounded-full bg-[var(--btn-bg)] hover:opacity-90 text-[var(--btn-fg)] text-xs font-medium tracking-tight transition-opacity cursor-pointer"
                >
                  Start an ORYNEX Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
