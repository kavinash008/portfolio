import React, { useState } from 'react';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { PROJECTS_DATA, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'ALL' | 'COMPLETED' | 'IN PROGRESS' | 'PROTOTYPE'>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (selectedFilter === 'ALL') return true;
    return p.status === selectedFilter;
  });

  return (
    <section id="projects" className="py-28 px-6 lg:px-12 relative z-10 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-slate-400 uppercase mb-3">
              <span className="w-6 h-[1px] bg-indigo-500/80" />
              <span>02. CODE & HARDWARE PROOF</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display">
              PROJECTS
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-xl">
              Authentic systems, experiments, and prototypes built during my engineering studies.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08] self-start md:self-auto overflow-x-auto max-w-full">
            {(['ALL', 'COMPLETED', 'IN PROGRESS', 'PROTOTYPE'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  selectedFilter === filter
                    ? 'bg-white text-black shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {filter === 'ALL' ? 'All Projects' : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl bg-[#090B10]/80 border border-white/[0.07] hover:border-white/[0.2] transition-all duration-300 p-6 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/70 relative overflow-hidden"
            >
              {/* Subtle liquid sheen gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-violet-500/0 to-indigo-500/0 group-hover:from-indigo-500/[0.03] group-hover:to-violet-500/[0.04] transition-all duration-500 pointer-events-none" />

              <div className="relative z-10">
                {/* Status Indicator & Category (Unboxed metadata) */}
                <div className="flex items-center justify-between text-xs font-mono mb-3.5">
                  <span
                    className={`font-semibold tracking-wider ${
                      project.status === 'COMPLETED'
                        ? 'text-emerald-400'
                        : project.status === 'IN PROGRESS'
                        ? 'text-amber-400'
                        : 'text-indigo-300'
                    }`}
                  >
                    ● {project.status}
                  </span>
                  <span className="text-slate-500 text-[11px] uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-200 transition-colors font-display line-clamp-1">
                  {project.name}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-slate-300 mt-2.5 line-clamp-3 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Tech Tags: Unboxed text with dot separators */}
                <div className="mt-5 pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 font-mono">
                  {project.techTags.slice(0, 4).map((tech, i) => (
                    <React.Fragment key={tech}>
                      <span className="text-slate-300">{tech}</span>
                      {i < Math.min(project.techTags.length, 4) - 1 && (
                        <span className="text-slate-600">·</span>
                      )}
                    </React.Fragment>
                  ))}
                  {project.techTags.length > 4 && (
                    <span className="text-slate-500 text-[11px]">+{project.techTags.length - 4}</span>
                  )}
                </div>
              </div>

              {/* Action Buttons: GitHub, Details */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2 relative z-10">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>

                <div className="flex items-center gap-2">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors text-xs"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-white/[0.06] hover:bg-white/[0.14] rounded-lg border border-white/[0.1] transition-colors"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal View */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
