import React, { useState, useEffect } from 'react';
import { X, ArrowRight, ArrowLeft, CheckCircle2, Mail, ExternalLink, AlertCircle } from 'lucide-react';
import { ENQUIRY_CONFIG, PERSONAL_INFO } from '../data/portfolioData';

interface ProjectEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialScope?: string;
}

export const ProjectEnquiryModal: React.FC<ProjectEnquiryModalProps> = ({
  isOpen,
  onClose,
  initialScope,
}) => {
  const [step, setStep] = useState<number>(1);
  const [projectType, setProjectType] = useState<string>(initialScope || '');
  const [budget, setBudget] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('');
  const [clientType, setClientType] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [openedAt, setOpenedAt] = useState<number>(Date.now());
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setOpenedAt(Date.now());
      if (initialScope) setProjectType(initialScope);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialScope]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalSteps = 5;

  const validateCurrentStep = (): boolean => {
    setError(null);
    if (step === 1 && !projectType) {
      setError('Please select what you need before continuing.');
      return false;
    }
    if (step === 2 && !budget) {
      setError('Please select an estimated budget range.');
      return false;
    }
    if (step === 3 && !timeline) {
      setError('Please select your preferred timeline.');
      return false;
    }
    if (step === 4 && !clientType) {
      setError('Please select who this project is for.');
      return false;
    }
    if (step === 5) {
      if (!name.trim()) {
        setError('Please enter your name.');
        return false;
      }
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('Please enter a valid email address.');
        return false;
      }
      if (!description.trim() || description.trim().length < 10) {
        setError('Please add a brief project description (at least 10 characters).');
        return false;
      }
      // Spam protection: honeypot + minimum fill time (1.5s)
      if (honeypot.trim() !== '' || Date.now() - openedAt < 1500) {
        setError('Unable to verify form submission. Please try again.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setStep((s) => Math.min(totalSteps, s + 1));
    }
  };

  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const subjectText = `Project Enquiry: ${projectType} (${name.trim() || 'Visitor'})`;
  const bodyText =
    `Hello Kavinash,\n\n` +
    `I would like to discuss a project:\n` +
    `- What I need: ${projectType}\n` +
    `- Budget (INR): ${budget}\n` +
    `- Timeline: ${timeline}\n` +
    `- Client Type: ${clientType}\n` +
    `- Name: ${name.trim()}\n` +
    `- Email: ${email.trim()}\n` +
    (phone.trim() ? `- Phone: ${phone.trim()}\n` : '') +
    (company.trim() ? `- Company / Website: ${company.trim()}\n` : '') +
    `\nProject Description:\n${description.trim()}\n`;

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL_INFO.email}&su=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;

  const handlePrepareEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const handleReset = () => {
    setStep(1);
    setSubmitted(false);
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#080F20]/85"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[var(--card)] border border-[var(--line)] p-6 sm:p-8 text-left shadow-2xl text-[var(--fg)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project enquiry"
          className="absolute top-5 right-5 p-2 rounded-full text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--panel)] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pr-10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Project Enquiry · Step {submitted ? totalSteps : step} of {totalSteps}
          </span>
          <h3 id="enquiry-title" className="text-2xl sm:text-3xl font-semibold text-[var(--fg)] mt-1">
            Have a Project in Mind? Let&rsquo;s Build It.
          </h3>

          {/* Progress Bar */}
          <div className="mt-4 h-1 w-full bg-[var(--panel)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--btn-bg)] transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-500 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {submitted ? (
          <div className="mt-6 space-y-5">
            <div className="p-5 rounded-xl bg-[var(--panel)] border border-[var(--line)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <CheckCircle2 className="w-5 h-5" />
                <h4 className="text-lg font-semibold text-[var(--fg)]">
                  Enquiry Ready in Your Email Client
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                This portfolio uses direct email delivery (no backend server stores your data). Your email client has been opened with your pre-filled enquiry. If it did not open automatically, use either button below.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={mailtoHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[var(--btn-bg)] hover:opacity-90 text-[var(--btn-fg)] text-xs font-medium tracking-tight transition-opacity"
              >
                <Mail className="w-4 h-4" />
                <span>Open Email Client</span>
              </a>
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[var(--panel)] hover:bg-[var(--bg)] text-[var(--fg)] border border-[var(--line)] text-xs font-medium tracking-tight transition-colors"
              >
                <span>Open in Gmail Web</span>
                <ExternalLink className="w-4 h-4 text-[var(--accent)]" />
              </a>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-[var(--muted)] hover:text-[var(--fg)] underline cursor-pointer"
            >
              Edit enquiry details
            </button>
          </div>
        ) : (
          <form onSubmit={handlePrepareEmail} className="mt-6 space-y-6">
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="website_url_check"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {/* STEP 1: WHAT DO YOU NEED? */}
            {step === 1 && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--fg)] mb-3">
                  Step 1 — What do you need?
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ENQUIRY_CONFIG.projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setProjectType(type);
                        setError(null);
                      }}
                      className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        projectType === type
                          ? 'bg-[var(--btn-bg)] border-[var(--btn-bg)] text-[var(--btn-fg)]'
                          : 'bg-[var(--panel)] border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: PROJECT BUDGET */}
            {step === 2 && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--fg)] mb-3">
                  Step 2 — Project Budget (INR)
                </h4>
                <div className="space-y-2.5">
                  {ENQUIRY_CONFIG.budgetRangesINR.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setBudget(item.label);
                        setError(null);
                      }}
                      className={`w-full p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                        budget === item.label
                          ? 'bg-[var(--btn-bg)] border-[var(--btn-bg)] text-[var(--btn-fg)]'
                          : 'bg-[var(--panel)] border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]'
                      }`}
                    >
                      <span className="text-sm font-semibold">{item.label}</span>
                      <span className="text-xs opacity-80">{item.note}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: PROJECT TIMELINE */}
            {step === 3 && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--fg)] mb-3">
                  Step 3 — Project Timeline
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ENQUIRY_CONFIG.timelines.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setTimeline(item);
                        setError(null);
                      }}
                      className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        timeline === item
                          ? 'bg-[var(--btn-bg)] border-[var(--btn-bg)] text-[var(--btn-fg)]'
                          : 'bg-[var(--panel)] border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: WHO ARE YOU? */}
            {step === 4 && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--fg)] mb-3">
                  Step 4 — Who are you?
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ENQUIRY_CONFIG.clientTypes.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setClientType(item);
                        setError(null);
                      }}
                      className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        clientType === item
                          ? 'bg-[var(--btn-bg)] border-[var(--btn-bg)] text-[var(--btn-fg)]'
                          : 'bg-[var(--panel)] border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 5: CONTACT DETAILS & REVIEW */}
            {step === 5 && (
              <div className="space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--fg)]">
                  Step 5 — Contact Details &amp; Review
                </h4>

                {/* Summary Pill Row */}
                <div className="p-3 rounded-xl bg-[var(--panel)] border border-[var(--line)] text-xs text-[var(--muted)] flex flex-wrap gap-x-4 gap-y-1">
                  <span><strong className="text-[var(--fg)]">Scope:</strong> {projectType}</span>
                  <span><strong className="text-[var(--fg)]">Budget:</strong> {budget}</span>
                  <span><strong className="text-[var(--fg)]">Timeline:</strong> {timeline}</span>
                  <span><strong className="text-[var(--fg)]">Client:</strong> {clientType}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="enq-name" className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                      Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--panel)] border border-[var(--line)] text-[var(--fg)] text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-email" className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                      Email *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--panel)] border border-[var(--line)] text-[var(--fg)] text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-phone" className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                      Phone (optional)
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--panel)] border border-[var(--line)] text-[var(--fg)] text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-company" className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                      Company / Website (optional)
                    </label>
                    <input
                      id="enq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization or URL"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--panel)] border border-[var(--line)] text-[var(--fg)] text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-desc" className="block text-[11px] uppercase tracking-wider text-[var(--muted)] mb-1">
                    Project Description *
                  </label>
                  <textarea
                    id="enq-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Briefly describe your goals, key features, or questions..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--panel)] border border-[var(--line)] text-[var(--fg)] text-sm focus:outline-none focus:border-[var(--accent)] resize-none"
                  />
                </div>
              </div>
            )}

            {/* Wizard Controls */}
            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[var(--panel)] border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)] text-xs font-medium cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="text-[11px] text-[var(--muted)]">
                  Direct email dispatch (no spam)
                </span>
              )}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--btn-bg)] hover:opacity-90 text-[var(--btn-fg)] text-xs font-medium transition-opacity cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--btn-bg)] hover:opacity-90 text-[var(--btn-fg)] text-xs font-medium transition-opacity cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Prepare Email Enquiry</span>
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
