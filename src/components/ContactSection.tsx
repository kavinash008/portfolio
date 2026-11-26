import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Instagram,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    subject || 'Connecting with Kavinash K'
  )}&body=${encodeURIComponent(
    `Hi Kavinash,\n\n${message || '[Describe your opportunity, inquiry, or project]'}\n\nBest regards,\n${senderName || 'Portfolio Visitor'}`
  )}`;

  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL_INFO.email}&su=${encodeURIComponent(
    subject || 'Connecting with Kavinash K'
  )}&body=${encodeURIComponent(
    `Hi Kavinash,\n\n${message || '[Describe your opportunity, inquiry, or project]'}\n\nBest regards,\n${senderName || 'Portfolio Visitor'}`
  )}`;

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#E5E1D5] bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C6A15B] mb-2">
            <span>05. Communication</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#123B2F] font-serif">
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-[#575E55] mt-2.5 max-w-2xl leading-relaxed">
            Interested in discussing an engineering internship, full-stack collaboration, or IoT prototype? Reach out directly via email or connect across professional networks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          {/* Left Column: Direct Links & Info (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary Action Buttons */}
            <div className="space-y-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-[#123B2F] hover:bg-[#175C46] text-[#FAF9F5] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 shadow-md border border-[#C6A15B]/30"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C6A15B]" />
                  <span>Send Direct Email</span>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-4 rounded-xl bg-[#FFFFFF] hover:bg-[#F0EEE6] text-[#242923] border border-[#E5E1D5] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                  <span>Connect on LinkedIn</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8A9287]" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-4 rounded-xl bg-[#FFFFFF] hover:bg-[#F0EEE6] text-[#242923] border border-[#E5E1D5] font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-[#123B2F]" />
                  <span>Explore GitHub Profile</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8A9287]" />
              </a>
            </div>

            {/* Direct Email Address Copy Box */}
            <div className="p-5 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#8A9287] font-semibold">
                  Personal Email Address
                </p>
                <p className="text-sm font-mono text-[#123B2F] font-bold select-all mt-0.5">
                  {PERSONAL_INFO.email}
                </p>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-lg bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#123B2F] text-[#575E55] hover:text-[#123B2F] transition-colors cursor-pointer shadow-xs"
                title="Copy email to clipboard"
                aria-label="Copy email"
              >
                {copied ? <Check className="w-4 h-4 text-[#175C46]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Availability Status Badge */}
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E5E1D5] flex items-center gap-3 text-xs font-mono text-[#242923]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#175C46] animate-pulse" />
              <div>
                <p className="font-bold text-[#123B2F]">Available for Opportunities</p>
                <p className="text-[#575E55] text-[11px]">Engineering Internships & Graduate Roles (2026/2027)</p>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Composer (Col 7) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] shadow-xl relative">
              {/* Refined Header - Direct Inquiry Badge (Replaces placeholder sign-in) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E5E1D5]">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-5 h-5 text-[#C6A15B]" />
                  <h3 className="text-lg font-bold text-[#123B2F] font-serif">
                    Direct Inquiry Composer
                  </h3>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F0EEE6] border border-[#E5E1D5] text-xs font-mono font-semibold text-[#123B2F]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#175C46]" />
                  <span>Direct Inquiry Channel</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-[#575E55] mb-1.5 uppercase font-semibold">
                    Your Name / Organization
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex Chen / Technical Recruiter"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E1D5] text-[#242923] text-sm focus:outline-none focus:border-[#123B2F] placeholder-[#8A9287]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#575E55] mb-1.5 uppercase font-semibold">
                    Subject / Discussion Topic
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Software Internship Opportunity / CIVICAI Prototype"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E1D5] text-[#242923] text-sm focus:outline-none focus:border-[#123B2F] placeholder-[#8A9287]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#575E55] mb-1.5 uppercase font-semibold">
                    Message Details
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role requirements, project collaboration concepts, or queries..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF9F5] border border-[#E5E1D5] text-[#242923] text-sm focus:outline-none focus:border-[#123B2F] placeholder-[#8A9287] resize-none"
                  />
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#123B2F] hover:bg-[#175C46] text-[#FAF9F5] text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
                  >
                    <Send className="w-4 h-4 text-[#C6A15B]" />
                    <span>Send via Email Client</span>
                  </a>

                  <a
                    href={gmailWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F0EEE6] hover:bg-[#E5E1D5] text-[#123B2F] border border-[#E5E1D5] text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Open in Gmail Web</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C6A15B]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
