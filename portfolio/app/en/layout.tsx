import type { ReactNode } from "react";
import { PortfolioDocument, portfolioMetadata } from "@/presentation/portfolio-document";

export const metadata = portfolioMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <PortfolioDocument locale="en">{children}</PortfolioDocument>;
}
