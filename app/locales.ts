export const languages = {
  "pt-BR": { href: "/", code: "PT-BR", name: "Português do Brasil", ogLocale: "pt_BR" },
  en: { href: "/en/", code: "EN", name: "English", ogLocale: "en_US" },
} as const;

export type Locale = keyof typeof languages;

export const copy = {
  "pt-BR": {
    bio: "Engenheiro de software especializado em Java e Kotlin.",
    showLinuxPath: "Mostrar caminho do Linux",
    showWindowsPath: "Mostrar caminho do Windows",
    skipToContent: "Pular para o conteúdo",
    navigation: "Navegação principal",
    language: "Idioma",
    projects: "Projetos",
    mainProject: "Projeto principal",
    explore: "Explorar projetos",
    forkOf: "Fork de",
    backToTop: "Voltar ao topo",
    enableLight: "Ativar modo claro",
    enableDark: "Ativar modo escuro",
    categories: {
      mod: "Mod · Fabric",
      server: "Servidor · 26.x",
      modpack: "Modpack",
      webApp: "Web",
      desktopApp: "Desktop · Windows x64",
    },
    tags: { minecraft: "Minecraft", application: "Aplicação" },
    links: { github: "GitHub", modrinth: "Modrinth", website: "Website", x: "X (Twitter)", discord: "Discord" },
  },
  en: {
    bio: "Software engineer specializing in Java and Kotlin.",
    showLinuxPath: "Show Linux path",
    showWindowsPath: "Show Windows path",
    skipToContent: "Skip to content",
    navigation: "Main navigation",
    language: "Language",
    projects: "Projects",
    mainProject: "Main project",
    explore: "Explore projects",
    forkOf: "Fork of",
    backToTop: "Back to top",
    enableLight: "Enable light mode",
    enableDark: "Enable dark mode",
    categories: {
      mod: "Mod · Fabric",
      server: "Server · 26.x",
      modpack: "Modpack",
      webApp: "Web",
      desktopApp: "Desktop · Windows x64",
    },
    tags: { minecraft: "Minecraft", application: "App" },
    links: { github: "GitHub", modrinth: "Modrinth", website: "Website", x: "X (Twitter)", discord: "Discord" },
  },
};

export type ProjectCategory = keyof (typeof copy)[Locale]["categories"];
export type ProjectLink = keyof (typeof copy)[Locale]["links"];
export type ProjectTag = keyof (typeof copy)[Locale]["tags"];
