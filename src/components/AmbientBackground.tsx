import React from 'react';

/**
 * Premium Ambient Background System
 * Built with pure hardware-accelerated CSS and SVG hairline architectural accents.
 * Incorporates subtle organic drift orbs and architectural grid lines to maximize aesthetic richness.
 */
export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Primary Warm White Canvas */}
      <div className="absolute inset-0 bg-[#FAF9F5]" />

      {/* Subtle Architectural Hairline Grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.42] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="arch-grid"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 56 0 L 0 0 0 56"
              fill="none"
              stroke="#DED8C7"
              strokeWidth="0.75"
              strokeDasharray="2 4"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arch-grid)" />
      </svg>

      {/* Floating Organic Glow Orbs (Subtle Champagne Gold & Rich Forest Accents) */}
      <div
        className="absolute -top-[10%] right-[-5%] w-[650px] h-[650px] rounded-full opacity-[0.18] blur-[110px] pointer-events-none animate-float-slow"
        style={{
          background: 'radial-gradient(circle, #C6A15B 0%, #175C46 50%, transparent 75%)',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute top-[35%] -left-[12%] w-[600px] h-[600px] rounded-full opacity-[0.14] blur-[120px] pointer-events-none animate-float-reverse"
        style={{
          background: 'radial-gradient(circle, #123B2F 0%, #C6A15B 55%, transparent 75%)',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute bottom-[-8%] right-[10%] w-[550px] h-[550px] rounded-full opacity-[0.16] blur-[105px] pointer-events-none animate-float-slow"
        style={{
          background: 'radial-gradient(circle, #175C46 0%, #C6A15B 60%, transparent 80%)',
          willChange: 'transform',
        }}
      />
    </div>
  );
};
