import React, { useState } from 'react';
import { Github, ExternalLink, Layers } from 'lucide-react';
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
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#D8CBC2] bg-[#F5F0E9] text-[#112250]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <span className="text-[11px] font-label font-semibold uppercase tracking-[0.2em] text-[#3C5070] block mb-2">
              02 · Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#112250] font-serif">
              Projects
            </h2>
            <p className="text-sm sm:text-base text-[#3C5070] mt-2 max-w-2xl leading-relaxed">
              Web applications, campus utilities, and embedded prototypes documented with their purpose, implementation, and current status.
            </p>
          </div>

          {/* Filter Tabs (No-Scrollbar) */}
          <div className="flex items-center gap-1 p-1 rounded-sm bg-[#D8CBC2]/35 border border-[#D8CBC2] self-start md:self-auto overflow-x-auto max-w-full no-scrollbar">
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
                      ? 'bg-[#112250] text-[#F5F0E9]'
                      : 'text-[#3C5070] hover:text-[#112250] hover:bg-white/50'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`text-[10px] px-1.5 rounded-sm ${
                      selectedFilter === filter
                        ? 'bg-[#E0C68F] text-[#112250]'
                        : 'bg-[#D8CBC2]/60 text-[#3C5070]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal delay-75">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-sm bg-white/70 border border-[#D8CBC2] hover:border-[#112250] transition-all duration-300 p-6 sm:p-7 hover:-translate-y-1 relative text-left"
            >
              {/* Subtle top champagne accent on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#E0C68F] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div>
                {/* Status & Category */}
                <div className="flex items-center justify-between text-[11px] font-label mb-3">
                  <span
                    className={`font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
                      project.status === 'Completed'
                        ? 'text-[#112250]'
                        : project.status === 'In Progress'
                        ? 'text-[#3C5070]'
                        : 'text-[#3C5070]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        project.status === 'Completed'
                          ? 'bg-[#112250]'
                          : project.status === 'In Progress'
                          ? 'bg-[#E0C68F]'
                          : 'bg-[#3C5070]'
                      }`}
                    />
                    {project.status}
                  </span>
                  <span className="text-[#3C5070] font-medium">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-[#112250] group-hover:text-[#3C5070] transition-colors font-serif">
                  {project.name}
                </h3>

                {/* Overview */}
                <p className="text-sm text-[#3C5070] mt-2.5 leading-relaxed">
                  {project.overview}
                </p>

                {/* Purpose & Implementation */}
                <div className="mt-4 pt-3 border-t border-[#D8CBC2]/70 space-y-2 text-xs text-[#3C5070] leading-relaxed">
                  <p>
                    <span className="font-label font-semibold text-[#112250] uppercase tracking-wider text-[10px]">
                      Purpose:{' '}
                    </span>
                    {project.purpose}
                  </p>
                  <p>
                    <span className="font-label font-semibold text-[#112250] uppercase tracking-wider text-[10px]">
                      Built:{' '}
                    </span>
                    {project.implementation}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mt-4 pt-3 border-t border-[#D8CBC2]/70 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-label text-[#3C5070]">
                  {project.techTags.map((tech, i) => (
                    <React.Fragment key={tech}>
                      <span className="text-[#112250] font-medium">{tech}</span>
                      {i < project.techTags.length - 1 && (
                        <span className="text-[#D8CBC2]">/</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-6 pt-4 border-t border-[#D8CBC2]/70 flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-label font-semibold uppercase tracking-[0.14em] text-[#112250] hover:text-[#3C5070] transition-colors cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5 text-[#3C5070]" />
                  <span>Project Details</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Repository on GitHub"
                      aria-label={`View ${project.name} on GitHub`}
                      className="p-2 rounded-sm text-[#3C5070] hover:text-[#112250] hover:bg-[#D8CBC2]/35 transition-colors"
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
                      className="p-2 rounded-sm text-[#3C5070] hover:text-[#112250] hover:bg-[#D8CBC2]/35 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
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
