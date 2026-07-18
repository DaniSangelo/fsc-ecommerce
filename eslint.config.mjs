import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginReact from 'eslint-plugin-react'
// import json from "@eslint/json";
// import css from "@eslint/css";
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    plugins: ['react', '@typescript-eslint'],
    parser: '@typescript-eslint/parser',
    extends: ['plugin:react/recommended', 'standard'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      'react/react-in-jsx-scope': 'off'
    },
    parserOptions: {
      ecmaFeatures: {
        jsx: true
      },
      ecmaVersion: 'latest',
      sourceType: 'module'
    }
  },
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended
  // { files: ["**/*.json"], plugins: { json }, language: "json/json", extends: ["json/recommended"] },
  // { files: ["**/*.jsonc"], plugins: { json }, language: "json/jsonc", extends: ["json/recommended"] },
  // { files: ["**/*.css"], plugins: { css }, language: "css/css", extends: ["css/recommended"] },
])
