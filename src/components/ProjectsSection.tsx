import React, { useState } from 'react';
import { Github, ExternalLink, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { PROJECTS_DATA, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<
    'All' | 'Completed' | 'In Development' | 'Prototype'
  >('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (selectedFilter === 'All') return true;
    return p.status === selectedFilter;
  });

  return (
    <section id="projects" className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#E5E1D5] bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C6A15B] mb-2">
              <span>02. Engineering Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#123B2F] font-serif">
              Selected Projects
            </h2>
            <p className="text-sm sm:text-base text-[#575E55] mt-2 max-w-2xl leading-relaxed">
              Technical documentation of web applications, campus utilities, and IoT hardware prototypes I have built or am currently developing.
            </p>
          </div>

          {/* Interactive Filter Tabs (No-Scrollbar) */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5] self-start md:self-auto overflow-x-auto max-w-full no-scrollbar shadow-2xs">
            {(['All', 'Completed', 'In Development', 'Prototype'] as const).map((filter) => {
              const count =
                filter === 'All'
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter((p) => p.status === filter).length;

              return (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                    selectedFilter === filter
                      ? 'bg-[#123B2F] text-[#FAF9F5] shadow-xs'
                      : 'text-[#575E55] hover:text-[#123B2F] hover:bg-white/60'
                  }`}
                >
                  <span>{filter === 'All' ? 'All Projects' : filter}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      selectedFilter === filter
                        ? 'bg-[#C6A15B] text-[#123B2F] font-bold'
                        : 'bg-[#E5E1D5] text-[#575E55]'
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`group flex flex-col justify-between rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#C6A15B] transition-all duration-300 p-7 hover:-translate-y-1.5 hover:shadow-xl shadow-xs relative text-left reveal delay-${((idx % 3) + 1) * 100}`}
            >
              {/* Top Accent Hairline on Hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#175C46] via-[#C6A15B] to-[#123B2F] opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />

              <div>
                {/* Status Indicator & Category */}
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span
                    className={`font-semibold flex items-center gap-1.5 ${
                      project.status === 'Completed'
                        ? 'text-[#175C46]'
                        : project.status === 'In Development'
                        ? 'text-[#C6A15B]'
                        : 'text-[#123B2F]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        project.status === 'Completed'
                          ? 'bg-[#175C46]'
                          : project.status === 'In Development'
                          ? 'bg-[#C6A15B]'
                          : 'bg-[#123B2F]'
                      }`}
                    />
                    {project.status}
                  </span>
                  <span className="text-[#8A9287] text-[11px] font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-[#123B2F] group-hover:text-[#175C46] transition-colors font-serif">
                  {project.name}
                </h3>

                {/* What it does */}
                <p className="text-sm text-[#575E55] mt-2.5 leading-relaxed line-clamp-3">
                  {project.shortDescription}
                </p>

                {/* Contribution Summary */}
                <div className="mt-4 p-3 rounded-xl bg-[#F0EEE6] border-l-3 border-[#C6A15B] text-xs text-[#242923] leading-relaxed">
                  <span className="font-bold text-[#123B2F]">My Contribution: </span>
                  {project.myContribution}
                </div>

                {/* Tech Tags */}
                <div className="mt-4 pt-3 border-t border-[#E5E1D5] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#575E55] font-mono">
                  {project.techTags.map((tech, i) => (
                    <React.Fragment key={tech}>
                      <span className="text-[#242923] font-medium">{tech}</span>
                      {i < project.techTags.length - 1 && (
                        <span className="text-[#C6A15B]">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-[#E5E1D5] flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#123B2F] hover:text-[#175C46] transition-colors cursor-pointer group-hover:translate-x-0.5"
                >
                  <Layers className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Architecture & Details</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View GitHub Repository"
                      aria-label="GitHub Repository"
                      className="p-2 rounded-lg text-[#575E55] hover:text-[#123B2F] hover:bg-[#F0EEE6] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Live Demo"
                      aria-label="Live Demo"
                      className="p-2 rounded-lg text-[#575E55] hover:text-[#123B2F] hover:bg-[#F0EEE6] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Architectural Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
