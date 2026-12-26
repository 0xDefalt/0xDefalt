import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { copy, languages } from "./locales";
import type { Locale } from "@/domain/portfolio";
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
      {/* eslint-disable-next-line @next/next/no-head-element -- Apply the saved theme before the first paint. */}
      <head>
        <link rel="preload" href="https://cdn.fontshare.com/wf/J2PZYZURCR7HNQKXCZ4VXYA3K5FFCCLT/PZSZLWHMBCE7FFGOUYDEU33FAESUMA3X/JFDL5FBAQ2WMYL3LGKSCZKAIFCS2UQ63.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
