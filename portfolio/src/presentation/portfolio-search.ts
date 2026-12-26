import type { PortfolioData } from "@/application/load-portfolio";
import type { Locale, PortfolioProfile } from "@/domain/portfolio";
import { skills } from "./components/skill-icons/data";
import { copy, languages } from "./locales";
import type { SearchEntry } from "./site-search-data";

export function buildPortfolioSearch(
  locale: Locale,
  { email, githubHandle }: PortfolioProfile,
  { projectCards, stats }: PortfolioData,
): SearchEntry[] {
  const labels = copy[locale];
  const site = languages[locale];

  return [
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
}
