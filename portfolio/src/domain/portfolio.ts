export type Locale = "pt-BR" | "en";

export type ProjectCategory = "mod" | "server" | "modpack" | "webApp" | "desktopApp";
export type ProjectLink = "github" | "modrinth" | "website" | "x" | "discord";
export type ProjectTag = "minecraft" | "application";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  tags?: readonly ProjectTag[];
  description: Record<Locale, string>;
  credit?: { name: string; href: string };
  links: readonly { kind: ProjectLink; href: string }[];
};

export type ProjectMetadata = {
  languages: string[];
  version?: string;
  mainPush?: string;
};

export type PortfolioProfile = {
  githubHandle: string;
  email: string;
  linkedinUrl: string;
};

export type CodingBreakdown = { name: string; seconds: number };

export type CodingStats = {
  seconds: number;
  languages: CodingBreakdown[];
  editors: CodingBreakdown[];
  ai: {
    tokens: number | null;
    cost: number | null;
    review: number | null;
    generated: number | null;
    manual: number | null;
    sessions: number | null;
    prompts: number | null;
  } | null;
};
