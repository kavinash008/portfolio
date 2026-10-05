import React, { useState } from 'react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import { Code, Globe, Database, Wrench, Sparkles, Cpu } from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
  programming: Code,
  web: Globe,
  backend: Database,
  tools: Wrench,
  ai: Sparkles,
  iot: Cpu,
};

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredCategories =
    activeTab === 'all'
      ? SKILLS_CATEGORIES
      : SKILLS_CATEGORIES.filter((c) => c.categoryKey === activeTab);

  return (
    <section id="skills" className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-indigo-400 uppercase mb-3">
              <span className="w-6 h-[1px] bg-indigo-500/60" />
              <span>03. TECHNICAL CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display">
              SKILLS & TOOLS
            </h2>
            <p className="text-base text-slate-300 mt-2 max-w-xl">
              Categorized honestly by practical experience without arbitrary percentages.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Categories
            </button>
            {SKILLS_CATEGORIES.map((cat) => (
              <button
                key={cat.categoryKey}
                onClick={() => setActiveTab(cat.categoryKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === cat.categoryKey
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Legend for Experience Categories */}
        <div className="mb-8 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <span className="text-slate-400 font-semibold uppercase tracking-wider">
            Proficiency Levels:
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <strong className="text-emerald-300 font-medium">Comfortable:</strong> Regular hands-on usage
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              <strong className="text-indigo-300 font-medium">Working Knowledge:</strong> Built practical projects
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <strong className="text-amber-300 font-medium">Learning:</strong> Actively studying & coding
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              <strong className="text-violet-300 font-medium">Exploring:</strong> Prototyping & evaluating
            </span>
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => {
            const Icon = categoryIcons[cat.categoryKey] || Code;
            return (
              <div
                key={cat.categoryKey}
                className="p-6 rounded-2xl bg-[#0D0F16] border border-white/[0.08] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white font-display">
                        {cat.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 line-clamp-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white font-mono">
                            {skill.name}
                          </p>
                          {skill.notes && (
                            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                              {skill.notes}
                            </p>
                          )}
                        </div>

                        {/* Unboxed Status Label with Dot */}
                        <div className="flex items-center gap-1.5 text-xs font-mono shrink-0 pl-2">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              skill.level === 'Comfortable'
                                ? 'bg-emerald-400'
                                : skill.level === 'Working Knowledge'
                                ? 'bg-indigo-400'
                                : skill.level === 'Learning'
                                ? 'bg-amber-400'
                                : 'bg-violet-400'
                            }`}
                          />
                          <span
                            className={
                              skill.level === 'Comfortable'
                                ? 'text-emerald-300'
                                : skill.level === 'Working Knowledge'
                                ? 'text-indigo-300'
                                : skill.level === 'Learning'
                                ? 'text-amber-300'
                                : 'text-violet-300'
                            }
                          >
                            {skill.level}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
