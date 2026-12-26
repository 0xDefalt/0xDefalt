import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const frameworkImports = {
  group: ["next", "next/**", "react", "react/**", "react-dom", "react-dom/**"],
  message: "Keep domain and application code independent of the framework.",
};

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([".next/**", "out/**", "next-env.d.ts"]),
  {
    files: ["src/domain/**/*.ts"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [
        frameworkImports,
        {
          regex: "(?:^|/)(?:app|application|infrastructure|presentation)(?:/|$)",
          message: "Domain code cannot depend on outer layers.",
        },
      ] }],
    },
  },
  {
    files: ["src/application/**/*.ts"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [
        frameworkImports,
        {
          regex: "(?:^|/)(?:app|infrastructure|presentation)(?:/|$)",
          message: "Supply adapters through application inputs.",
        },
      ] }],
    },
  },
  {
    files: ["src/{infrastructure,presentation}/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [
        {
          regex: "(?:^|/)(?:app|infrastructure|presentation)(?:/|$)",
          message: "Keep adapter composition in the Next.js entry points and use relative imports within each layer.",
        },
      ] }],
    },
  },
]);
