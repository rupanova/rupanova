import { defineConfig } from 'eslint/config';
import expoConfig from 'eslint-config-expo/flat.js';

export default defineConfig([
  expoConfig,
  {
    ignores: ['**/dist/**', '**/.expo/**', '**/node_modules/**', '**/expo-env.d.ts'],
  },
  {
    // eslint-config-expo only registers @typescript-eslint for TS files.
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
]);
