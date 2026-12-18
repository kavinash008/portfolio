import React, { useState, useEffect } from 'react';

interface IndianLocalTimeProps {
  compact?: boolean;
}

export const IndianLocalTime: React.FC<IndianLocalTimeProps> = ({ compact = false }) => {
  const [timeStr, setTimeStr] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const t = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
          .format(now)
          .toLowerCase()
          .replace(/\s+/g, '');

        const d = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(now);

        setTimeStr(t);
        setDateStr(d);
      } catch {
        setTimeStr('IST');
      }
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  if (!timeStr) return null;

  if (compact) {
    return <span>{timeStr} IST</span>;
  }

  return (
    <span className="inline-flex items-center gap-2 text-xs">
      <span style={{ color: 'var(--muted)' }}>Local time</span>
      <span className="font-semibold" style={{ color: 'var(--fg)' }}>{timeStr}</span>
      {dateStr && (
        <>
          <span style={{ color: 'var(--muted)' }}>·</span>
          <span style={{ color: 'var(--muted)' }}>{dateStr}</span>
        </>
      )}
    </span>
  );
};
