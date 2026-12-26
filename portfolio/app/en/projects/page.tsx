import { copy } from "../../locales";
import { PortfolioPage } from "../../portfolio-page";

export const metadata = { title: `${copy.en.projects} · Erick` };

export default function ProjectsPage() {
  return <PortfolioPage locale="en" page="projects" />;
}
