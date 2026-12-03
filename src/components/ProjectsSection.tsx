import React, { useState } from 'react';
import { Github, ExternalLink, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { PROJECTS_DATA, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<
    'All' | 'Completed' | 'In Progress' | 'Prototype'
  >('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (selectedFilter === 'All') return true;
    return p.status === selectedFilter;
  });

  return (
    <section
      id="projects"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#243F75]/60 bg-[#0C1733] text-[#E8EDF4]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <span className="text-[11px] font-label font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block mb-2">
              02 · Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#E8EDF4] font-serif">
              Projects
            </h2>
            <p className="text-sm sm:text-base text-[#AEBBCB] mt-2 max-w-2xl leading-relaxed">
              Web applications, campus utilities, and embedded prototypes documented with their purpose, implementation, and current status.
            </p>
          </div>

          {/* Filter Tabs (No-Scrollbar) */}
          <div className="flex items-center gap-1 p-1 rounded-sm bg-[#080F20] border border-[#243F75] self-start md:self-auto overflow-x-auto max-w-full no-scrollbar">
            {(['All', 'Completed', 'In Progress', 'Prototype'] as const).map((filter) => {
              const count =
                filter === 'All'
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter((p) => p.status === filter).length;

              return (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-3.5 py-2 rounded-sm text-[11px] font-label font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-200 cursor-pointer flex items-center gap-1.5 ${
                    selectedFilter === filter
                      ? 'bg-[#243F75] text-[#E8EDF4] border border-[#C6A15B]/45'
                      : 'text-[#AEBBCB] hover:text-[#E8EDF4] hover:bg-[#101F46]'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`text-[10px] px-1.5 rounded-sm ${
                      selectedFilter === filter
                        ? 'bg-[#C6A15B] text-[#080F20]'
                        : 'bg-[#101F46] text-[#AEBBCB]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 reveal delay-75">
          {filteredProjects.map((project, idx) => {
            const isLeadRow = selectedFilter === 'All' && idx < 2;
            const colSpanClass = isLeadRow
              ? 'md:col-span-1 lg:col-span-6'
              : 'md:col-span-1 lg:col-span-4';

            return (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                className={`${colSpanClass} group flex flex-col justify-between rounded-sm bg-[#080F20] border border-[#243F75] hover:border-[#C6A15B]/60 hover:bg-[#0B142B] transition-all duration-300 overflow-hidden text-left cursor-pointer`}
              >
                <div>
                  {/* Consistent 16:10 Project Thumbnail Showcase */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101F46] border-b border-[#243F75]">
                    {project.thumbnailUrl ? (
                      <>
                        <img
                          src={project.thumbnailUrl}
                          alt={project.thumbnailAlt || `${project.name} preview`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top block transition-transform duration-500 ease-out md:group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080F20]/75 via-transparent to-transparent pointer-events-none" />
                      </>
                    ) : (
                      /* Neutral Architectural Placeholder (No invented screenshots) */
                      <div className="w-full h-full relative flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#080F20] via-[#101F46] to-[#080F20] transition-transform duration-500 ease-out md:group-hover:scale-[1.02]">
                        {/* Subtle architectural hairline grid */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-3 border border-[#243F75]/65 pointer-events-none"
                        />
                        <div className="relative z-10 flex flex-col items-center text-center gap-2">
                          <div className="p-2.5 rounded-sm bg-[#080F20]/80 border border-[#243F75] text-[#AEBBCB] group-hover:text-[#C6A15B] transition-colors">
                            <ImageIcon className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-label uppercase tracking-[0.2em] text-[#AEBBCB]">
                            {project.category}
                          </span>
                          <span className="text-[11px] font-label text-[#526985]">
                            Preview Image Pending
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Status Badge Overlay */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#080F20]/90 border border-[#243F75] text-[10px] font-label font-semibold uppercase tracking-wider text-[#E8EDF4]">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            project.status === 'Completed'
                              ? 'bg-[#C6A15B]'
                              : project.status === 'In Progress'
                              ? 'bg-[#AEBBCB]'
                              : 'bg-[#526985]'
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] font-label text-[#526985] mb-1.5">
                      <span className="uppercase tracking-wider">{project.category}</span>
                    </div>

                    <h3 className="text-xl font-semibold text-[#E8EDF4] group-hover:text-[#C6A15B] transition-colors font-serif">
                      {project.name}
                    </h3>

                    <p className="text-sm text-[#AEBBCB] mt-2 leading-relaxed">
                      {project.overview}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#243F75]/60 space-y-1.5 text-xs text-[#AEBBCB] leading-relaxed">
                      <p>
                        <span className="font-label font-semibold text-[#E8EDF4] uppercase tracking-wider text-[10px]">
                          Purpose:{' '}
                        </span>
                        {project.purpose}
                      </p>
                      <p>
                        <span className="font-label font-semibold text-[#E8EDF4] uppercase tracking-wider text-[10px]">
                          Built:{' '}
                        </span>
                        {project.implementation}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="mt-4 pt-3 border-t border-[#243F75]/60 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-label text-[#AEBBCB]">
                      {project.techTags.map((tech, i) => (
                        <React.Fragment key={tech}>
                          <span className="text-[#E8EDF4]/90 font-medium">{tech}</span>
                          {i < project.techTags.length - 1 && (
                            <span className="text-[#526985]">/</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 py-4 border-t border-[#243F75]/60 flex items-center justify-between gap-3 bg-[#101F46]/35">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 text-[11px] font-label font-semibold uppercase tracking-[0.14em] text-[#C6A15B] hover:text-[#E8EDF4] transition-colors cursor-pointer"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Repository on GitHub"
                        aria-label={`View ${project.name} on GitHub`}
                        className="p-2 rounded-sm text-[#AEBBCB] hover:text-[#E8EDF4] hover:bg-[#243F75] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Live Demo"
                        aria-label={`Open ${project.name} live demo`}
                        className="p-2 rounded-sm text-[#AEBBCB] hover:text-[#E8EDF4] hover:bg-[#243F75] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
