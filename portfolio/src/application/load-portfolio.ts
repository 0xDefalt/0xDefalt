import type { CodingStats, Project, ProjectMetadata } from "@/domain/portfolio";

type PortfolioSources = {
  projects: readonly Project[];
  readProjectMetadata: (project: Project) => Promise<ProjectMetadata>;
  readCodingStats: () => Promise<CodingStats | null>;
};

export async function loadPortfolio({
  projects,
  readProjectMetadata,
  readCodingStats,
}: PortfolioSources) {
  const [projectCards, stats] = await Promise.all([
    Promise.all(projects.map(async (project) => ({
      project,
      ...await readProjectMetadata(project),
    }))),
    readCodingStats(),
  ]);

  return { projectCards, stats };
}

export type PortfolioData = Awaited<ReturnType<typeof loadPortfolio>>;
