import React, { useState } from 'react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import { Code, Globe, Database, Wrench, Sparkles, Cpu, Layers } from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
  programming: Code,
  ai: Sparkles,
  web: Globe,
  iot: Cpu,
  tools: Wrench,
};

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredCategories =
    activeTab === 'all'
      ? SKILLS_CATEGORIES
      : SKILLS_CATEGORIES.filter((c) => c.categoryKey === activeTab);

  return (
    <section id="skills" className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#E5E1D5] bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C6A15B] mb-2">
              <span>03. Capabilities & Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#123B2F] font-serif">
              Technical Skills & Tools
            </h2>
            <p className="text-sm sm:text-base text-[#575E55] mt-2 max-w-xl leading-relaxed">
              Organized by practical familiarity and project implementation rather than misleading percentages.
            </p>
          </div>

          {/* Category Tabs with No-Scrollbar utility */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5] overflow-x-auto max-w-full no-scrollbar shadow-2xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#123B2F] text-[#FAF9F5] shadow-xs'
                  : 'text-[#575E55] hover:text-[#123B2F] hover:bg-white/60'
              }`}
            >
              All Skills ({SKILLS_CATEGORIES.reduce((acc, c) => acc + c.skills.length, 0)})
            </button>
            {SKILLS_CATEGORIES.map((cat) => (
              <button
                key={cat.categoryKey}
                onClick={() => setActiveTab(cat.categoryKey)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeTab === cat.categoryKey
                    ? 'bg-[#123B2F] text-[#FAF9F5] shadow-xs'
                    : 'text-[#575E55] hover:text-[#123B2F] hover:bg-white/60'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Legend for Experience Categories */}
        <div className="mb-8 p-4 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5] flex flex-wrap items-center justify-between gap-4 text-xs font-mono reveal delay-100">
          <span className="text-[#123B2F] font-bold uppercase tracking-wider">
            Proficiency Levels:
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-1.5 text-[#242923]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#175C46]" />
              <strong className="text-[#123B2F] font-semibold">Comfortable:</strong> Regular hands-on usage
            </span>
            <span className="flex items-center gap-1.5 text-[#242923]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C6A15B]" />
              <strong className="text-[#C6A15B] font-semibold">Working Knowledge:</strong> Built practical projects
            </span>
            <span className="flex items-center gap-1.5 text-[#242923]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#575E55]" />
              <strong className="text-[#575E55] font-semibold">Learning:</strong> Actively studying & coding
            </span>
            <span className="flex items-center gap-1.5 text-[#242923]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8A9287]" />
              <strong className="text-[#8A9287] font-semibold">Exploring:</strong> Prototyping & evaluating
            </span>
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat, idx) => {
            const Icon = categoryIcons[cat.categoryKey] || Code;
            return (
              <div
                key={cat.categoryKey}
                className={`p-6 rounded-2xl bg-[#FFFFFF] border border-[#E5E1D5] hover:border-[#C6A15B] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md text-left reveal delay-${((idx % 3) + 1) * 100}`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-[#123B2F]/10 text-[#123B2F]">
                      <Icon className="w-4 h-4 text-[#123B2F]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#123B2F] font-serif">
                        {cat.title}
                      </h3>
                      <p className="text-[11px] text-[#575E55] line-clamp-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 rounded-xl bg-[#F0EEE6] border border-[#E5E1D5]/60 hover:border-[#123B2F]/40 transition-colors flex items-center justify-between"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#242923] font-mono">
                            {skill.name}
                          </p>
                          {skill.notes && (
                            <p className="text-[11px] text-[#575E55] mt-0.5 line-clamp-1">
                              {skill.notes}
                            </p>
                          )}
                        </div>

                        {/* Unboxed Status Label with Dot */}
                        <div className="flex items-center gap-1.5 text-xs font-mono shrink-0 pl-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              skill.level === 'Comfortable'
                                ? 'bg-[#175C46]'
                                : skill.level === 'Working Knowledge'
                                ? 'bg-[#C6A15B]'
                                : skill.level === 'Learning'
                                ? 'bg-[#575E55]'
                                : 'bg-[#8A9287]'
                            }`}
                          />
                          <span
                            className={
                              skill.level === 'Comfortable'
                                ? 'text-[#175C46] font-semibold'
                                : skill.level === 'Working Knowledge'
                                ? 'text-[#C6A15B] font-semibold'
                                : skill.level === 'Learning'
                                ? 'text-[#575E55] font-medium'
                                : 'text-[#8A9287] font-medium'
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
