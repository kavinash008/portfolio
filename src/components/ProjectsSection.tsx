import React, { useState } from 'react';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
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
    <section id="projects" className="py-24 px-6 lg:px-12 relative z-10 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <span>02. Projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Selected Projects
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
              Technical documentation of web applications, campus utilities, and hardware prototypes I have built or am currently developing.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08] self-start md:self-auto overflow-x-auto max-w-full">
            {(['All', 'Completed', 'In Development', 'Prototype'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedFilter === filter
                    ? 'bg-white text-black shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {filter === 'All' ? 'All Projects' : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl bg-[#090B10]/85 border border-white/[0.07] hover:border-white/[0.18] transition-all duration-300 p-6 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/70 relative overflow-hidden"
            >
              <div className="relative z-10">
                {/* Status Indicator & Category (Unboxed metadata) */}
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span
                    className={`font-medium ${
                      project.status === 'Completed'
                        ? 'text-emerald-400'
                        : project.status === 'In Development'
                        ? 'text-amber-400'
                        : 'text-indigo-300'
                    }`}
                  >
                    ● {project.status}
                  </span>
                  <span className="text-slate-500 text-[11px]">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-lg font-semibold text-white group-hover:text-indigo-200 transition-colors font-display">
                  {project.name}
                </h3>

                {/* What it does */}
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Contribution Summary */}
                <p className="text-xs text-slate-400 mt-3 leading-relaxed border-l border-white/10 pl-3">
                  <span className="text-slate-200 font-medium">Contribution: </span>
                  {project.myContribution}
                </p>

                {/* Tech Tags: Unboxed text with dot separators */}
                <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 font-mono">
                  {project.techTags.map((tech, i) => (
                    <React.Fragment key={tech}>
                      <span className="text-slate-300">{tech}</span>
                      {i < project.techTags.length - 1 && (
                        <span className="text-slate-600">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Action Buttons: GitHub, Details */}
              <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2 relative z-10">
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
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-white/[0.06] hover:bg-white/[0.14] rounded-lg border border-white/[0.1] transition-colors"
                  >
                    <span>Project Details</span>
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
