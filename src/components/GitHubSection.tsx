import React, { useState, useEffect } from 'react';
import { Github, Star, GitFork, ExternalLink, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: 'KVN-tea-powder',
    description: 'E-commerce storefront with administrative order management panel.',
    html_url: 'https://github.com/kavinash008/KVN-tea-powder',
    stargazers_count: 0,
    forks_count: 0,
    language: 'TypeScript',
    updated_at: '2026-11-11T00:00:00Z',
  },
  {
    id: 2,
    name: 'Campus-one-ai',
    description: 'Multi-role campus portal for students, faculty, and administrators.',
    html_url: 'https://github.com/kavinash008/Campus-one-ai',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2026-08-25T00:00:00Z',
  },
  {
    id: 3,
    name: 'College-portal',
    description: 'Campus service portal for submitting and tracking maintenance requests.',
    html_url: 'https://github.com/kavinash008/College-portal',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2026-09-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'Photo-booth',
    description: 'Browser webcam photo booth built with WebRTC and HTML5 Canvas.',
    html_url: 'https://github.com/kavinash008/Photo-booth',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2026-09-03T00:00:00Z',
  },
  {
    id: 5,
    name: 'Tution-attendance-app',
    description: 'Daily student attendance tracking utility for tutoring batches.',
    html_url: 'https://github.com/kavinash008/Tution-attendance-app',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2026-07-26T00:00:00Z',
  },
  {
    id: 6,
    name: 'School-students-portal-app',
    description: 'School portal with views for administrators, teachers, students, and parents.',
    html_url: 'https://github.com/kavinash008/School-students-portal-app',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2026-08-06T00:00:00Z',
  },
];

export const GitHubSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchGitHubRepos = async () => {
      try {
        const res = await fetch('https://api.github.com/users/kavinash008/repos?sort=updated&per_page=6', {
          headers: {
            Accept: 'application/vnd.github.v3+json',
          },
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0 && isMounted) {
            setRepos(data);
            setIsLive(true);
          }
        }
      } catch {
        // Fallback maintained gracefully
      }
    };

    fetchGitHubRepos();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-24 px-6 lg:px-12 relative z-10 border-t border-[#243F75]/60 bg-[#080F20] text-[#E8EDF4]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <span className="text-[11px] font-label font-semibold uppercase tracking-[0.2em] text-[#C6A15B] block mb-2">
              Open Source · Repositories
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#E8EDF4] font-serif">
              GitHub Activity
            </h2>
            <p className="text-sm sm:text-base text-[#AEBBCB] mt-2 max-w-xl leading-relaxed">
              Public repositories hosting coursework, web utilities, and application source code.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-label text-[#AEBBCB] hidden sm:inline-block">
              {isLive ? '● Live GitHub API' : '● Public Repositories'}
            </span>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#243F75] hover:bg-[#101F46] text-[#E8EDF4] border border-[#C6A15B]/45 text-[11px] font-label font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <Github className="w-4 h-4 text-[#C6A15B]" />
              <span>@kavinash008</span>
            </a>
          </div>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal delay-75">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-sm bg-[#101F46]/65 border border-[#243F75] hover:border-[#C6A15B]/60 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group text-left"
            >
              <div>
                <div className="flex items-center justify-between text-[#AEBBCB] mb-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-label font-medium text-[#AEBBCB]">
                    <BookOpen className="w-3.5 h-3.5 text-[#C6A15B]" />
                    <span>kavinash008 /</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 opacity-55 group-hover:opacity-100 group-hover:text-[#C6A15B] transition-all" />
                </div>

                <h3 className="text-lg font-semibold text-[#E8EDF4] group-hover:text-[#C6A15B] transition-colors font-serif line-clamp-1">
                  {repo.name}
                </h3>

                <p className="text-xs text-[#AEBBCB] mt-2 line-clamp-2 leading-relaxed">
                  {repo.description || 'Public repository created during coursework and web development practice.'}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#243F75]/70 flex items-center justify-between text-xs text-[#AEBBCB] font-label">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 text-[#E8EDF4] font-medium">
                      <span className="w-2 h-2 rounded-full bg-[#C6A15B]" />
                      <span>{repo.language}</span>
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#C6A15B]" />
                    <span>{repo.stargazers_count}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3 text-[#526985]" />
                    <span>{repo.forks_count}</span>
                  </span>
                </div>

                <span className="text-[11px] text-[#526985]">
                  {new Date(repo.updated_at).toLocaleDateString(undefined, {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
