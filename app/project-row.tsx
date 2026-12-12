import { ActionLink } from "./components/action-link";
import { Badge } from "./components/wensity/badge";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/wensity/card";
import { IconExternalLink } from "./components/wensity/icons/external-link";
import { copy, type Locale } from "./locales";
import type { Project } from "./projects";

export function ProjectRow({ project, locale }: { project: Project; locale: Locale }) {
  const { category, credit, description, featured, id, links, programmingLanguages, tags, title } = project;
  const labels = copy[locale];

  return (
    <article className={featured ? "md:col-span-2" : ""} id={id} aria-labelledby={id + "-title"}>
      <Card className={featured ? "featured-card flex h-full flex-col" : "flex h-full flex-col"}>
        <CardHeader className="space-y-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 font-mono text-xs text-[var(--muted-foreground)]">
            {featured && (
              <Badge variant="brand" radius="pill" className="featured-label">{labels.mainProject}</Badge>
            )}
            {tags?.map((tag) => (
              <Badge variant="neutral" radius="pill" key={tag}>{labels.tags[tag]}</Badge>
            ))}
            <span>{labels.categories[category]}</span>
            {programmingLanguages?.map((language) => (
              <span className="project-language" data-language={language} key={language}>{language}</span>
            ))}
          </div>
          <CardTitle id={id + "-title"} className={featured ? "mt-4 text-3xl leading-tight" : "mt-4 text-xl leading-tight"}>
            {title}
          </CardTitle>
          <CardDescription className="mt-2 max-w-[62ch] text-sm leading-relaxed sm:text-base">
            {description[locale]}
          </CardDescription>
          {credit && (
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
              {labels.forkOf}{" "}
              <a className="break-all text-[var(--accent-text)] underline underline-offset-3" href={credit.href}>
                {credit.name}
              </a>
            </p>
          )}
        </CardHeader>
        <CardFooter className="mt-auto px-5 pt-0 pb-4 sm:px-6">
          <ul className="flex flex-wrap gap-2" role="list">
            {links.map(({ kind, href }, index) => {
              const label = labels.links[kind];

              return (
                <li key={kind}>
                  <ActionLink
                    href={href}
                    aria-label={label + " — " + title}
                    variant={featured && index === 0 ? "default" : "outline"}
                    size="sm"
                    className="min-h-11 px-2.5 sm:px-3"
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
