import { Link } from "@carbon/react";
import { ArrowUpRight } from "@carbon/icons-react";
import { copy, type Locale } from "./locales";
import type { Project } from "./projects";

export function ProjectRow({ project, locale }: { project: Project; locale: Locale }) {
  const { category, credit, description, featured, id, links, programmingLanguages, tags, title } = project;
  const labels = copy[locale];
  const summary = "text" in description ? description : { text: description[locale], language: locale };
  const className = featured ? "project-row project-row--featured" : "project-row";

  return (
    <article className={className} id={id} aria-labelledby={`${id}-title`}>
      <div className="project-row__details">
        <p className="project-row__metadata">
          {featured && <span className="project-row__tag">{labels.mainProject}</span>}
          {tags?.map((tag) => (
            <span className="project-row__tag" key={tag}>{labels.tags[tag]}</span>
          ))}
          <span>{labels.categories[category]}</span>
          {programmingLanguages?.map((language) => (
            <span className="project-language" data-language={language} key={language}>
              {language}
            </span>
          ))}
        </p>
        <h3 id={`${id}-title`}>{title}</h3>
        <p className="project-row__description" lang={summary.language}>{summary.text}</p>
        {credit && (
          <p className="project-row__credit">
            {labels.forkOf} <Link href={credit.href} inline>{credit.name}</Link>
          </p>
        )}
      </div>
      <ul className="project-row__links">
        {links.map(({ kind, href }) => {
          const label = labels.links[kind];
          return (
            <li key={kind}>
              <Link href={href} aria-label={`${label} — ${title}`}>
                {label} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
