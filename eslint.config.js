import js from '@eslint/js';
import tseslint from 'typescript-eslint';
export default [
  { ignores: ['.claude/', 'dist/', '.astro/', 'node_modules/', 'playwright-report/', 'test-results/', '.wrangler/'] },
  js.configs.recommended,
  { files: ['functions/**/*.ts', 'src/**/*.ts', 'tests/**/*.ts'], languageOptions: { globals: { crypto: 'readonly', TextEncoder: 'readonly', btoa: 'readonly', atob: 'readonly', fetch: 'readonly', Request: 'readonly', Response: 'readonly', URL: 'readonly', AbortSignal: 'readonly', console: 'readonly', document: 'readonly', window: 'readonly', localStorage: 'readonly', confirm: 'readonly', setTimeout: 'readonly', Storage: 'readonly', HTMLElement: 'readonly', HTMLInputElement: 'readonly', HTMLButtonElement: 'readonly', HTMLSelectElement: 'readonly', HTMLDialogElement: 'readonly', BufferSource: 'readonly', Node: 'readonly' } } },
  { files: ['workers/**/*.js'], languageOptions: { globals: { fetch: 'readonly', console: 'readonly' } } },
  { files: ['*.mjs', '*.config.*'], languageOptions: { globals: { process: 'readonly' } } },
  ...tseslint.configs.recommended,
];
