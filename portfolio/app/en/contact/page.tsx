import { copy } from "@/presentation/locales";
import { PortfolioPage } from "../../_portfolio-page";

export const metadata = { title: `${copy.en.contact} · Erick` };

export default function ContactPage() {
  return <PortfolioPage locale="en" page="contact" />;
}
