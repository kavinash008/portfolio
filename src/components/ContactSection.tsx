import React, { useState } from 'react';
import {
  Linkedin,
  Github,
  Phone,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  MessageSquare,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [subject, setSubject] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    subject || 'Portfolio Inquiry — Kavinash K'
  )}&body=${encodeURIComponent(
    `Hello Kavinash,\n\n${message || '[Your message]'}\n\nRegards,\n${senderName || 'Portfolio Visitor'}`
  )}`;

  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL_INFO.email}&su=${encodeURIComponent(
    subject || 'Portfolio Inquiry — Kavinash K'
  )}&body=${encodeURIComponent(
    `Hello Kavinash,\n\n${message || '[Your message]'}\n\nRegards,\n${senderName || 'Portfolio Visitor'}`
  )}`;

  return (
    <section
      id="contact"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#243F75]/60 bg-[#080F20] text-[#E8EDF4]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 text-left reveal">
          <span className="text-[11px] font-label font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block mb-2">
            05 · Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#E8EDF4] font-serif">
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-[#AEBBCB] mt-2.5 max-w-2xl leading-relaxed">
            Open to internship opportunities, collaborative student projects, and technical discussions. Feel free to reach out by email, phone, or LinkedIn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          {/* Left Column: Direct Details (Col 5) */}
          <div className="lg:col-span-5 space-y-5 reveal delay-75">
            {/* Phone & WhatsApp Card */}
            <div className="p-5 rounded-sm bg-[#101F46] border border-[#243F75] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-label uppercase tracking-[0.16em] text-[#C6A15B] font-semibold">
                  Phone &amp; WhatsApp
                </span>
                <span className="text-[10px] font-label text-[#AEBBCB]">Tamil Nadu, India</span>
              </div>

              <div className="flex items-center justify-between">
                <a
                  href={PERSONAL_INFO.phoneTel}
                  className="text-lg font-serif font-semibold text-[#E8EDF4] hover:text-[#C6A15B] transition-colors"
                >
                  {PERSONAL_INFO.phoneFormatted}
                </a>

                <button
                  onClick={handleCopyPhone}
                  className="p-2 rounded-sm bg-[#080F20] border border-[#243F75] hover:border-[#C6A15B] text-[#AEBBCB] hover:text-[#E8EDF4] transition-colors cursor-pointer"
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-[#C6A15B]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.phoneTel}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-sm bg-[#C6A15B] hover:bg-[#E8EDF4] text-[#080F20] text-[11px] font-label font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-sm bg-[#243F75] hover:bg-[#080F20] text-[#E8EDF4] border border-[#526985]/60 text-[11px] font-label font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A15B]" />
                </a>
              </div>
            </div>

            {/* Email Box */}
            <div className="p-5 rounded-sm bg-[#101F46]/70 border border-[#243F75] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-label uppercase tracking-[0.16em] text-[#C6A15B] font-semibold">
                  Email Address
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm font-sans text-[#E8EDF4] font-semibold hover:text-[#C6A15B] transition-colors block mt-0.5 truncate max-w-[220px] sm:max-w-none"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-sm bg-[#080F20] border border-[#243F75] hover:border-[#C6A15B] text-[#AEBBCB] hover:text-[#E8EDF4] transition-colors cursor-pointer"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-[#C6A15B]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Profiles */}
            <div className="space-y-2.5">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3.5 rounded-sm bg-[#101F46]/60 hover:bg-[#101F46] text-[#E8EDF4] border border-[#243F75] hover:border-[#C6A15B]/60 font-label font-semibold text-xs uppercase tracking-[0.12em] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[#C6A15B]" />
                  <span>LinkedIn</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#AEBBCB]" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3.5 rounded-sm bg-[#101F46]/60 hover:bg-[#101F46] text-[#E8EDF4] border border-[#243F75] hover:border-[#C6A15B]/60 font-label font-semibold text-xs uppercase tracking-[0.12em] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-[#C6A15B]" />
                  <span>GitHub</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#AEBBCB]" />
              </a>
            </div>
          </div>

          {/* Right Column: Direct Message Composer (Col 7) */}
          <div className="lg:col-span-7 reveal delay-150">
            <div className="p-6 sm:p-8 rounded-sm bg-[#101F46]/80 border border-[#243F75]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#243F75]">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#C6A15B]" />
                  <h3 className="text-xl font-semibold text-[#E8EDF4] font-serif">
                    Direct Inquiry
                  </h3>
                </div>

                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#080F20] border border-[#243F75] text-[11px] font-label font-medium text-[#AEBBCB]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />
                  <span>Compose Email</span>
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-label text-[#AEBBCB] mb-1.5 uppercase tracking-[0.14em] font-semibold"
                  >
                    Name or Organization
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Hiring Manager / Engineering Lead"
                    className="w-full px-4 py-3 rounded-sm bg-[#080F20] border border-[#243F75] text-[#E8EDF4] text-sm focus:outline-none focus:border-[#C6A15B] placeholder-[#526985]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-label text-[#AEBBCB] mb-1.5 uppercase tracking-[0.14em] font-semibold"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Internship Inquiry / Project Discussion"
                    className="w-full px-4 py-3 rounded-sm bg-[#080F20] border border-[#243F75] text-[#E8EDF4] text-sm focus:outline-none focus:border-[#C6A15B] placeholder-[#526985]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-label text-[#AEBBCB] mb-1.5 uppercase tracking-[0.14em] font-semibold"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details regarding an internship, role, or project collaboration..."
                    className="w-full px-4 py-3 rounded-sm bg-[#080F20] border border-[#243F75] text-[#E8EDF4] text-sm focus:outline-none focus:border-[#C6A15B] placeholder-[#526985] resize-none"
                  />
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={mailtoUrl}
                    className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#C6A15B] hover:bg-[#E8EDF4] text-[#080F20] text-xs font-label font-semibold uppercase tracking-[0.14em] transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Open Email Client</span>
                  </a>

                  <a
                    href={gmailWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-[#243F75] hover:bg-[#080F20] text-[#E8EDF4] border border-[#526985]/60 text-xs font-label font-semibold uppercase tracking-[0.14em] transition-colors"
                  >
                    <span>Compose in Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A15B]" />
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
