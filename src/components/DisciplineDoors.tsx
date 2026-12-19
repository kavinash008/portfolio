import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { DISCIPLINE_DOORS, DisciplineDoor, DisciplineId } from '../data/portfolioData';

interface DisciplineDoorsProps {
  onEnterDoor: (door: DisciplineDoor) => void;
}

type DoorPhase = 'idle' | 'handle' | 'swing';

export const DisciplineDoors: React.FC<DisciplineDoorsProps> = ({ onEnterDoor }) => {
  const [hoveredId, setHoveredId] = useState<DisciplineId | null>(null);
  const [openingId, setOpeningId] = useState<DisciplineId | null>(null);
  const [phase, setPhase] = useState<DoorPhase>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const previewDoor =
    DISCIPLINE_DOORS.find((d) => d.id === (openingId || hoveredId)) || null;

  const handleDoorClick = (door: DisciplineDoor) => {
    if (openingId) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      onEnterDoor(door);
      return;
    }

    setOpeningId(door.id);
    setPhase('handle');

    const t1 = window.setTimeout(() => {
      setPhase('swing');
    }, 200);

    const t2 = window.setTimeout(() => {
      onEnterDoor(door);
      setOpeningId(null);
      setPhase('idle');
    }, 820);

    timersRef.current.push(t1, t2);
  };

  return (
    <section
      id="disciplines"
      className="py-24 px-4 sm:px-6 lg:px-12 relative z-10 border-t door-hallway-wall transition-colors duration-300 overflow-hidden"
      style={{
        borderColor: 'var(--line)',
        color: 'var(--fg)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Architectural Header */}
        <div className="text-center mb-12 space-y-3 reveal">
          <p
            className="text-[11px] font-medium uppercase tracking-[0.22em]"
            style={{ color: 'var(--muted)' }}
          >
            Architectural Studio · 5 Interactive Doors
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight leading-tight">
            Magic happens behind the doors
          </h2>
        </div>

        {/* 5 Architectural Fluted Doors Hallway */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 items-end pb-0 border-b-[12px] transition-transform duration-700 ease-out ${
            phase === 'swing' ? 'scale-[1.05]' : 'scale-100'
          }`}
          style={{ borderColor: 'var(--base)' }}
        >
          {DISCIPLINE_DOORS.map((door) => {
            const isHovered = hoveredId === door.id;
            const isOpening = openingId === door.id;
            const isHandleTurning = isOpening && (phase === 'handle' || phase === 'swing');
            const isSwinging = isOpening && phase === 'swing';
            const isDimmed =
              (hoveredId !== null && hoveredId !== door.id) ||
              (openingId !== null && openingId !== door.id);

            return (
              <button
                key={door.id}
                type="button"
                onClick={() => handleDoorClick(door)}
                onMouseEnter={() => setHoveredId(door.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(door.id)}
                onBlur={() => setHoveredId(null)}
                aria-label={`Open ${door.title} door`}
                className={`group relative text-left perspective-1900 transition-opacity duration-300 cursor-pointer focus:outline-none ${
                  isDimmed ? 'lg:opacity-45' : 'opacity-100'
                }`}
              >
                {/* Molded Architectural Door Casing */}
                <div className="p-2.5 pb-0 rounded-t-[999px] door-casing-frame transition-colors">
                  {/* Inner Door Jamb / Dark Room Depth */}
                  <div className="relative h-[290px] sm:h-[350px] lg:h-[400px] rounded-t-[999px] overflow-hidden bg-[#0A0909] shadow-inner">
                    {/* Warm Interior Room Glow & Floor Light */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
                        isSwinging ? 'opacity-100' : isHovered ? 'opacity-70' : 'opacity-0'
                      }`}
                      style={{
                        background:
                          'radial-gradient(ellipse at 65% 50%, rgba(240, 214, 152, 0.55) 0%, rgba(198, 161, 91, 0.18) 38%, rgba(12, 11, 11, 0.96) 78%)',
                      }}
                    />

                    {/* Subtle Architectural Interior Perspective Lines */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-y-0 right-0 w-1/2 pointer-events-none transition-opacity duration-500 ${
                        isSwinging ? 'opacity-45' : 'opacity-0'
                      }`}
                      style={{
                        background:
                          'linear-gradient(270deg, rgba(255,244,214,0.22) 0%, transparent 100%)',
                      }}
                    />

                    {/* Side Latch Strike Plate on Jamb */}
                    <div
                      aria-hidden="true"
                      className="absolute right-0 top-[54%] -translate-y-1/2 w-1.5 h-7 rounded-l-[2px] brass-hardware opacity-75"
                    />

                    {/* Physical Swinging 3D Fluted Door Leaf */}
                    <div
                      className="relative w-full h-full rounded-t-[999px] door-fluted door-leaf-3d flex flex-col items-center justify-center p-3"
                      style={{
                        backgroundColor: door.colorVar,
                        transform: isSwinging
                          ? 'rotateY(-84deg)'
                          : isHovered
                          ? 'rotateY(-18deg)'
                          : 'rotateY(0deg)',
                        boxShadow: isSwinging
                          ? '18px 0 38px rgba(0, 0, 0, 0.65)'
                          : isHovered
                          ? '10px 0 24px rgba(0, 0, 0, 0.42)'
                          : 'inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                      }}
                    >
                      {/* Brushed Brass Nameplate */}
                      <div className="brass-plate relative w-[86%] max-w-[162px] py-2 px-2.5 rounded-[2px] text-center -translate-y-9">
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 left-1.5 w-1 h-1 rounded-full bg-[#5C461E]/75"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-[#5C461E]/75"
                        />
                        <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.12em] text-[#1A1818] leading-tight">
                          {door.plateTitle}
                        </span>
                      </div>

                      {/* Door Number Plate */}
                      <span
                        aria-hidden="true"
                        className="absolute top-8 left-1/2 -translate-x-1/2 text-[10px] font-semibold tracking-[0.22em] text-white/45"
                      >
                        {door.doorNumber}
                      </span>

                      {/* Metallic Golden Lever Handle, Rosette, Keyhole & Retracting Latch */}
                      <div
                        aria-hidden="true"
                        className="absolute right-2.5 sm:right-3.5 top-[54%] -translate-y-1/2 flex flex-col items-end gap-2.5"
                      >
                        {/* Lever + Rosette */}
                        <div className="relative flex items-center">
                          {/* Retracting side latch bolt */}
                          <div
                            className="door-latch-bolt absolute -right-2.5 top-1/2 -translate-y-1/2 w-2.5 h-2 rounded-r-[2px] brass-hardware"
                            style={{
                              transform: isHandleTurning
                                ? 'translate(-6px, -50%)'
                                : 'translate(0px, -50%)',
                              opacity: isHandleTurning ? 0.35 : 0.95,
                            }}
                          />
                          {/* Rotating lever bar */}
                          <div
                            className="door-handle-lever w-8 sm:w-9 h-2 rounded-full brass-hardware -mr-1.5"
                            style={{
                              transform: isHandleTurning
                                ? 'rotate(-28deg)'
                                : isHovered
                                ? 'rotate(-8deg)'
                                : 'rotate(0deg)',
                            }}
                          />
                          {/* Rosette base */}
                          <div className="w-4 h-4 rounded-full brass-hardware" />
                        </div>

                        {/* Lock escutcheon / keyhole */}
                        <div className="w-2.5 h-4 rounded-full brass-hardware flex items-center justify-center mr-0.5">
                          <div className="w-1 h-2 rounded-full bg-[#1A1818]" />
                        </div>
                      </div>

                      {/* Subtle Hover Prompt */}
                      <div
                        className={`pointer-events-none absolute inset-x-2 bottom-6 flex justify-center transition-opacity duration-200 ${
                          isHovered && !isOpening ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <span className="px-3 py-1 rounded-full bg-[#1A1818]/90 text-[#E8E4E0] text-[10px] font-medium tracking-wide shadow">
                          Click to open
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right/Bottom Architectural Skill Detail Panel */}
        <div
          className="mt-8 min-h-[112px] rounded-2xl border p-5 sm:p-7 transition-all duration-200 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-left"
          style={{
            backgroundColor: 'var(--panel)',
            borderColor: 'var(--line)',
          }}
        >
          {previewDoor ? (
            <>
              <div className="space-y-1.5 max-w-2xl">
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--accent)' }}
                >
                  Door {previewDoor.doorNumber} · {previewDoor.title}
                </p>
                <p className="text-base sm:text-lg font-semibold" style={{ color: 'var(--fg)' }}>
                  {previewDoor.subtitle}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {previewDoor.description}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
                <div className="flex flex-wrap gap-2 justify-start lg:justify-end">
                  {previewDoor.capabilities.slice(0, 4).map((cap) => (
                    <span
                      key={cap}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border"
                      style={{
                        backgroundColor: 'var(--card)',
                        borderColor: 'var(--card-line)',
                        color: 'var(--fg)',
                      }}
                    >
                      <CheckCircle2 className="w-3 h-3" style={{ color: 'var(--accent)' }} />
                      {cap}
                    </span>
                  ))}
                </div>
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-medium"
                  style={{ color: 'var(--fg)' }}
                >
                  <span>Enter {previewDoor.title} Room</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </>
          ) : (
            <div
              className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
              style={{ color: 'var(--muted)' }}
            >
              <span>
                Hover or focus any architectural door to inspect capabilities; click or tap to turn the handle and step inside.
              </span>
              <span
                className="font-medium uppercase tracking-wider text-[11px]"
                style={{ color: 'var(--fg)' }}
              >
                5 Interactive Skill Rooms
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
