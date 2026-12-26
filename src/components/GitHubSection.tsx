import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, GitFork, Github, Star } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { useGitHubData } from '../hooks/useGitHubData';
import './GitHubSection.css';

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#FFD91A',
  HTML: '#F04400',
  Python: '#D0F030',
  JavaScript: '#F2EFE9',
  Go: '#D0F030',
  CSS: '#FFD91A',
};

export const GitHubSection: React.FC = () => {
  const { user, repos, status } = useGitHubData();
  const [filter, setFilter] = useState<'all' | 'original' | 'fork'>('all');

  const filteredRepos = useMemo(() => {
    if (filter === 'original') return repos.filter((r) => !r.fork);
    if (filter === 'fork') return repos.filter((r) => r.fork);
    return repos;
  }, [filter, repos]);

  const langBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    repos.forEach((repo) => {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    });
    const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0) || 1;
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / total) * 100),
        color: LANG_COLORS[name] ?? '#F2EFE9',
      }))
      .sort((a, b) => b.count - a.count);
  }, [repos]);

  const originalCount = repos.filter((r) => !r.fork).length;
  const liveCount = repos.filter((r) => !r.fork && Boolean(r.homepage)).length;

  return (
    <section
      id="github"
      className="github-lab"
      aria-label="Live GitHub repository archive"
    >
      <div className="container">
        <div className="github-head">
          <div>
            <div className="section-kicker mono-label">
              <span
                className="section-kicker__dot"
                style={{ backgroundColor: 'var(--accent-lime)' }}
                aria-hidden="true"
              />
              <span>LIVE GITHUB INTEGRATION · @{user.login}</span>
            </div>
            <h2 className="github-title">
              OPEN <em className="serif-accent">repositories</em>
            </h2>
          </div>

          <div className="github-status-box">
            <span className="mono-label github-live-badge">
              <span
                className={`github-dot ${status === 'live' ? 'is-live' : ''}`}
                aria-hidden="true"
              />
              {status === 'live'
                ? 'SYNCED LIVE WITH GITHUB API'
                : status === 'loading'
                ? 'SYNCING GITHUB...'
                : 'VERIFIED GITHUB SNAPSHOT'}
            </span>
            <a
              href={IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal"
            >
              <Github size={14} />
              <span>@{IDENTITY.githubUsername}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Summary Strip (Real API Numbers Only) */}
        <div className="github-stats">
          <div className="github-stat">
            <span className="github-stat__num">{user.public_repos}</span>
            <span className="mono-label github-stat__label">PUBLIC REPOS</span>
          </div>
          <div className="github-stat">
            <span className="github-stat__num">{originalCount}</span>
            <span className="mono-label github-stat__label">ORIGINAL BUILDS</span>
          </div>
          <div className="github-stat">
            <span className="github-stat__num">{liveCount}</span>
            <span className="mono-label github-stat__label">DEPLOYED DEMOS</span>
          </div>
          <div className="github-stat github-stat--lang">
            <span className="mono-label github-stat__label">
              DETECTED REPO LANGUAGES
            </span>
            <div className="github-lang-bar" aria-hidden="true">
              {langBreakdown.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.pct}%`,
                    backgroundColor: lang.color,
                  }}
                />
              ))}
            </div>
            <div className="github-lang-legend mono-label">
              {langBreakdown.map((lang) => (
                <span key={lang.name}>
                  <i style={{ backgroundColor: lang.color }} />
                  {lang.name} ({lang.count})
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="github-toolbar">
          <div className="github-filters" role="tablist" aria-label="Filter repositories">
            {[
              { id: 'all', label: `ALL (${repos.length})` },
              { id: 'original', label: `ORIGINAL (${originalCount})` },
              { id: 'fork', label: `FORKS (${repos.length - originalCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`github-filter mono-label ${
                  filter === tab.id ? 'is-active' : ''
                }`}
                onClick={() => setFilter(tab.id as 'all' | 'original' | 'fork')}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Brutalist Editorial Repository Ledger */}
        <ul className="repo-ledger">
          {filteredRepos.map((repo, idx) => (
            <li key={repo.id} className="repo-row">
              <div className="repo-row__idx mono-label">
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div className="repo-row__main">
                <div className="repo-row__title-line">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-row__name"
                  >
                    {repo.name}
                  </a>
                  {repo.fork && (
                    <span className="repo-badge mono-label">FORK</span>
                  )}
                  {repo.name === 'comfort-boat' && (
                    <span className="repo-badge repo-badge--accent mono-label">
                      AWS WINTER HACKS
                    </span>
                  )}
                </div>
                <p className="repo-row__desc">
                  {repo.description ||
                    'Repository on GitHub — inspect source code and commit history.'}
                </p>
              </div>

              <div className="repo-row__meta mono-label">
                {repo.language ? (
                  <span className="repo-lang">
                    <i
                      style={{
                        backgroundColor:
                          LANG_COLORS[repo.language] ?? '#F2EFE9',
                      }}
                    />
                    {repo.language}
                  </span>
                ) : (
                  <span className="repo-lang is-muted">—</span>
                )}
                <span className="repo-metric">
                  <Star size={12} /> {repo.stargazers_count}
                </span>
                <span className="repo-metric">
                  <GitFork size={12} /> {repo.forks_count}
                </span>
              </div>

              <div className="repo-row__links">
                {repo.homepage && !repo.fork && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-link mono-label is-live"
                    aria-label={`Live demo for ${repo.name}`}
                  >
                    LIVE <ExternalLink size={12} />
                  </a>
                )}
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-link mono-label"
                  aria-label={`GitHub repository for ${repo.name}`}
                >
                  CODE <ArrowUpRight size={13} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
