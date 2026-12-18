import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DISCIPLINE_DOORS, DisciplineDoor, DisciplineId } from '../data/portfolioData';

interface DisciplineDoorsProps {
  onEnterDoor: (door: DisciplineDoor) => void;
}

export const DisciplineDoors: React.FC<DisciplineDoorsProps> = ({ onEnterDoor }) => {
  const [hoveredId, setHoveredId] = useState<DisciplineId | null>(null);
  const [openingId, setOpeningId] = useState<DisciplineId | null>(null);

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
    setTimeout(() => {
      onEnterDoor(door);
      setOpeningId(null);
    }, 380);
  };

  return (
    <section
      id="disciplines"
      className="py-24 px-4 sm:px-6 lg:px-12 relative z-10 border-t transition-colors duration-300"
      style={{
        backgroundColor: 'var(--wall)',
        borderColor: 'var(--line)',
        color: 'var(--fg)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Reference Centered Heading */}
        <div className="text-center mb-12 space-y-3 reveal">
          <p
            className="text-[11px] font-medium uppercase tracking-[0.2em]"
            style={{ color: 'var(--muted)' }}
          >
            Interactive Disciplines · Click or Tap a Door
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight leading-tight">
            Magic happens behind the doors
          </h2>
        </div>

        {/* 5 Tall Arched Reeded Doors Wall */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 items-end pb-0 border-b-[10px] transition-transform duration-300 ${
            openingId ? 'scale-[1.03]' : 'scale-100'
          }`}
          style={{ borderColor: 'var(--base)' }}
        >
          {DISCIPLINE_DOORS.map((door) => {
            const isHovered = hoveredId === door.id;
            const isOpening = openingId === door.id;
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
                aria-label={`Enter ${door.title} door`}
                className={`group relative text-left perspective-1200 transition-opacity duration-300 cursor-pointer focus:outline-none ${
                  isDimmed ? 'lg:opacity-45' : 'opacity-100'
                }`}
              >
                {/* Arched Casing */}
                <div
                  className="p-2 pb-0 rounded-t-[999px] shadow-lg transition-colors"
                  style={{ backgroundColor: 'var(--casing)' }}
                >
                  {/* Dark Room Interior Behind Door */}
                  <div className="relative h-[280px] sm:h-[340px] lg:h-[380px] rounded-t-[999px] overflow-hidden bg-[#0E0D0D]">
                    {/* Warm Backlit Glow When Ajar */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                        isHovered || isOpening ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{
                        background:
                          'radial-gradient(circle at 80% 50%, rgba(229, 204, 138, 0.32) 0%, transparent 65%)',
                      }}
                    />

                    {/* Swinging Fluted Door Leaf */}
                    <div
                      className="relative w-full h-full rounded-t-[999px] door-fluted flex flex-col items-center justify-center p-3 transition-transform duration-500 ease-out origin-left shadow-inner"
                      style={{
                        backgroundColor: door.colorVar,
                        transform: isOpening
                          ? 'rotateY(-78deg)'
                          : isHovered
                          ? 'rotateY(-22deg)'
                          : 'rotateY(0deg)',
                      }}
                    >
                      {/* Brushed Brass Nameplate */}
                      <div className="brass-plate relative w-[86%] max-w-[160px] py-2 px-2.5 rounded-[2px] text-center -translate-y-8">
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 left-1.5 w-1 h-1 rounded-full bg-[#5C461E]/70"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-[#5C461E]/70"
                        />
                        <span className="block text-[10px] sm:text-[11px] font-bold tracking-[0.12em] text-[#1A1818] leading-tight">
                          {door.plateTitle}
                        </span>
                      </div>

                      {/* Brass Lever Handle & Keyhole */}
                      <div
                        aria-hidden="true"
                        className="absolute right-3.5 sm:right-4 top-[54%] flex flex-col items-end gap-2"
                      >
                        <div className="flex items-center">
                          <div className="w-7 sm:w-9 h-2 rounded-full brass-plate -mr-1.5" />
                          <div className="w-3.5 h-3.5 rounded-full brass-plate" />
                        </div>
                        <div className="w-2.5 h-4 rounded-full brass-plate flex items-center justify-center mr-0.5">
                          <div className="w-1 h-2 rounded-full bg-[#1A1818]" />
                        </div>
                      </div>

                      {/* Hover "Click to enter" Pill */}
                      <div
                        className={`pointer-events-none absolute inset-x-2 bottom-6 flex justify-center transition-opacity duration-200 ${
                          isHovered && !isOpening ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <span className="px-3 py-1 rounded-full bg-[#1A1818]/90 text-[#E8E4E0] text-[10px] font-medium tracking-wide shadow">
                          Click to enter
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Capability Strip on Hover (Zero Layout Shift) */}
        <div
          className="mt-8 min-h-[96px] rounded-2xl border p-5 sm:p-6 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left"
          style={{
            backgroundColor: 'var(--panel)',
            borderColor: 'var(--line)',
          }}
        >
          {previewDoor ? (
            <>
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
                  {previewDoor.title} · {previewDoor.subtitle}
                </p>
                <p className="text-sm font-medium" style={{ color: 'var(--fg)' }}>
                  {previewDoor.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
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
            </>
          ) : (
            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm" style={{ color: 'var(--muted)' }}>
              <span>
                Hover or focus any door to preview capabilities; click or tap to step inside that discipline&rsquo;s project gallery.
              </span>
              <span className="font-medium uppercase tracking-wider text-[11px]" style={{ color: 'var(--fg)' }}>
                5 Interactive Rooms
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
