import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  FileText,
  ArrowUpRight,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO, AVAILABILITY_CONFIG, RESUME_CONFIG } from '../data/portfolioData';

interface ContactSectionProps {
  onStartEnquiry: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onStartEnquiry }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--fg)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Closing Headline & Enquiry CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          {/* Left Column: Closing Statement & Availability (Col 6) */}
          <div className="lg:col-span-6 space-y-6 reveal">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] block mb-2">
                Contact &amp; Availability
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--fg)] leading-[1.12]">
                Something Interesting Starts With a Conversation.
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted)] mt-3 max-w-xl leading-relaxed">
                Whether you are hiring for an engineering internship, exploring a collaboration, or planning a digital product, I would be glad to connect.
              </p>
            </div>

            {/* Configurable Availability Indicators */}
            <div className="p-5 rounded-2xl bg-[var(--panel)] border border-[var(--line)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] font-semibold">
                  Current Availability
                </span>
                <span className="text-[11px] text-[var(--muted)]">
                  {AVAILABILITY_CONFIG.location}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {AVAILABILITY_CONFIG.opportunities
                  .filter((o) => o.active)
                  .map((opp) => (
                    <div
                      key={opp.label}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--card)] border border-[var(--line)] text-xs text-[var(--fg)]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{opp.label}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Right Column: Project Enquiry Card & Direct Channels (Col 6) */}
          <div className="lg:col-span-6 space-y-5 reveal delay-75">
            {/* Multi-step Project Enquiry Trigger */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[var(--panel)] border border-[var(--line)] space-y-4">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Sparkles className="w-4 h-4" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                  Project Enquiry
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-[var(--fg)]">
                Have a Project in Mind? Let&rsquo;s Build It.
              </h3>
              <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                Use the guided 5-step enquiry wizard to share your project scope, budget range in INR, timeline, and contact details.
              </p>
              <button
                type="button"
                onClick={onStartEnquiry}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--btn-bg)] hover:opacity-90 text-[var(--btn-fg)] text-xs font-medium tracking-tight transition-opacity cursor-pointer"
              >
                <span>Start Project Enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Email Copy Box */}
            <div className="p-5 rounded-2xl bg-[var(--panel)] border border-[var(--line)] flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] font-semibold">
                  Email
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm text-[var(--fg)] font-semibold hover:text-[var(--accent)] transition-colors block mt-0.5 truncate max-w-[230px] sm:max-w-none"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2.5 rounded-full bg-[var(--card)] border border-[var(--line)] hover:border-[var(--accent)] text-[var(--muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-[var(--accent)]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Quick Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-[var(--panel)] hover:bg-[var(--card)] border border-[var(--line)] text-xs font-semibold text-[var(--fg)] flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Github className="w-3.5 h-3.5 text-[var(--accent)]" />
                  GitHub
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-[var(--panel)] hover:bg-[var(--card)] border border-[var(--line)] text-xs font-semibold text-[var(--fg)] flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5 text-[var(--accent)]" />
                  LinkedIn
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
              </a>

              <a
                href="#orynex"
                className="p-3.5 rounded-xl bg-[var(--panel)] hover:bg-[var(--card)] border border-[var(--line)] text-xs font-semibold text-[var(--fg)] flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-2">
                  <span className="text-[var(--accent)] font-bold">O.</span>
                  ORYNEX
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
              </a>

              {RESUME_CONFIG.isAvailable && (
                <a
                  href={RESUME_CONFIG.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={RESUME_CONFIG.fileName}
                  className="p-3.5 rounded-xl bg-[var(--panel)] hover:bg-[var(--card)] border border-[var(--line)] text-xs font-semibold text-[var(--fg)] flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
                    Resume
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
