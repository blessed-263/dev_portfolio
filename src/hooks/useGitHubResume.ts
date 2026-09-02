import { useEffect, useState } from "react";
import { GITHUB_USERNAME, PROFILE } from "../data/devResume";

type GitHubUser = {
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
};

export function useGitHubResume() {
  const [profile, setProfile] = useState<GitHubUser | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (userRes.ok && !cancelled) {
          setProfile((await userRes.json()) as GitHubUser);
        }
      } catch {
        // Fall back to static profile data.
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    profile,
    displayProfile: {
      ...PROFILE,
      avatar: profile?.avatar_url ?? `https://github.com/${GITHUB_USERNAME}.png`,
      publicRepos: profile?.public_repos ?? 7,
      followers: profile?.followers ?? 0,
      following: profile?.following ?? 0,
      githubUrl: profile?.html_url ?? `https://github.com/${GITHUB_USERNAME}`,
    },
  };
}
