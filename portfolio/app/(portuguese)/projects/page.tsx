import { copy } from "@/presentation/locales";
import { PortfolioPage } from "../../_portfolio-page";

export const metadata = { title: `${copy["pt-BR"].projects} · Erick` };

export default function ProjectsPage() {
  return <PortfolioPage locale="pt-BR" page="projects" />;
}
