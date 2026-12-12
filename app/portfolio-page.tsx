import { ActionLink } from "./components/action-link";
import { CoolButton } from "./components/wensity/cool-button";
import { IconChevronDown } from "./components/wensity/icons/chevron-down";
import { IconCode } from "./components/wensity/icons/code";
import { IconExternalLink } from "./components/wensity/icons/external-link";
import { Separator } from "./components/wensity/separator";
import { copy, languages, type Locale } from "./locales";
import { ProjectRow } from "./project-row";
import { githubProfile, projects } from "./projects";
import { ThemeToggle } from "./theme-toggle";
import { WorkspacePath } from "./workspace-path";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const alternateLocale = locale === "pt-BR" ? "en" : "pt-BR";
  const alternate = languages[alternateLocale];

  return (
    <>
      <a className="skip-link" href="#content">{labels.skipToContent}</a>
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="page-shell flex min-h-17 items-center justify-between gap-2">
          <ActionLink href="#top" className="min-h-11 gap-2 px-1.5 font-mono text-[var(--foreground)]">
            <span className="grid size-8 place-items-center rounded-md bg-[var(--accent-wash)] text-[var(--accent-text)]">
              <IconCode />
            </span>
            Defalt
          </ActionLink>
          <nav className="flex items-center gap-0.5 sm:gap-2" aria-label={labels.navigation}>
            <ActionLink href="#projects" className="hidden min-h-11 sm:inline-flex">
              {labels.projects}
            </ActionLink>
            <ActionLink href={githubProfile} aria-label="GitHub" className="min-h-11 min-w-11 px-2 sm:px-3">
              GitHub <IconExternalLink className="hidden sm:block" />
            </ActionLink>
            <ActionLink
              internal
              href={alternate.href}
              hrefLang={alternateLocale}
              lang={alternateLocale}
              aria-label={`${alternate.name} (${alternate.code})`}
              className="min-h-11 min-w-11 px-2 font-mono text-xs"
            >
              {alternate.code}
            </ActionLink>
            <ThemeToggle enableLight={labels.enableLight} enableDark={labels.enableDark} />
          </nav>
        </div>
      </header>

      <main className="page-shell" id="content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <WorkspacePath showLinux={labels.showLinuxPath} showWindows={labels.showWindowsPath} />
          <h1 id="hero-title" className="hero-title">Defalt</h1>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-[var(--muted-foreground)] sm:text-xl">
            {labels.bio}
          </p>
          <CoolButton href="#projects" className="mt-7">
            {labels.explore} <IconChevronDown />
          </CoolButton>
        </section>

        <Separator aria-hidden="true" />

        <section className="pt-8 pb-16 sm:pt-10 sm:pb-20" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title" className="mb-6 flex items-baseline gap-3 text-3xl font-semibold tracking-tight">
            <span aria-hidden="true" className="font-mono text-xl text-[var(--accent-text)]">#</span>
            {labels.projects}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectRow key={project.id} project={project} locale={locale} />
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[var(--surface)]">
        <Separator aria-hidden="true" />
        <div className="page-shell flex min-h-19 flex-wrap items-center justify-between gap-x-5 py-2">
          <code className="text-xs text-[var(--muted-foreground)] sm:text-sm">{'println("Hello, world!")'}</code>
          <ActionLink href="#top" className="min-h-11 px-2">
            {labels.backToTop} <IconChevronDown className="rotate-180" />
          </ActionLink>
        </div>
      </footer>
    </>
  );
}
