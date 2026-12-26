export const themeStorageKey = "defalt-theme";
export const darkModeQuery = "(prefers-color-scheme: dark)";

export const restoreTheme = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;
