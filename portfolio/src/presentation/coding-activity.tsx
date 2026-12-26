"use client";

import { useState } from "react";
import { buttonVariants } from "./components/wensity/button";
import { Card } from "./components/wensity/card";
import { copy } from "./locales";
import type { CodingStats, Locale } from "@/domain/portfolio";

const muted = "text-caption text-[var(--muted-foreground)]";
export const activityTab = buttonVariants({
  variant: "ghost",
  size: "sm",
  className: "min-h-10 px-3 data-active:bg-[var(--accent-wash)] data-active:text-[var(--accent-text)]",
});

function duration(seconds: number) {
  const minutes = Math.round(seconds / 60);
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}min`;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className={muted}>{label}</dt>
      <dd className="mt-1 text-heading tabular-nums">{value}</dd>
    </div>
  );
}

export function CodingActivity({ stats, locale }: { stats: CodingStats; locale: Locale }) {
  const labels = copy[locale];
  const groups = (["languages", "editors", "ai"] as const).filter((key) =>
    key === "ai" ? stats.ai : stats[key].length > 0
  );
  const [group, setGroup] = useState(groups[0]);

  return (
    <Card className="p-4">
      <p className={muted}>{labels.week}</p>
      <dl className="mt-3 flex flex-wrap gap-x-12 gap-y-3">
        <Metric label={labels.codingTime} value={duration(stats.seconds)} />
        <Metric label={labels.dailyAverage} value={duration(stats.seconds / 7)} />
      </dl>
      {groups.length > 0 && (
        <>
          <div role="group" aria-label="WakaTime" className="mt-4 flex flex-wrap gap-1 border-t border-[var(--border)] pt-3">
            {groups.map((key) => (
              <button
                key={key}
                type="button"
                className={activityTab}
                data-active={group === key ? "" : undefined}
                aria-pressed={group === key}
                onClick={() => setGroup(key)}
              >
                {key === "ai" ? "AI Coding" : labels[key]}
              </button>
            ))}
          </div>
          {group === "ai" ? (
            stats.ai && <AIActivity ai={stats.ai} locale={locale} />
          ) : (
            <Breakdown items={stats[group]} total={stats.seconds} />
          )}
        </>
      )}
    </Card>
  );
}

function Breakdown({ items, total }: { items: CodingStats["languages"]; total: number }) {
  return (
    <ul className="mt-3 grid gap-3" role="list">
      {items.map(({ name, seconds }) => (
        <li key={name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 text-label">
          <span>{name}</span>
          <span className="tabular-nums">{duration(seconds)}</span>
          <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-[var(--border)]" aria-hidden="true">
            <div className="coding-bar h-full rounded-full" data-language={name}
              style={{ width: `${Math.min(100, seconds / (total || 1) * 100)}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function AIActivity({ ai, locale }: { ai: NonNullable<CodingStats["ai"]>; locale: Locale }) {
  const labels = copy[locale];
  const format = new Intl.NumberFormat(locale);
  const { generated, manual, sessions, prompts, tokens, cost, review } = ai;
  const share = generated !== null && manual !== null && generated + manual > 0
    ? generated / (generated + manual) : null;

  return (
    <>
      <dl className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-3">
        {sessions !== null && <Metric label={labels.aiSessions} value={format.format(sessions)} />}
        {prompts !== null && <Metric label={labels.prompts} value={format.format(prompts)} />}
        {tokens !== null && <Metric label="Tokens" value={format.format(tokens)} />}
        {cost !== null && (
          <Metric label={labels.cost} value={cost.toLocaleString(locale, { style: "currency", currency: "USD" })} />
        )}
        {review !== null && <Metric label={labels.humanReview} value={review.toLocaleString(locale) + "%"} />}
      </dl>
      {generated !== null && (
        <div className="mt-4 grid gap-2 text-label tabular-nums">
          <div className="flex flex-wrap justify-between gap-2">
            <span>{labels.aiChanges}</span>
            <span>{format.format(generated)}{share !== null && ` · ${(share * 100).toLocaleString(locale, { maximumFractionDigits: 1 })}%`}</span>
          </div>
          {share !== null && (
            <div className="h-2 overflow-hidden rounded-full bg-[var(--border)]" aria-hidden="true">
              <div className="h-full bg-[var(--accent)]" style={{ width: `${share * 100}%` }} />
            </div>
          )}
          {manual !== null && (
            <div className="flex flex-wrap justify-between gap-2">
              <span>{labels.humanChanges}</span><span>{format.format(manual)}</span>
            </div>
          )}
        </div>
      )}
    </>
  );
}
