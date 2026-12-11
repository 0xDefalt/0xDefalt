import type {
  Locale,
  ProjectCategory,
  ProjectLink,
  ProjectTag,
} from "./locales";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  tags?: readonly ProjectTag[];
  programmingLanguages?: readonly string[];
  description: Record<Locale, string>;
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
      "pt-BR":
        "Servidor brasileiro de sobrevivência para Minecraft: Java & Bedrock.",
      en: "Brazilian survival server for Minecraft: Java & Bedrock.",
    },
    links: [
      { kind: "website", href: "https://www.starset.network/" },
      { kind: "github", href: "https://github.com/StarsetNetwork" },
      { kind: "x", href: "https://x.com/StarsetNetwork" },
      { kind: "discord", href: "https://discord.starset.network/" },
      {
        kind: "modrinth",
        href: "https://modrinth.com/organization/starsetnetwork",
      },
    ],
  },
  {
    id: "whoareu",
    title: "whoareu",
    category: "webApp",
    tags: ["application"],
    programmingLanguages: ["TypeScript"],
    description: {
      "pt-BR": "Crie seu perfil e receba perguntas, inclusive anônimas.",
      en: "Create your profile and receive questions, including anonymous ones.",
    },
    links: [
      { kind: "github", href: "https://github.com/whoareu-app" },
      { kind: "website", href: "https://whoareu-wine.vercel.app/" },
    ],
  },
  {
    id: "block-selector",
    title: "Defalt's Block Selector",
    category: "mod",
    tags: ["minecraft"],
    programmingLanguages: ["Java"],
    description: {
      "pt-BR":
        "Mod em Java cujo objetivo principal é personalizar o seletor de blocos.",
      en: "Java mod with primary purpose of customize the block selector.",
    },
    links: [
      { kind: "github", href: "https://github.com/0xdefalt/block-selector" },
      {
        kind: "modrinth",
        href: "https://modrinth.com/mod/defalts-block-selector",
      },
    ],
  },
  {
    id: "autotorch-reforged",
    title: "Defalt's AutoTorch Reforged",
    category: "mod",
    tags: ["minecraft"],
    programmingLanguages: ["Java"],
    description: {
      "pt-BR":
        "Mod em Java cujo objetivo principal é colocar tochas automaticamente.",
      en: "Java mod with primary purpose of automatically placing torches.",
    },
    credit: {
      name: "necessary129/minecraft-autotorch",
      href: "https://github.com/necessary129/minecraft-autotorch",
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/0xdefalt/autotorch-reforged",
      },
      {
        kind: "modrinth",
        href: "https://modrinth.com/mod/defalts-autotorch-reforged",
      },
    ],
  },
  {
    id: "vanilla-reforged",
    title: "Defalt's Vanilla Reforged",
    category: "modpack",
    tags: ["minecraft"],
    description: {
      "pt-BR":
        "Modpack para Minecraft cujo objetivo principal é aprimorar a experiência vanilla.",
      en: "Java modpack with primary purpose of improve the vanilla experience.",
    },
    links: [
      { kind: "github", href: "https://github.com/0xdefalt/vanilla-reforged" },
      {
        kind: "modrinth",
        href: "https://modrinth.com/project/defalts-vanilla-reforged",
      },
    ],
  },
  {
    id: "steam-cloud-manager",
    title: "Defalt's Steam Cloud Manager",
    category: "desktopApp",
    tags: ["application"],
    programmingLanguages: ["Rust"],
    description: {
      "pt-BR":
        "Aplicativo em Rust cujo objetivo principal é gerenciar arquivos do Steam Cloud.",
      en: "Rust application with primary purpose of manage Steam Cloud files.",
    },
    links: [
      {
        kind: "github",
        href: "https://github.com/0xDefalt/steam-cloud-manager",
      },
    ],
  },
];
