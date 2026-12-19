import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  ExternalLink,
  Image as ImageIcon,
  Award,
  CheckCircle2,
} from 'lucide-react';
import {
  DisciplineDoor,
  PROJECTS_DATA,
  ACHIEVEMENTS,
  ORYNEX_INFO,
  Project,
} from '../data/portfolioData';

interface DisciplineRoomProps {
  door: DisciplineDoor;
  onBack: () => void;
  onSelectProject: (project: Project) => void;
  onStartEnquiry: (scope?: string) => void;
}

const scopeByDoor: Record<DisciplineDoor['id'], string> = {
  'web-dev': 'Website',
  'app-dev': 'Android Application',
  'ai-automation': 'AI Integration',
  'ui-ux': 'UI/UX Design',
  'graphic-design': 'Presentation / Creative Design',
};

export const DisciplineRoom: React.FC<DisciplineRoomProps> = ({
  door,
  onBack,
  onSelectProject,
  onStartEnquiry,
}) => {
  const projects = PROJECTS_DATA.filter((p) => door.relatedProjectIds.includes(p.id));
  const isAppRoom = door.id === 'app-dev';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [door.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  return (
    <div
      className="min-h-screen pt-24 pb-24 px-4 sm:px-8 lg:px-20 transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
    >
      <div className="max-w-[88rem] mx-auto">
        {/* Top Sticky Return Bar */}
        <div className="sticky top-20 z-30 py-3 mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium shadow-sm transition-transform hover:-translate-x-0.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--panel)',
              borderColor: 'var(--line)',
              color: 'var(--fg)',
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to the doors</span>
          </button>

          <button
            type="button"
            onClick={() => onStartEnquiry(scopeByDoor[door.id])}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-opacity hover:opacity-90 cursor-pointer"
            style={{
              backgroundColor: 'var(--btn-bg)',
              color: 'var(--btn-fg)',
            }}
          >
            <span>Discuss {door.title}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Room Intro */}
        <div className="mb-14 max-w-3xl text-left space-y-5">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: door.colorVar }}
            />
            <span>Door {door.doorNumber} · {door.subtitle}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[5rem] font-semibold leading-[0.95] tracking-tight">
            {door.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
            {door.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {door.capabilities.map((cap) => (
              <span
                key={cap}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border"
                style={{
                  backgroundColor: 'var(--panel)',
                  borderColor: 'var(--line)',
                  color: 'var(--fg)',
                }}
              >
                <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                {cap}
              </span>
            ))}
          </div>
        </div>

        {/* Sticky Card-Deck One-Project-At-A-Time Gallery */}
        <div className="space-y-10 pb-[10vh]">
          {projects.map((project, idx) => {
            const isFlipped = idx % 2 === 1;

            return (
              <article
                key={project.id}
                className="deck-card rounded-[22px] lg:rounded-[28px] border shadow-xl overflow-hidden"
                style={
                  {
                    '--deck-idx': idx,
                    backgroundColor: 'var(--card)',
                    borderColor: 'var(--card-line)',
                  } as React.CSSProperties
                }
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 p-6 sm:p-8 lg:p-12 min-h-[520px] lg:min-h-[600px]">
                  {/* Info Column (5fr on desktop) */}
                  <div
                    className={`lg:col-span-5 text-left space-y-5 ${
                      isFlipped ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
                      <span>Project {project.number}</span>
                      <span>·</span>
                      <span>{project.status}</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                      {project.name}
                    </h2>

                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {project.overview}
                    </p>

                    <div className="space-y-2 text-xs sm:text-sm" style={{ color: 'var(--muted)' }}>
                      <p>
                        <strong style={{ color: 'var(--fg)' }}>Purpose: </strong>
                        {project.purpose}
                      </p>
                      <p>
                        <strong style={{ color: 'var(--fg)' }}>Contribution: </strong>
                        {project.contribution}
                      </p>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium border"
                          style={{
                            backgroundColor: 'var(--panel)',
                            borderColor: 'var(--line)',
                            color: 'var(--fg)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium cursor-pointer transition-opacity hover:opacity-90"
                        style={{
                          backgroundColor: 'var(--btn-bg)',
                          color: 'var(--btn-fg)',
                        }}
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-medium transition-colors"
                          style={{
                            borderColor: 'var(--line)',
                            color: 'var(--fg)',
                          }}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Site</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-medium transition-colors"
                          style={{
                            borderColor: 'var(--line)',
                            color: 'var(--fg)',
                          }}
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Device Stage Column (7fr on desktop) */}
                  <div
                    className={`lg:col-span-7 perspective-1900 flex justify-center items-center ${
                      isFlipped ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {isAppRoom ? (
                      /* Mobile App Showcase Frame (16:9 widescreen cover friendly) */
                      <div
                        className="w-full max-w-[640px] transition-transform duration-500 group"
                        style={{
                          transform: isFlipped ? 'rotateY(6deg)' : 'rotateY(-6deg)',
                        }}
                      >
                        <div
                          className="rounded-2xl p-2.5 sm:p-3 border shadow-2xl"
                          style={{
                            backgroundColor: '#121212',
                            borderColor: '#2A2828',
                          }}
                        >
                          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#1A1818] flex items-center justify-center">
                            {project.thumbnailUrl ? (
                              <img
                                src={project.thumbnailUrl}
                                alt={project.thumbnailAlt || project.name}
                                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out md:group-hover:scale-[1.03]"
                                loading="lazy"
                                decoding="async"
                              />
                            ) : (
                              <div className="p-6 text-center space-y-2 text-[#E8E4E0]">
                                <ImageIcon className="w-6 h-6 mx-auto opacity-60" />
                                <p className="text-xs font-medium">{project.name}</p>
                                <p className="text-[11px] opacity-60">Android UI Screenshot Pending</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Desktop Monitor Bezel */
                      <div
                        className="w-full max-w-[680px] transition-transform duration-500 group"
                        style={{
                          transform: isFlipped ? 'rotateY(8deg)' : 'rotateY(-8deg)',
                        }}
                      >
                        <div
                          className="rounded-2xl p-2.5 sm:p-3 border shadow-2xl"
                          style={{
                            backgroundColor: '#141313',
                            borderColor: '#2F2C2C',
                          }}
                        >
                          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#1E1C1C] flex items-center justify-center">
                            {project.thumbnailUrl ? (
                              <img
                                src={project.thumbnailUrl}
                                alt={project.thumbnailAlt || project.name}
                                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out md:group-hover:scale-[1.03]"
                                loading="lazy"
                                decoding="async"
                              />
                            ) : (
                              <div className="p-8 text-center space-y-2 text-[#E8E4E0]">
                                <ImageIcon className="w-7 h-7 mx-auto opacity-60" />
                                <p className="text-sm font-medium">{project.name}</p>
                                <p className="text-xs opacity-60">Preview Screenshot Pending</p>
                              </div>
                            )}
                          </div>
                        </div>
                        {/* Monitor Stand */}
                        <div className="w-20 h-4 mx-auto bg-gradient-to-b from-[#2A2727] to-[#1A1818]" />
                        <div className="w-40 h-1.5 mx-auto rounded-full bg-[#2A2727]" />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Additional Genuine Design & Presentation Recognition for Graphic / UI-UX Doors */}
          {(door.id === 'graphic-design' || door.id === 'ui-ux') && (
            <div
              className="rounded-[24px] border p-6 sm:p-10 text-left space-y-6"
              style={{
                backgroundColor: 'var(--panel)',
                borderColor: 'var(--line)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                <h3 className="text-xl font-semibold">
                  Verified Design &amp; Presentation Recognition
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {ACHIEVEMENTS.filter((a) =>
                  door.id === 'ui-ux'
                    ? a.title.includes('Website') || a.title.includes('Prompt')
                    : a.title.includes('Poster') || a.title.includes('Paper') || a.title.includes('Website')
                ).map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl border"
                    style={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--card-line)',
                    }}
                  >
                    <p className="text-[11px] uppercase tracking-wider font-medium" style={{ color: 'var(--muted)' }}>
                      {item.category} · {item.year}
                    </p>
                    <h4 className="text-base font-semibold mt-1">{item.title}</h4>
                    <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              {door.id === 'graphic-design' && (
                <p className="text-xs" style={{ color: 'var(--muted)' }}>
                  Also delivering Presentations, Posters, and Digital Branding through <strong style={{ color: 'var(--fg)' }}>{ORYNEX_INFO.name}</strong> (founded by {ORYNEX_INFO.founder} &amp; {ORYNEX_INFO.coFounder}).
                </p>
              )}
            </div>
          )}
        </div>

        {/* Bottom Return Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: 'var(--line)' }}>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--panel)',
              borderColor: 'var(--line)',
              color: 'var(--fg)',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all 5 doors</span>
          </button>

          <button
            type="button"
            onClick={() => onStartEnquiry(scopeByDoor[door.id])}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--btn-bg)',
              color: 'var(--btn-fg)',
            }}
          >
            <span>Start a {door.title} enquiry</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
