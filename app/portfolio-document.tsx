import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { copy, languages, type Locale } from "./locales";
import { restoreTheme } from "./theme";

export function portfolioMetadata(locale: Locale): Metadata {
  const title = "Erick · Software Engineer";
  const { bio: description } = copy[locale];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: languages[locale].ogLocale,
    },
  };
}

export function PortfolioDocument({
  children,
  locale,
}: {
  children: ReactNode;
  locale: Locale;
}) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
