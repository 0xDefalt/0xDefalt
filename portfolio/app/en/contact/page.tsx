import { copy } from "../../locales";
import { PortfolioPage } from "../../portfolio-page";

export const metadata = { title: `${copy.en.contact} · Erick` };

export default function ContactPage() {
  return <PortfolioPage locale="en" page="contact" />;
}
