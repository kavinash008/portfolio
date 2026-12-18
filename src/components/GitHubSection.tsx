import React, { useState, useEffect, useMemo } from 'react';
import { Github, Star, GitFork, ExternalLink, BookOpen, Activity } from 'lucide-react';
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

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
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

const formatEventLabel = (type: string) => {
  switch (type) {
    case 'PushEvent':
      return 'Pushed commits to';
    case 'CreateEvent':
      return 'Created repository / branch in';
    case 'PullRequestEvent':
      return 'Updated pull request in';
    case 'WatchEvent':
      return 'Starred';
    default:
      return 'Activity in';
  }
};

export const GitHubSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [publicRepoCount, setPublicRepoCount] = useState<number | null>(null);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [apiStatus, setApiStatus] = useState<'loading' | 'live' | 'fallback'>('loading');

  useEffect(() => {
    let isMounted = true;
    const headers = { Accept: 'application/vnd.github.v3+json' };

    const fetchGitHubData = async () => {
      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch('https://api.github.com/users/kavinash008', { headers }),
          fetch('https://api.github.com/users/kavinash008/repos?sort=updated&per_page=6', { headers }),
          fetch('https://api.github.com/users/kavinash008/events/public?per_page=30', { headers }),
        ]);

        if (!isMounted) return;

        let gotLive = false;
        if (userRes.ok) {
          const userData = await userRes.json();
          if (typeof userData.public_repos === 'number') {
            setPublicRepoCount(userData.public_repos);
            gotLive = true;
          }
        }
        if (reposRes.ok) {
          const repoData = await reposRes.json();
          if (Array.isArray(repoData) && repoData.length > 0) {
            setRepos(repoData);
            gotLive = true;
          }
        }
        if (eventsRes.ok) {
          const eventData = await eventsRes.json();
          if (Array.isArray(eventData)) {
            setEvents(eventData);
          }
        }

        setApiStatus(gotLive ? 'live' : 'fallback');
      } catch {
        if (isMounted) setApiStatus('fallback');
      }
    };

    fetchGitHubData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Build an honest 12-week (84-day) activity heatmap from actual fetched public events only
  const heatmapCells = useMemo(() => {
    const countsByDay: Record<string, number> = {};
    events.forEach((ev) => {
      const day = ev.created_at.slice(0, 10);
      countsByDay[day] = (countsByDay[day] || 0) + 1;
    });

    const today = new Date();
    const cells: { date: string; count: number }[] = [];
    for (let i = 83; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      cells.push({ date: key, count: countsByDay[key] || 0 });
    }
    return cells;
  }, [events]);

  return (
    <section
      id="github"
      className="py-24 px-6 lg:px-12 relative z-10 border-t border-[var(--line)] bg-[var(--bg)] text-[var(--fg)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] block mb-2">
              Open Source · GitHub
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--fg)]">
              GitHub Activity &amp; Repositories
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] mt-2 max-w-xl leading-relaxed">
              Public repositories, languages, and recent activity fetched directly from the GitHub API.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {publicRepoCount !== null && (
              <span className="px-3.5 py-1.5 rounded-full bg-[var(--panel)] border border-[var(--line)] text-xs text-[var(--fg)]">
                <strong className="font-semibold">{publicRepoCount}</strong> Public Repositories
              </span>
            )}
            <span className="text-[11px] text-[var(--muted)]">
              {apiStatus === 'live'
                ? '● Live GitHub API'
                : apiStatus === 'loading'
                ? '○ Connecting to GitHub...'
                : '○ Cached Repository Snapshot'}
            </span>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--btn-bg)] hover:opacity-90 text-[var(--btn-fg)] text-xs font-medium tracking-tight transition-opacity"
            >
              <Github className="w-4 h-4" />
              <span>@kavinash008</span>
            </a>
          </div>
        </div>

        {/* Contribution Activity Heatmap + Recent Public Events */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 text-left reveal delay-75">
          {/* 12-Week Public Activity Heatmap */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-[var(--panel)] border border-[var(--line)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[var(--fg)] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[var(--accent)]" />
                <span>Recent Public Activity Heatmap (Last 12 Weeks)</span>
              </h3>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                {events.length > 0 ? `${events.length} public events` : 'API-verified'}
              </span>
            </div>

            <div className="overflow-x-auto no-scrollbar pb-1">
              <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[420px]">
                {heatmapCells.map((cell) => {
                  const bg =
                    cell.count >= 4
                      ? 'bg-[var(--fg)]'
                      : cell.count >= 2
                      ? 'bg-[var(--accent)]'
                      : cell.count === 1
                      ? 'bg-[var(--muted)]/55'
                      : 'bg-[var(--card)] border border-[var(--line)]';
                  return (
                    <div
                      key={cell.date}
                      title={`${cell.date}: ${cell.count} public event${cell.count === 1 ? '' : 's'}`}
                      className={`w-3.5 h-3.5 rounded-[3px] ${bg}`}
                    />
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] text-[var(--muted)] mt-3">
              Reflects public GitHub events returned by the unauthenticated GitHub Events API.
            </p>
          </div>

          {/* Recent Public Activity List */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-[var(--panel)] border border-[var(--line)] flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-[var(--fg)] mb-3">
                Recent Public Events
              </h3>
              {events.length > 0 ? (
                <ul className="space-y-2.5 text-xs">
                  {events.slice(0, 4).map((ev) => (
                    <li
                      key={ev.id}
                      className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--line)] flex items-center justify-between gap-2"
                    >
                      <span className="text-[var(--muted)] truncate">
                        {formatEventLabel(ev.type)}{' '}
                        <strong className="text-[var(--fg)] font-medium">
                          {ev.repo.name.replace('kavinash008/', '')}
                        </strong>
                      </span>
                      <span className="text-[10px] text-[var(--muted)] shrink-0">
                        {new Date(ev.created_at).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  {apiStatus === 'fallback'
                    ? 'GitHub public event stream is temporarily unavailable or rate-limited. Explore repositories directly below.'
                    : 'Loading recent public activity...'}
                </p>
              )}
            </div>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:text-[var(--fg)] transition-colors"
            >
              <span>View full profile on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal delay-150">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-[var(--panel)] border border-[var(--line)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group text-left"
            >
              <div>
                <div className="flex items-center justify-between text-[var(--muted)] mb-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                    <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>kavinash008 /</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 opacity-55 group-hover:opacity-100 group-hover:text-[var(--fg)] transition-all" />
                </div>

                <h3 className="text-lg font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors line-clamp-1">
                  {repo.name}
                </h3>

                <p className="text-xs text-[var(--muted)] mt-2 line-clamp-2 leading-relaxed">
                  {repo.description || 'Public repository created during coursework and software development.'}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--line)] flex items-center justify-between text-xs text-[var(--muted)]">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 text-[var(--fg)] font-medium">
                      <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                      <span>{repo.language}</span>
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-[var(--accent)]" />
                    <span>{repo.stargazers_count}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3 text-[var(--muted)]" />
                    <span>{repo.forks_count}</span>
                  </span>
                </div>

                <span className="text-[11px] text-[var(--muted)]">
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
