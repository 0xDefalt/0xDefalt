import { ActionLink } from "./components/action-link";
import { Badge } from "./components/wensity/badge";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/wensity/card";
import { IconExternalLink } from "./components/wensity/icons/external-link";
import { copy, type Locale } from "./locales";
import type { Project } from "./projects";
import type { ProjectMetadata } from "./project-metadata";

export function ProjectRow({
  project, locale, languages, version, mainPush,
}: { project: Project; locale: Locale } & ProjectMetadata) {
  const { category, credit, description, featured, id, links, tags, title } = project;
  const labels = copy[locale];

  return (
    <article className={featured ? "col-span-full" : ""} id={id} aria-labelledby={id + "-title"} tabIndex={-1}>
      <Card className={featured ? "featured-card" : "flex h-full flex-col"}>
        <CardHeader className="space-y-0 p-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-caption text-[var(--muted-foreground)]">
            {featured && (
              <Badge variant="brand" radius="pill" className="featured-label">{labels.mainProject}</Badge>
            )}
            {tags?.map((tag) => (
              <Badge variant="neutral" radius="pill" key={tag}>{labels.tags[tag]}</Badge>
            ))}
            <div className="inline-flex max-w-full flex-wrap items-center gap-2">
              <span>{labels.categories[category]}</span>
              {version && (
                <Badge variant="outline" radius="pill" className="tabular-nums">
                  <span className="sr-only">{labels.version} </span>
                  {version.replace(/^v(?=\d)/i, "")}
                </Badge>
              )}
            </div>
          </div>
          <CardTitle id={id + "-title"} className={featured ? "mt-2.5 text-title" : "mt-2.5"}>
            {title}
          </CardTitle>
          <CardDescription className="mt-2 max-w-[52ch]">
            {description[locale]}
          </CardDescription>
          {mainPush && (
            <p className="mt-3 text-caption tabular-nums text-[var(--muted-foreground)]">
              {labels.lastUpdated} ·{" "}
              <time dateTime={mainPush}>
                {new Intl.DateTimeFormat(locale, {
                  dateStyle: "medium",
                  timeZone: "America/Sao_Paulo",
                }).format(new Date(mainPush))}
              </time>
            </p>
          )}
          {languages.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {languages.map((language) => (
                <Badge variant="outline" radius="pill" size="sm" data-language={language} key={language}>
                  {language}
                </Badge>
              ))}
            </div>
          )}
          {credit && (
            <p className="mt-2 text-caption text-[var(--muted-foreground)]">
              {labels.forkOf}{" "}
              <a className="text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-3" href={credit.href}>
                {credit.name}
              </a>
            </p>
          )}
        </CardHeader>
        <CardFooter className="mt-auto px-4 pt-0 pb-4">
          <ul className="flex flex-wrap gap-1.5" role="list">
            {links.map(({ kind, href }, index) => {
              const label = labels.links[kind];

              return (
                <li key={kind}>
                  <ActionLink
                    href={href}
                    aria-label={label + " — " + title}
                    variant={featured && index === 0 ? "default" : "outline"}
                    size="sm"
                    className="min-h-11 px-2.5"
                  >
                    {label} <IconExternalLink />
                  </ActionLink>
                </li>
              );
            })}
          </ul>
        </CardFooter>
      </Card>
    </article>
  );
}
