import { ActionLink } from "./components/action-link";
import { skills } from "./components/skill-icons/data";
import { Badge } from "./components/wensity/badge";
import { Button } from "./components/wensity/button";
import { IconChevronDown } from "./components/wensity/icons/chevron-down";
import { IconCode } from "./components/wensity/icons/code";
import { IconExternalLink } from "./components/wensity/icons/external-link";
import { Separator } from "./components/wensity/separator";
import { GitHubActivity } from "./github-activity";
import { copy, languages, type Locale } from "./locales";
import { getProjectLanguages } from "./project-languages";
import { ProjectRow } from "./project-row";
import { githubHandle, githubProfile, projects } from "./projects";
import { SiteSearch } from "./site-search";
import type { SearchEntry } from "./site-search-data";
import { ThemeToggle } from "./theme-toggle";

const email = "erickhax@icloud.com";
const linkedinProfile = "https://www.linkedin.com/in/ericknara";

export async function PortfolioPage({
  locale,
  catalog = false,
}: {
  locale: Locale;
  catalog?: boolean;
}) {
  const labels = copy[locale];
  const site = languages[locale];
  const alternateLocale = locale === "pt-BR" ? "en" : "pt-BR";
  const alternate = languages[alternateLocale];
  const projectCards = await Promise.all(
    projects.map(async (project) => ({
      project,
      languages: await getProjectLanguages(project),
    })),
  );
  const searchEntries: SearchEntry[] = [
    {
      title: labels.about,
      href: `${site.href}#about`,
      keywords: ["Erick", "Android", "Kotlin", "Java"],
    },
    {
      title: labels.connect,
      href: `${site.href}#connect`,
      keywords: [
        labels.resume,
        labels.contact,
        labels.email,
        email,
        "GitHub",
        "LinkedIn",
      ],
    },
    {
      title: labels.activity,
      href: `${site.href}#github-activity`,
      keywords: [githubHandle, labels.activityPeriod],
    },
    { title: labels.projects, href: `${site.href}#projects` },
    { title: labels.allProjects, href: site.projectsHref },
    {
      title: labels.skills,
      href: `${site.href}#skills`,
      keywords: skills.map(({ name }) => name),
    },
    ...projectCards.map(({ project, languages }) => ({
      title: project.title,
      href: `${site.projectsHref}#${project.id}`,
      description: project.description[locale],
      keywords: [
        labels.categories[project.category],
        ...languages,
        ...(project.tags ?? []).map((tag) => labels.tags[tag]),
      ],
    })),
  ];
  const visibleProjects = catalog ? projectCards : projectCards.slice(0, 3);
  const ProjectsHeading = catalog ? "h1" : "h2";

  return (
    <>
      <a className="skip-link" href="#content">
        {labels.skipToContent}
      </a>
      <header className="page-shell">
        <div className="flex min-h-14 items-center justify-between gap-1">
          <ActionLink
            href={catalog ? site.href : "#top"}
            internal={catalog}
            className="min-h-11 gap-2 px-1.5 font-bold"
          >
            <span className="brand-mark">
              <IconCode />
            </span>
            <span className="text-[var(--foreground)]">{githubHandle}</span>
          </ActionLink>
          <nav
            className="flex items-center gap-0.5 sm:gap-1"
            aria-label={labels.navigation}
          >
            <SiteSearch
              entries={searchEntries}
              locale={locale}
              basePath={process.env.PAGES_BASE_PATH || ""}
            />
            <ActionLink
              internal
              href={catalog ? alternate.projectsHref : alternate.href}
              hrefLang={alternateLocale}
              lang={alternateLocale}
              aria-label={`${alternate.code} — ${alternate.name}`}
              className="min-h-11 min-w-11 px-2 text-xs"
            >
              {alternate.code}
            </ActionLink>
            <ThemeToggle
              enableLight={labels.enableLight}
              enableDark={labels.enableDark}
            />
          </nav>
        </div>
      </header>

      <main className="page-shell profile-frame" id="content" tabIndex={-1}>
        {!catalog && <Profile locale={locale} />}
        <section
          className="profile-section"
          id="projects"
          aria-labelledby="projects-title"
          tabIndex={-1}
        >
          {catalog && (
            <ActionLink
              internal
              href={site.href}
              className="mb-2 min-h-11 px-2"
            >
              <IconChevronDown className="rotate-90" /> {labels.backToProfile}
            </ActionLink>
          )}
          <ProjectsHeading
            id="projects-title"
            className={catalog ? "profile-title mb-4" : "section-title mb-3"}
          >
            {labels.projects}
          </ProjectsHeading>
          <div className="grid gap-3 sm:grid-cols-2">
            {visibleProjects.map(({ project, languages }) => (
              <ProjectRow
                key={project.id}
                project={project}
                locale={locale}
                languages={languages}
              />
            ))}
          </div>
          {!catalog && (
            <ActionLink
              internal
              href={site.projectsHref}
              variant="outline"
              className="mt-4 min-h-11 px-3.5"
            >
              {labels.allProjects} <IconChevronDown className="-rotate-90" />
            </ActionLink>
          )}
        </section>
        {!catalog && (
          <>
            <Separator aria-hidden="true" />
            <section
              className="profile-section"
              id="skills"
              aria-labelledby="skills-title"
              tabIndex={-1}
            >
              <h2 id="skills-title" className="section-title">
                {labels.skills}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2" role="list">
                {skills.map(({ name, paths }) => (
                  <li key={name}>
                    <Badge
                      className="skill-badge"
                      data-skill={name}
                      variant="outline"
                      radius="pill"
                      leftIcon={
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          {paths.map((path) => (
                            <path key={path} d={path} />
                          ))}
                        </svg>
                      }
                    >
                      {name}
                    </Badge>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </main>

      <footer
        className="page-shell"
        id="contact"
        tabIndex={-1}
        aria-label={labels.contact}
      >
        <div className="flex min-h-15 flex-wrap items-center justify-between gap-x-2 py-1">
          <ActionLink href={`mailto:${email}`} className="min-h-11 px-2">
            {email}
          </ActionLink>
          <ActionLink href="#top" className="min-h-11 px-2">
            {labels.backToTop} <IconChevronDown className="rotate-180" />
          </ActionLink>
        </div>
      </footer>
    </>
  );
}

function Profile({ locale }: { locale: Locale }) {
  const labels = copy[locale];

  return (
    <>
      <section aria-labelledby="profile-title">
        <div className="profile-cover" aria-hidden="true" />
        <div className="profile-identity">
          <div
            className="profile-avatar"
            data-surface="panel"
            aria-hidden="true"
          >
            E
          </div>
          <div>
            <h1 id="profile-title" className="profile-title">
              Erick
            </h1>
            <p className="mt-1 text-base font-medium text-[var(--muted-foreground)] sm:text-lg">
              Software Engineer
            </p>
          </div>
        </div>
      </section>

      <Separator aria-hidden="true" />
      <section
        className="profile-section"
        id="about"
        aria-labelledby="about-title"
        tabIndex={-1}
      >
        <h2 id="about-title" className="section-title">
          {labels.about}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-[var(--muted-foreground)]">
          {labels.bio}
        </p>
      </section>

      <Separator aria-hidden="true" />
      <section
        className="profile-section"
        id="connect"
        aria-labelledby="connect-title"
        tabIndex={-1}
      >
        <h2 id="connect-title" className="section-title">
          {labels.connect}
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button
            disabled
            variant="outline"
            className="min-h-11 px-3.5"
            aria-label={labels.resumeUnavailable}
          >
            {labels.resume}
          </Button>
          <ActionLink
            href="#contact"
            variant="outline"
            className="min-h-11 px-3.5"
          >
            {labels.contact}
          </ActionLink>
          <ActionLink
            href={githubProfile}
            variant="outline"
            className="min-h-11 px-3.5"
          >
            GitHub <IconExternalLink />
          </ActionLink>
          <ActionLink
            href={linkedinProfile}
            variant="outline"
            className="min-h-11 px-3.5"
          >
            LinkedIn <IconExternalLink />
          </ActionLink>
          <ActionLink
            href={`mailto:${email}`}
            variant="default"
            className="min-h-11 px-3.5"
          >
            {labels.email}
          </ActionLink>
        </div>
      </section>

      <Separator aria-hidden="true" />
      <GitHubActivity locale={locale} />
      <Separator aria-hidden="true" />
    </>
  );
}
