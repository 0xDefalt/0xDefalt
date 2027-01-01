import type { ReactNode } from "react";
import type { PortfolioData } from "@/application/load-portfolio";
import type { Locale, PortfolioProfile } from "@/domain/portfolio";
import { ActionLink } from "./components/action-link";
import { IconChevronDown } from "./components/wensity/icons/chevron-down";
import { IconCode } from "./components/wensity/icons/code";
import { Separator } from "./components/wensity/separator";
import { ContactForm } from "./contact-form";
import { copy, languages } from "./locales";
import { MusicToggle } from "./music-toggle";
import { buildPortfolioSearch } from "./portfolio-search";
import { Profile } from "./profile";
import { ProjectRow } from "./project-row";
import { SiteSearch } from "./site-search";
import { Skills } from "./skills";
import { ThemeToggle } from "./theme-toggle";

export type PortfolioPageKind = "profile" | "projects" | "contact";

export function PortfolioView({ locale, page, data, profile, basePath, musicSrc, activity }: {
  locale: Locale;
  page: PortfolioPageKind;
  data: PortfolioData;
  profile: PortfolioProfile;
  basePath: string;
  musicSrc?: string;
  activity: ReactNode;
}) {
  const { email, githubHandle } = profile;
  const labels = copy[locale];
  const site = languages[locale];
  const alternateLocale = locale === "pt-BR" ? "en" : "pt-BR";
  const alternate = languages[alternateLocale];
  const searchEntries = buildPortfolioSearch(locale, profile, data);
  const home = page === "profile";
  const contact = page === "contact";
  const alternateHref = home ? alternate.href : contact ? alternate.contactHref : alternate.projectsHref;
  const visibleProjects = home ? data.projectCards.slice(0, 3) : data.projectCards;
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
              basePath={basePath}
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
            {musicSrc && (
              <MusicToggle
                src={musicSrc}
                mute={labels.muteMusic}
                unmute={labels.unmuteMusic}
                unavailable={labels.musicUnavailable}
              />
            )}
            <ThemeToggle
              enableLight={labels.enableLight}
              enableDark={labels.enableDark}
            />
          </nav>
        </div>
      </header>

      <main className="page-shell profile-frame" id="content" tabIndex={-1}>
        {home && <Profile locale={locale} profile={profile} activity={activity} />}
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
            <Separator />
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
