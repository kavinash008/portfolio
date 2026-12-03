import React, { useState } from 'react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import { Code, Globe, Sparkles, Wrench, Compass } from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
  programming: Code,
  web: Globe,
  ai: Sparkles,
  tools: Wrench,
  exploring: Compass,
};

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredCategories =
    activeTab === 'all'
      ? SKILLS_CATEGORIES
      : SKILLS_CATEGORIES.filter((c) => c.categoryKey === activeTab);

  return (
    <section
      id="skills"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#243F75]/60 bg-[#101F46] text-[#E8EDF4]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <span className="text-[11px] font-label font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block mb-2">
              03 · Technical Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#E8EDF4] font-serif">
              Skills &amp; Tools
            </h2>
            <p className="text-sm sm:text-base text-[#AEBBCB] mt-2 max-w-xl leading-relaxed">
              Grouped honestly by current working familiarity, tools in active study, and areas under exploration.
            </p>
          </div>

          {/* Category Tabs (No-Scrollbar) */}
          <div className="flex items-center gap-1 p-1 rounded-sm bg-[#080F20] border border-[#243F75] overflow-x-auto max-w-full no-scrollbar">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-2 rounded-sm text-[11px] font-label font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#243F75] text-[#E8EDF4] border border-[#C6A15B]/45'
                  : 'text-[#AEBBCB] hover:text-[#E8EDF4] hover:bg-[#101F46]'
              }`}
            >
              All
            </button>
            {SKILLS_CATEGORIES.map((cat) => (
              <button
                key={cat.categoryKey}
                onClick={() => setActiveTab(cat.categoryKey)}
                className={`px-3.5 py-2 rounded-sm text-[11px] font-label font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  activeTab === cat.categoryKey
                    ? 'bg-[#243F75] text-[#E8EDF4] border border-[#C6A15B]/45'
                    : 'text-[#AEBBCB] hover:text-[#E8EDF4] hover:bg-[#101F46]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Learning Stage Legend */}
        <div className="mb-8 p-4 rounded-sm bg-[#080F20]/75 border border-[#243F75] flex flex-wrap items-center justify-between gap-4 text-xs font-label reveal delay-75">
          <span className="text-[#C6A15B] font-semibold uppercase tracking-[0.14em] text-[11px]">
            Stage Key
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#AEBBCB]">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C6A15B]" />
              <strong className="text-[#E8EDF4] font-semibold">Currently Working With:</strong> Used across coursework &amp; projects
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#AEBBCB]" />
              <strong className="text-[#E8EDF4] font-semibold">Learning:</strong> Actively studying &amp; practicing
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#526985]" />
              <strong className="text-[#E8EDF4] font-semibold">Exploring:</strong> Evaluating for upcoming work
            </span>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal delay-150">
          {filteredCategories.map((cat) => {
            const Icon = categoryIcons[cat.categoryKey] || Code;
            return (
              <div
                key={cat.categoryKey}
                className="p-6 rounded-sm bg-[#080F20]/85 border border-[#243F75] hover:border-[#C6A15B]/50 transition-colors duration-200 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-sm bg-[#101F46] border border-[#243F75] text-[#C6A15B]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#E8EDF4] font-serif leading-tight">
                          {cat.title}
                        </h3>
                        <p className="text-[11px] font-label text-[#C6A15B] mt-0.5">
                          {cat.stage}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#AEBBCB] leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  <div className="space-y-2.5">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 rounded-sm bg-[#101F46]/65 border border-[#243F75]/80 hover:border-[#526985] transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-[#E8EDF4] font-sans">
                            {skill.name}
                          </p>
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              cat.stage === 'Currently Working With'
                                ? 'bg-[#C6A15B]'
                                : cat.stage === 'Learning'
                                ? 'bg-[#AEBBCB]'
                                : 'bg-[#526985]'
                            }`}
                          />
                        </div>
                        <p className="text-[11px] text-[#AEBBCB] mt-1 leading-relaxed">
                          {skill.context}
                        </p>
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
