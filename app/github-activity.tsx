"use client";

import { Tabs } from "@base-ui/react/tabs";
import { CodingActivity, activityTab } from "./coding-activity";
import type { CodingStats } from "./wakatime";
import { useEffect, useState } from "react";
import { ActionLink } from "./components/action-link";
import { Card } from "./components/wensity/card";
import { IconExternalLink } from "./components/wensity/icons/external-link";
import { buildContributionCalendar } from "./github-contributions";
import { copy, type Locale } from "./locales";
import { githubHandle, githubProfile } from "./projects";

type Calendar = ReturnType<typeof buildContributionCalendar>;
type Activity = "loading" | "unavailable" | Calendar;

const contributionsUrl = `https://github-contributions-api.jogruber.de/v4/${githubHandle}?y=last`;
const levels = [0, 1, 2, 3, 4];

export function ActivitySection({ locale, stats }: { locale: Locale; stats: CodingStats | null }) {
  const labels = copy[locale];
  const [activity, setActivity] = useState<Activity>("loading");

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    let active = true;

    async function loadCalendar() {
      try {
        const response = await fetch(contributionsUrl, { signal: controller.signal });
        if (!response.ok) throw new Error("GitHub contribution request failed");

        const calendar = buildContributionCalendar(await response.json());
        if (active) setActivity(calendar);
      } catch {
        if (active) setActivity("unavailable");
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void loadCalendar();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const calendar = (
    <Card className="px-3 py-3.5 sm:px-4">
      {typeof activity === "string" ? (
        <p role="status" className="grid min-h-28 place-items-center text-center text-body text-[var(--muted-foreground)]">
          {activity === "loading" ? labels.activityLoading : labels.activityUnavailable}
        </p>
      ) : (
        <ContributionCalendar calendar={activity} locale={locale} />
      )}
    </Card>
  );

  return (
    <section className="profile-section" id="github-activity" aria-labelledby="github-activity-title" tabIndex={-1}>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3">
        <h2 id="github-activity-title" className="text-title">{stats ? labels.activity : labels.githubActivity}</h2>
        <ActionLink href={githubProfile} className="min-h-11 px-1.5">
          {githubHandle} <IconExternalLink />
        </ActionLink>
      </div>

      {stats ? (
        <Tabs.Root defaultValue="github">
          <Tabs.List aria-labelledby="github-activity-title" activateOnFocus className="mb-3 flex flex-wrap gap-1">
            <Tabs.Tab value="github" className={activityTab}>GitHub</Tabs.Tab>
            <Tabs.Tab value="waka" className={activityTab}>WakaTime</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="github">{calendar}</Tabs.Panel>
          <Tabs.Panel value="waka"><CodingActivity stats={stats} locale={locale} /></Tabs.Panel>
        </Tabs.Root>
      ) : calendar}
    </section>
  );
}

function ContributionCalendar({ calendar, locale }: { calendar: Calendar; locale: Locale }) {
  const labels = copy[locale];
  const summary = `${labels.activityPeriod}: ${calendar.total.toLocaleString(locale)}`;
  const dateFormatter = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const monthFormatter = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const weekStarts = calendar.weeks.map((week) => week.find((day) => day !== null)?.date);

  return (
    <>
      <div className="activity-scroll" tabIndex={0} role="region" aria-label={labels.activityPeriod}>
        <div className="activity-calendar" role="img" aria-label={summary}>
          {calendar.weeks.map((week, weekIndex) => {
            const firstDate = weekStarts[weekIndex];
            const month = firstDate?.slice(0, 7);
            const previousMonth = weekStarts[weekIndex - 1]?.slice(0, 7);
            const shortFirstMonth = weekIndex === 0 && weekStarts[3]?.slice(0, 7) !== month;
            const monthLabel = firstDate && !shortFirstMonth && month !== previousMonth
              ? monthFormatter.format(new Date(firstDate))
              : "";

            return (
              <div key={weekIndex} className="activity-week">
                <span
                  className="activity-month"
                  data-compact-hidden={month && Number(month.slice(5)) % 2 === 0}
                >
                  {monthLabel}
                </span>
                {week.map((day, dayIndex) => (
                  <span
                    key={dayIndex}
                    className="activity-day"
                    data-level={day?.level}
                    title={day ? `${dateFormatter.format(new Date(day.date))} · ${day.count.toLocaleString(locale)}` : undefined}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-caption tabular-nums text-[var(--muted-foreground)]">
        <span>{summary}</span>
        <span className="activity-legend" aria-hidden="true">
          {labels.activityLess}
          {levels.map((level) => <span key={level} className="activity-day" data-level={level} />)}
          {labels.activityMore}
        </span>
      </div>
    </>
  );
}
