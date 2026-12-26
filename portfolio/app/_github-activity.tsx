"use client";

import { useCallback } from "react";
import type { CodingStats, Locale } from "@/domain/portfolio";
import { readContributionCalendar } from "@/infrastructure/github/contributions";
import { ActivitySection } from "@/presentation/github-activity";

export function GithubActivity({ username, locale, stats }: {
  username: string;
  locale: Locale;
  stats: CodingStats | null;
}) {
  const loadCalendar = useCallback(
    (signal: AbortSignal) => readContributionCalendar(username, signal),
    [username],
  );

  return <ActivitySection locale={locale} stats={stats} loadCalendar={loadCalendar} />;
}
