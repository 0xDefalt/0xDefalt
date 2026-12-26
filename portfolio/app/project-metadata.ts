import { cache } from "react";
import type { Project } from "./projects";

export type ProjectMetadata = {
  languages: string[];
  version?: string;
  mainPush?: string;
};

type Activity = { ref: string; timestamp: string; activity_type: string };

async function github<T>(url: string): Promise<T | null | undefined> {
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(6000),
      cache: "force-cache",
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn(`GitHub request failed for ${url}`, error instanceof Error ? error.message : error);
    return undefined;
  }
}

export const getProjectMetadata = cache(async (project: Project): Promise<ProjectMetadata> => {
  const link = project.links.find(({ kind }) => kind === "github");
  const repo = link?.href.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/?$/)?.[1];
  if (!repo) return { languages: [] };

  const base = `https://api.github.com/repos/${repo}`;
  // Repository pushed_at includes unrelated branches and tags.
  const activity = `${base}/activity?ref=refs/heads/main&per_page=1&activity_type=`;
  const [bytes, release, pushes, forced] = await Promise.all([
    github<Record<string, number>>(`${base}/languages`),
    github<{ tag_name: string }>(`${base}/releases/latest`),
    github<Activity[]>(activity + "push"),
    github<Activity[]>(activity + "force_push"),
  ]);

  const languages = Object.entries(bytes ?? {})
    .filter(([, count]) => Number.isFinite(count) && count > 0)
    .sort(([, first], [, second]) => second - first)
    .map(([language]) => language);

  const mainPush = pushes && forced
    ? [...pushes, ...forced]
        .filter(({ ref, activity_type }) => ref === "refs/heads/main" && ["push", "force_push"].includes(activity_type))
        .map(({ timestamp }) => timestamp)
        .filter((timestamp) => Number.isFinite(Date.parse(timestamp)))
        .sort().at(-1)
    : undefined;
  return { languages, version: release?.tag_name, mainPush };
});
