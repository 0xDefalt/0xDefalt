import type { ReactNode } from "react";
import { PortfolioDocument, portfolioMetadata } from "@/presentation/portfolio-document";

export const metadata = portfolioMetadata("pt-BR");

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return <PortfolioDocument locale="pt-BR">{children}</PortfolioDocument>;
}
