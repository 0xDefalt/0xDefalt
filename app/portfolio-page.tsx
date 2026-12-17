import { ContactForm } from "./contact-form";
import { ProgressiveImageLoading } from "./components/wensity/progressive-image-loading";
import { ActionLink } from "./components/action-link";
import { skills } from "./components/skill-icons/data";
import { Skills } from "./skills";
import { Button } from "./components/wensity/button";
import { IconChevronDown } from "./components/wensity/icons/chevron-down";
import { IconCode } from "./components/wensity/icons/code";
import { IconExternalLink } from "./components/wensity/icons/external-link";
import { Separator } from "./components/wensity/separator";
import { ActivitySection } from "./github-activity";
import { getCodingStats, type CodingStats } from "./wakatime";
import { copy, languages, type Locale } from "./locales";
import { getProjectMetadata } from "./project-metadata";
import { ProjectRow } from "./project-row";
import { githubHandle, githubProfile, projects } from "./projects";
import { SiteSearch } from "./site-search";
import type { SearchEntry } from "./site-search-data";
import { ThemeToggle } from "./theme-toggle";

const email = "erickhax@icloud.com";
const linkedinProfile = "https://www.linkedin.com/in/ericknara";

export async function PortfolioPage({
  locale,
  page = "profile",
}: {
  locale: Locale;
  page?: "profile" | "projects" | "contact";
}) {
  const labels = copy[locale];
  const site = languages[locale];
  const alternateLocale = locale === "pt-BR" ? "en" : "pt-BR";
  const alternate = languages[alternateLocale];
  const projectCards = await Promise.all(
    projects.map(async (project) => ({
      project,
      ...await getProjectMetadata(project),
    })),
  );
  const stats = await getCodingStats();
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
        labels.email,
        email,
        "GitHub",
        "LinkedIn",
      ],
    },
    {
      title: stats ? labels.activity : labels.githubActivity,
      href: `${site.href}#github-activity`,
      keywords: [
        "GitHub", githubHandle, labels.activityPeriod,
        ...(stats ? ["WakaTime", labels.codingTime] : []),
        ...(stats?.ai ? ["AI Coding", "IA"] : []),
      ],
    },
    { title: labels.contact, href: site.contactHref, keywords: [labels.subject, labels.message] },
    { title: labels.projects, href: `${site.href}#projects` },
    { title: labels.allProjects, href: site.projectsHref },
    {
      title: labels.skills,
      href: `${site.href}#skills`,
      keywords: [...skills.map(({ name }) => name), ...Object.values(labels.skillCategories), "AI"],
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
  const home = page === "profile";
  const contact = page === "contact";
  const alternateHref = home ? alternate.href : contact ? alternate.contactHref : alternate.projectsHref;
  const visibleProjects = !home ? projectCards : projectCards.slice(0, 3);
  const Heading = home ? "h2" : "h1";

  return (
    <>
      <a className="skip-link" href="#content">
        {labels.skipToContent}
      </a>
      <header className="page-shell">
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-1">
          <ActionLink
            href={home ? "#top" : site.href}
            internal={!home}
            className="min-h-11 gap-2 px-1.5 font-semibold tabular-nums slashed-zero"
          >
            <span className="brand-mark">
              <IconCode />
            </span>
            <span className="text-[var(--foreground)]">{githubHandle}</span>
          </ActionLink>
          <nav
            className="ml-auto flex items-center gap-0.5 sm:gap-1"
            aria-label={labels.navigation}
          >
            <SiteSearch
              entries={searchEntries}
              locale={locale}
              basePath={process.env.PAGES_BASE_PATH || ""}
            />
            <ActionLink
              internal
              href={alternateHref}
              hrefLang={alternateLocale}
              lang={alternateLocale}
              aria-label={`${alternate.code} — ${alternate.name}`}
              className="min-h-11 min-w-11 px-2"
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
        {home && <Profile locale={locale} stats={stats} />}
        <section
          className="profile-section"
          id={contact ? "contact-form" : "projects"}
          aria-labelledby="page-section-title"
          tabIndex={-1}
        >
          {!home && (
            <ActionLink
              internal
              href={site.href}
              className="mb-2 min-h-11 px-2"
            >
              <IconChevronDown className="rotate-90" /> {labels.backToProfile}
            </ActionLink>
          )}
          <Heading
            id="page-section-title"
            className={home ? "text-title mb-3" : "text-display mb-4"}
          >
            {contact ? labels.contact : labels.projects}
          </Heading>
          {contact ? (
            <ContactForm locale={locale} email={email} />
          ) : (
            <>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-3">
                {visibleProjects.map(({ project, ...metadata }) => (
                  <ProjectRow
                    key={project.id}
                    project={project}
                    locale={locale}
                    {...metadata}
                  />
                ))}
              </div>
              {home && (
                <ActionLink
                  internal
                  href={site.projectsHref}
                  variant="outline"
                  className="mt-4 h-auto min-h-11 max-w-full px-3.5 py-2 text-center whitespace-normal"
                >
                  {labels.allProjects} <IconChevronDown className="-rotate-90" />
                </ActionLink>
              )}
            </>
          )}
        </section>
        {home && (
          <>
            <Separator aria-hidden="true" />
            <Skills locale={locale} />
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

function Profile({ locale, stats }: { locale: Locale; stats: CodingStats | null }) {
  const labels = copy[locale];

  return (
    <>
      <section aria-labelledby="profile-title">
        <div className="profile-cover" aria-hidden="true" />
        <div className="profile-identity">
          <div className="profile-avatar overflow-hidden" data-surface="panel">
            <ProgressiveImageLoading
              src={`https://github.com/${githubHandle}.png?size=192`}
              alt="Erick"
              width={192}
              height={192}
              loading="eager"
              placeholder="shimmer"
              color="var(--accent-wash)"
            />
          </div>
          <div>
            <h1 id="profile-title" className="text-display">
              Erick
            </h1>
            <p className="mt-1 text-body font-medium text-[var(--muted-foreground)]">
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
        <h2 id="about-title" className="text-title">
          {labels.about}
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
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
        <h2 id="connect-title" className="text-title">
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
          <ActionLink internal href={languages[locale].contactHref} variant="outline" className="min-h-11 px-3.5">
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
      <ActivitySection locale={locale} stats={stats} />
      <Separator aria-hidden="true" />
    </>
  );
}
