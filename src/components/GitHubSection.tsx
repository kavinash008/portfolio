import React, { useState, useEffect } from 'react';
import { Github, Star, GitFork, ExternalLink, RefreshCw, Code2, BookOpen } from 'lucide-react';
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
    name: 'Campus-one-ai',
    description: 'Multi-role college portal for students, faculty, and administrators with sustainability tracking views.',
    html_url: 'https://github.com/kavinash008/Campus-one-ai',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2026-03-12T00:00:00Z',
  },
  {
    id: 2,
    name: 'College-portal',
    description: 'Campus web portal where students can request services and track maintenance complaints.',
    html_url: 'https://github.com/kavinash008/College-portal',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2026-02-18T00:00:00Z',
  },
  {
    id: 3,
    name: 'e-commerce-website2',
    description: 'Frontend e-commerce storefront for browsing tea powder blends and managing cart orders.',
    html_url: 'https://github.com/kavinash008/e-commerce-website2',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2026-01-20T00:00:00Z',
  },
  {
    id: 4,
    name: 'Photo-booth',
    description: 'Browser webcam photo booth built for college events using WebRTC and HTML5 Canvas.',
    html_url: 'https://github.com/kavinash008/Photo-booth',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2025-11-10T00:00:00Z',
  },
  {
    id: 5,
    name: 'Tution-attendance-app',
    description: 'Daily student attendance tracking utility built for private tuition batches.',
    html_url: 'https://github.com/kavinash008/Tution-attendance-app',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2025-10-04T00:00:00Z',
  },
  {
    id: 6,
    name: 'School-students-portal-app',
    description: 'School management portal with separate views for administrators, teachers, students, and parents.',
    html_url: 'https://github.com/kavinash008/School-students-portal-app',
    stargazers_count: 0,
    forks_count: 0,
    language: 'JavaScript',
    updated_at: '2025-09-15T00:00:00Z',
  },
];

export const GitHubSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchGitHubRepos = async () => {
      setLoading(true);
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
        // Keep fallback repos gracefully
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchGitHubRepos();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-24 px-6 lg:px-12 relative z-10 border-t border-white/[0.05] bg-[#07080C]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <span>Open Source · GitHub</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              GitHub Repositories
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-xl">
              Public repositories containing source code from my coursework, web applications, and personal experiments.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-500 hidden sm:inline-block">
              {isLive ? '● Live GitHub API' : '● Public Repositories'}
            </span>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-medium border border-white/[0.12] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub Profile</span>
            </a>
          </div>
        </div>

        {/* Repositories Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#0D0F16] border border-white/[0.07] hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-indigo-300 group-hover:text-indigo-200">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>kavinash008 /</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors font-display line-clamp-1">
                  {repo.name}
                </h3>

                <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                  {repo.description || 'Public repository created during software experimentation.'}
                </p>
              </div>

              {/* Repo Metadata Footer (Zero-Pill clean unboxed text) */}
              <div className="mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-indigo-400" />
                      <span>{repo.language}</span>
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-slate-400">
                    <Star className="w-3 h-3" />
                    <span>{repo.stargazers_count}</span>
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <GitFork className="w-3 h-3" />
                    <span>{repo.forks_count}</span>
                  </span>
                </div>

                <span className="text-[10px] text-slate-500">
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
