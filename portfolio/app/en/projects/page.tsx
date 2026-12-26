import { copy } from "@/presentation/locales";
import { PortfolioPage } from "../../_portfolio-page";

export const metadata = { title: `${copy.en.projects} · Erick` };

export default function ProjectsPage() {
  return <PortfolioPage locale="en" page="projects" />;
}
