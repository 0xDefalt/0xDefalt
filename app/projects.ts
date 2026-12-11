import type { Locale, ProjectCategory, ProjectLink, ProjectTag } from "./locales";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  tags?: readonly ProjectTag[];
  programmingLanguages?: readonly string[];
  description: Record<Locale, string> | { text: string; language: Locale };
  credit?: { name: string; href: string };
  links: readonly { kind: ProjectLink; href: string }[];
};

export const githubProfile = "https://github.com/0xdefalt";

export const projects: readonly Project[] = [
  {
    id: "starset-network",
    title: "Starset Network",
    category: "server",
    featured: true,
    tags: ["minecraft"],
    description: {
      "pt-BR": "Servidor brasileiro de sobrevivência para Minecraft: Java & Bedrock.",
      en: "Brazilian survival server for Minecraft: Java & Bedrock.",
    },
    links: [
      { kind: "website", href: "https://www.starset.network/" },
      { kind: "github", href: "https://github.com/StarsetNetwork" },
      { kind: "x", href: "https://x.com/StarsetNetwork" },
      { kind: "discord", href: "https://discord.starset.network/" },
      { kind: "modrinth", href: "https://modrinth.com/organization/starsetnetwork" },
    ],
  },
  {
    id: "block-selector",
    title: "Defalt's Block Selector",
    category: "mod",
    tags: ["minecraft"],
    programmingLanguages: ["Java"],
    description: {
      text: "Java mod with primary purpose of customize the block selector.",
      language: "en",
    },
    links: [
      { kind: "github", href: "https://github.com/0xdefalt/block-selector" },
      { kind: "modrinth", href: "https://modrinth.com/mod/defalts-block-selector" },
    ],
  },
  {
    id: "autotorch-reforged",
    title: "Defalt's AutoTorch Reforged",
    category: "mod",
    tags: ["minecraft"],
    programmingLanguages: ["Java"],
    description: {
      text: "Java mod with primary purpose of automatically placing torches.",
      language: "en",
    },
    credit: {
      name: "necessary129/minecraft-autotorch",
      href: "https://github.com/necessary129/minecraft-autotorch",
    },
    links: [
      { kind: "github", href: "https://github.com/0xdefalt/autotorch-reforged" },
      { kind: "modrinth", href: "https://modrinth.com/mod/defalts-autotorch-reforged" },
    ],
  },
  {
    id: "vanilla-reforged",
    title: "Defalt's Vanilla Reforged",
    category: "modpack",
    tags: ["minecraft"],
    description: {
      text: "Java modpack with primary purpose of improve the vanilla experience.",
      language: "en",
    },
    links: [
      { kind: "github", href: "https://github.com/0xdefalt/vanilla-reforged" },
      { kind: "modrinth", href: "https://modrinth.com/project/defalts-vanilla-reforged" },
    ],
  },
  {
    id: "whoareu",
    title: "whoareu",
    category: "webApp",
    tags: ["application"],
    description: {
      text: "O whoareu é uma plataforma de perguntas e respostas.",
      language: "pt-BR",
    },
    links: [
      { kind: "github", href: "https://github.com/whoareu-app" },
      { kind: "website", href: "https://whoareu-wine.vercel.app/" },
    ],
  },
  {
    id: "steam-cloud-manager",
    title: "Defalt's Steam Cloud Manager",
    category: "desktopApp",
    tags: ["application"],
    programmingLanguages: ["Rust"],
    description: {
      text: "Rust application with primary purpose of manage Steam Cloud files.",
      language: "en",
    },
    links: [
      { kind: "github", href: "https://github.com/0xDefalt/steam-cloud-manager" },
    ],
  },
];
