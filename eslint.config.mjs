// @ts-check
import js from "@eslint/js"
import tseslint from "typescript-eslint"
import reactPlugin from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import { fileURLToPath } from "url"
import { dirname } from "path"

// Node 18-compatible alternative to import.meta.dirname (Node 20.11+ only)
const __dirname = dirname(fileURLToPath(import.meta.url))

const REACT_RULES = {
  ...reactPlugin.configs.flat?.recommended?.rules,
  ...reactPlugin.configs.flat?.["jsx-runtime"]?.rules,
  "react-hooks/rules-of-hooks":  "error",
  "react-hooks/exhaustive-deps": "warn",
  "react/prop-types":            "off",
  "react/display-name":          "off",
}

const TS_RULES = {
  "@typescript-eslint/no-explicit-any":         "off",
  "@typescript-eslint/no-unused-vars":          ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
  "@typescript-eslint/ban-ts-comment":          "off",
  "@typescript-eslint/no-non-null-assertion":   "off",
  "@typescript-eslint/consistent-type-imports": ["warn", { prefer: "type-imports" }],
  "@typescript-eslint/no-empty-interface":      "off",
  "@typescript-eslint/no-empty-object-type":    "off",
  "@typescript-eslint/ban-types":               "off",
  "@typescript-eslint/no-require-imports":      "off",
}

const GENERAL_RULES = {
  "no-console":     ["warn", { allow: ["warn", "error", "info"] }],
  "no-debugger":    "error",
  "no-unused-vars": "off",
  "prefer-const":   "warn",
  "eqeqeq":         ["error", "always", { null: "ignore" }],
  "no-var":         "error",
}

export default tseslint.config(
  // Global ignores
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      "**/*.d.ts",
      "src/types/tailwind.generated.ts",
      ".next/**",
      "coverage/**",
    ],
  },

  js.configs.recommended,

  // src/** — tsconfig.json
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [...tseslint.configs.recommended],
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooks,
    },
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: __dirname,
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: { version: "detect" },
    },
    rules: {
      ...REACT_RULES,
      ...TS_RULES,
      ...GENERAL_RULES,
    },
  },

  // tests/** — tsconfig.test.json
  {
    files: ["tests/**/*.{ts,tsx}"],
    extends: [...tseslint.configs.recommended],
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooks,
    },
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.test.json",
        tsconfigRootDir: __dirname,
      },
    },
    rules: {
      ...TS_RULES,
      ...GENERAL_RULES,
      "@typescript-eslint/no-unused-vars": "off",
      "no-console":                        "off",
    },
  },

  // Scripts & compiler
  {
    files: ["scripts/**/*.ts", "src/build/**/*.ts", "src/compiler/**/*.ts"],
    rules: {
      "no-console":                            "off",
      "@typescript-eslint/no-require-imports": "off",
    },
  },

  // Examples
  {
    files: ["examples/**/*.{ts,tsx}"],
    rules: { "no-console": "off" },
  },
)
