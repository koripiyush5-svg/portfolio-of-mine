import { useEffect, useState } from 'react';
import {
  GITHUB_FALLBACK_REPOS,
  GITHUB_FALLBACK_USER,
  type GitHubRepo,
  type GitHubUser,
  IDENTITY,
} from '../data/portfolio';

export interface GitHubState {
  user: GitHubUser;
  repos: GitHubRepo[];
  status: 'loading' | 'live' | 'snapshot';
}

export function useGitHubData(): GitHubState {
  const [state, setState] = useState<GitHubState>({
    user: GITHUB_FALLBACK_USER,
    repos: GITHUB_FALLBACK_REPOS,
    status: 'loading',
  });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProfile() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${IDENTITY.githubUsername}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${IDENTITY.githubUsername}/repos?per_page=100&sort=updated`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate-limited or unreachable');
        }

        const userData = (await userRes.json()) as GitHubUser;
        const reposData = (await reposRes.json()) as GitHubRepo[];

        if (Array.isArray(reposData) && reposData.length > 0) {
          setState({
            user: userData,
            repos: reposData,
            status: 'live',
          });
        } else {
          setState({
            user: GITHUB_FALLBACK_USER,
            repos: GITHUB_FALLBACK_REPOS,
            status: 'snapshot',
          });
        }
      } catch {
        if (!controller.signal.aborted) {
          setState({
            user: GITHUB_FALLBACK_USER,
            repos: GITHUB_FALLBACK_REPOS,
            status: 'snapshot',
          });
        }
      }
    }

    fetchProfile();
    return () => controller.abort();
  }, []);

  return state;
}
