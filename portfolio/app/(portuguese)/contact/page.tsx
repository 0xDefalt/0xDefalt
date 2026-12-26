import { copy } from "../../locales";
import { PortfolioPage } from "../../portfolio-page";

export const metadata = { title: `${copy["pt-BR"].contact} · Erick` };

export default function ContactPage() {
  return <PortfolioPage locale="pt-BR" page="contact" />;
}
