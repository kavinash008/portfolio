import React from 'react';
import { FileText } from 'lucide-react';

interface FloatingResumeButtonProps {
  onClick: () => void;
}

export const FloatingResumeButton: React.FC<FloatingResumeButtonProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="View Resume"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-floating-pill text-xs font-medium tracking-tight transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
      style={{ color: 'var(--fg)' }}
    >
      <FileText className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
      <span>View Resume</span>
    </button>
  );
};
