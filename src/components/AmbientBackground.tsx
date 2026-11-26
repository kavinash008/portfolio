import React from 'react';

/**
 * Premium Ambient Background System
 * Built with pure hardware-accelerated CSS and SVG hairline architectural accents.
 * Replaces heavy WebGL shaders with zero-cost GPU composition, eliminating mobile scroll stutter.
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
        className="absolute inset-0 w-full h-full opacity-[0.38] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="arch-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="#DED9CC"
              strokeWidth="0.75"
              strokeDasharray="2 4"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arch-grid)" />
      </svg>

      {/* Delicate Organic Ambient Gradients - Champagne Gold & Forest Accents */}
      <div
        className="absolute -top-[15%] right-[-5%] w-[600px] h-[600px] rounded-full opacity-[0.16] blur-[100px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #C6A15B 0%, #175C46 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute top-[40%] -left-[10%] w-[550px] h-[550px] rounded-full opacity-[0.12] blur-[110px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #123B2F 0%, #C6A15B 60%, transparent 80%)',
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[15%] w-[500px] h-[500px] rounded-full opacity-[0.14] blur-[95px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #175C46 0%, #FAF9F5 70%, transparent 80%)',
        }}
      />
    </div>
  );
};
