import type { ReactNode } from "react";
import type { Locale, PortfolioProfile } from "@/domain/portfolio";
import { ActionLink } from "./components/action-link";
import { Button } from "./components/wensity/button";
import { IconExternalLink } from "./components/wensity/icons/external-link";
import { ProgressiveImageLoading } from "./components/wensity/progressive-image-loading";
import { Separator } from "./components/wensity/separator";
import { copy, languages } from "./locales";

export function Profile({ locale, profile, activity }: {
  locale: Locale;
  profile: PortfolioProfile;
  activity: ReactNode;
}) {
  const { githubHandle, email, linkedinUrl } = profile;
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
            href={`https://github.com/${githubHandle}`}
            variant="outline"
            className="min-h-11 px-3.5"
          >
            GitHub <IconExternalLink />
          </ActionLink>
          <ActionLink
            href={linkedinUrl}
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
      {activity}
      <Separator aria-hidden="true" />
    </>
  );
}
