import React, { useState } from 'react';
import { Github, ExternalLink, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { PROJECTS_DATA, DISCIPLINE_DOORS, Project, DisciplineId } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<'all' | DisciplineId>('all');

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (selectedDiscipline === 'all') return true;
    return p.discipline === selectedDiscipline;
  });

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-14 relative z-10 border-t transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--line)',
        color: 'var(--fg)',
      }}
    >
      <div className="max-w-[88rem] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.2em] block mb-2"
              style={{ color: 'var(--muted)' }}
            >
              Featured Work · Case Studies
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Selected Projects
            </h2>
            <p className="text-sm sm:text-base mt-2 max-w-2xl leading-relaxed" style={{ color: 'var(--muted)' }}>
              Six practical web, mobile, and AI-assisted projects—each documented with my actual contribution, technology stack, and verified links.
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-full border self-start md:self-auto overflow-x-auto max-w-full no-scrollbar"
            style={{
              backgroundColor: 'var(--panel)',
              borderColor: 'var(--line)',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedDiscipline('all')}
              className="px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
              style={
                selectedDiscipline === 'all'
                  ? { backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }
                  : { color: 'var(--muted)' }
              }
            >
              All ({PROJECTS_DATA.length})
            </button>
            {DISCIPLINE_DOORS.filter((d) =>
              PROJECTS_DATA.some((p) => p.discipline === d.id)
            ).map((door) => (
              <button
                key={door.id}
                type="button"
                onClick={() => setSelectedDiscipline(door.id)}
                className="px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                style={
                  selectedDiscipline === door.id
                    ? { backgroundColor: 'var(--btn-bg)', color: 'var(--btn-fg)' }
                    : { color: 'var(--muted)' }
                }
              >
                {door.title}
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Card-Deck Gallery */}
        <div className="space-y-8 pb-[6vh]">
          {filteredProjects.map((project, idx) => {
            const isFlipped = idx % 2 === 1;

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="deck-card group rounded-[22px] lg:rounded-[28px] border shadow-xl overflow-hidden cursor-pointer"
                style={
                  {
                    '--deck-idx': idx,
                    backgroundColor: 'var(--card)',
                    borderColor: 'var(--card-line)',
                  } as React.CSSProperties
                }
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-8 lg:p-12">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-5 text-left space-y-4 ${
                      isFlipped ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
                      <span>Project {project.number}</span>
                      <span>·</span>
                      <span>{project.status}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                      {project.name}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {project.overview}
                    </p>

                    <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                      <strong style={{ color: 'var(--fg)' }}>Contribution: </strong>
                      {project.contribution}
                    </p>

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

                    <div
                      className="pt-2 flex flex-wrap items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-medium cursor-pointer"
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
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-medium"
                          style={{ borderColor: 'var(--line)', color: 'var(--fg)' }}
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
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-medium"
                          style={{ borderColor: 'var(--line)', color: 'var(--fg)' }}
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Visual Stage Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isFlipped ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div
                      className="aspect-[16/9] w-full rounded-2xl overflow-hidden border group"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--line)',
                      }}
                    >
                      {project.thumbnailUrl ? (
                        <img
                          src={project.thumbnailUrl}
                          alt={project.thumbnailAlt || `${project.name} preview`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center block transition-transform duration-500 ease-out md:group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-2">
                          <ImageIcon className="w-6 h-6 opacity-50" />
                          <span className="text-xs font-medium">{project.name}</span>
                          <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
                            Preview Image Pending
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
