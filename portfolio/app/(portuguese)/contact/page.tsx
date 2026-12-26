import { copy } from "@/presentation/locales";
import { PortfolioPage } from "../../_portfolio-page";

export const metadata = { title: `${copy["pt-BR"].contact} · Erick` };

export default function ContactPage() {
  return <PortfolioPage locale="pt-BR" page="contact" />;
}
