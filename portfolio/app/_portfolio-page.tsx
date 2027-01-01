import "server-only";

import { existsSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { loadPortfolio } from "@/application/load-portfolio";
import type { Locale } from "@/domain/portfolio";
import { profile, projects } from "@/infrastructure/content/portfolio";
import { readProjectMetadata } from "@/infrastructure/github/project-metadata";
import { readCodingStats } from "@/infrastructure/wakatime/coding-stats";
import { PortfolioView, type PortfolioPageKind } from "@/presentation/portfolio-page";
import { GithubActivity } from "./_github-activity";

const getPortfolio = cache(() => loadPortfolio({
  projects,
  readProjectMetadata,
  readCodingStats,
}));

export async function PortfolioPage({ locale, page = "profile" }: {
  locale: Locale;
  page?: PortfolioPageKind;
}) {
  const data = await getPortfolio();
  const basePath = process.env.PAGES_BASE_PATH || "";
  const musicFile = "lofi.mp3";
  const musicSrc = existsSync(join(process.cwd(), "public", musicFile))
    ? `${basePath}/${musicFile}#t=15`
    : undefined;

  return (
    <PortfolioView
      locale={locale}
      page={page}
      data={data}
      profile={profile}
      basePath={basePath}
      musicSrc={musicSrc}
      activity={page === "profile" && (
        <GithubActivity locale={locale} stats={data.stats} username={profile.githubHandle} />
      )}
    />
  );
}
