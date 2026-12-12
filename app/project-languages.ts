import { cache } from "react";
import type { Project } from "./projects";

function languageEndpoint(project: Project) {
  const link = project.links.find(({ kind }) => kind === "github");
  if (!link) return null;

  const url = new URL(link.href);
  const parts = url.pathname.split("/").filter(Boolean);
  if (url.hostname !== "github.com" || parts.length !== 2) return null;

  return `https://api.github.com/repos/${parts.join("/")}/languages`;
}

export const getProjectLanguages = cache(async (project: Project): Promise<string[]> => {
  const endpoint = languageEndpoint(project);
  if (!endpoint) return [];

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(4000),
    });
    if (response.status === 404) return [];
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data: Record<string, number> = await response.json();
    return Object.entries(data)
      .filter(([, bytes]) => Number.isFinite(bytes) && bytes > 0)
      .sort(([, first], [, second]) => second - first)
      .map(([language]) => language);
  } catch (error) {
    console.warn(`Could not load GitHub languages for ${project.id}:`, error instanceof Error ? error.message : error);
    return [];
  }
});
