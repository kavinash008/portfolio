import React, { useState, useEffect } from 'react';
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
  LogOut,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { PERSONAL_INFO } from '../data/portfolioData';
import { initAuth, googleSignIn, logout } from '../services/googleAuth';
import { sendEmailViaGmail } from '../services/gmailService';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  // Google Auth State
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMessage(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setAccessToken(result.accessToken);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google Sign-in failed';
      setErrorMessage(msg);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
  };

  const handleInitiateSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setErrorMessage('Please enter a message before sending.');
      return;
    }
    setErrorMessage(null);
    // Mandatory user confirmation dialog before executing send on user's behalf
    setShowConfirmModal(true);
  };

  const handleConfirmSend = async () => {
    setShowConfirmModal(false);
    setIsSending(true);
    setErrorMessage(null);

    try {
      const res = await sendEmailViaGmail({
        to: PERSONAL_INFO.email,
        subject: subject || `Inquiry from ${senderName || 'Portfolio Visitor'}`,
        body: message,
        senderName: senderName || user?.displayName || 'Portfolio Visitor',
      });

      if (res.success) {
        setSendSuccess(true);
        setMessage('');
        setSubject('');
        setTimeout(() => setSendSuccess(false), 6000);
      } else {
        setErrorMessage(res.error || 'Failed to send message via Gmail.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred while sending.';
      setErrorMessage(msg);
    } finally {
      setIsSending(false);
    }
  };

  const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    subject || 'Connecting with Kavinash'
  )}&body=${encodeURIComponent(
    `Hi Kavinash,\n\n${message}\n\nBest regards,\n${senderName || 'Portfolio Visitor'}`
  )}`;

  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL_INFO.email}&su=${encodeURIComponent(
    subject || 'Connecting with Kavinash'
  )}&body=${encodeURIComponent(
    `Hi Kavinash,\n\n${message}\n\nBest regards,\n${senderName || 'Portfolio Visitor'}`
  )}`;

  return (
    <section id="contact" className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-indigo-400 uppercase mb-3">
            <span className="w-6 h-[1px] bg-indigo-500/60" />
            <span>05. GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display">
            LET'S BUILD SOMETHING USEFUL.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mt-3 max-w-2xl leading-relaxed">
            Have an idea, project or opportunity? I'm always interested in learning, building and connecting with people working on interesting problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Links & Info (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary Action Buttons */}
            <div className="space-y-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-white hover:bg-slate-200 text-black font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 shadow-lg shadow-white/5"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4" />
                  <span>EMAIL ME</span>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/[0.1] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4" />
                  <span>GITHUB</span>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/[0.1] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                  <span>LINKEDIN</span>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Direct Email Address Copy Box */}
            <div className="p-4 rounded-xl bg-[#0D0F17] border border-white/[0.08] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono uppercase text-slate-400">Direct Email</p>
                <p className="text-sm font-mono text-indigo-300 font-semibold select-all">
                  {PERSONAL_INFO.email}
                </p>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white transition-colors"
                title="Copy email to clipboard"
                aria-label="Copy email"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social channels bar */}
            <div className="pt-2 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Other Channels:</span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Composer & Gmail API Integration (Col 7) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0D0F17] border border-white/[0.08] shadow-2xl relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-base font-bold text-white font-display">
                    Send Message Directly
                  </h3>
                </div>

                {/* Google Auth Status / Official Button */}
                {user ? (
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-slate-300 truncate max-w-[150px]">
                      {user.email}
                    </span>
                    <button
                      onClick={handleSignOut}
                      className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/10"
                      title="Sign out"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleGoogleLogin}
                    disabled={isLoggingIn}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white text-slate-800 hover:bg-slate-100 text-xs font-medium font-sans shadow-sm transition-colors disabled:opacity-50"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 48 48">
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    <span>{isLoggingIn ? 'Connecting...' : 'Sign in with Google'}</span>
                  </button>
                )}
              </div>

              {/* Feedback Notifications */}
              {sendSuccess && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2 font-mono">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Message delivered to Kavinash successfully via Gmail!</span>
                </div>
              )}

              {errorMessage && (
                <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2 font-mono">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleInitiateSend} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                    Your Name or Organization
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex Chen / Tech Recruiter"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] text-white text-sm focus:outline-none focus:border-indigo-500 placeholder-slate-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Project Collaboration / Internship Inquiry"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] text-white text-sm focus:outline-none focus:border-indigo-500 placeholder-slate-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your idea, inquiry, or project..."
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] text-white text-sm focus:outline-none focus:border-indigo-500 placeholder-slate-600"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  {user && accessToken ? (
                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-md shadow-indigo-600/20 disabled:opacity-50"
                    >
                      {isSending ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending via Gmail...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Directly via Gmail</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={mailtoUrl}
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-md shadow-indigo-600/20"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send via Email Client</span>
                    </a>
                  )}

                  <a
                    href={gmailWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 hover:text-white border border-white/[0.1] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Open in Gmail Web</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory User Confirmation Dialog before sending email */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl bg-[#0F111A] border border-white/[0.15] p-6 text-left shadow-2xl space-y-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <Mail className="w-5 h-5" />
              <h4 className="text-base font-bold text-white font-display">
                Confirm Email Dispatch
              </h4>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to send this email message to <strong className="text-white">kavinashk008@gmail.com</strong> from your authenticated Gmail account ({user?.email})?
            </p>

            <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] text-xs font-mono text-slate-300 space-y-1">
              <p><span className="text-slate-500">To:</span> {PERSONAL_INFO.email}</p>
              <p><span className="text-slate-500">Subject:</span> {subject || 'Inquiry from Portfolio'}</p>
              <p className="line-clamp-2 text-slate-400 italic">"{message}"</p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSend}
                className="px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
              >
                Confirm & Send
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
