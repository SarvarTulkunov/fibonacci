import js from '@eslint/js'
import ts from 'typescript-eslint'
import hooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
export default ts.config(
  { ignores: ['.local','.wrangler','dist', 'node_modules', 'playwright-report', '.tmp', 'test-results'] },
  js.configs.recommended,
  { files: ['scripts/*.mjs'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
  ...ts.configs.recommended,
  {
    files: ['**/*.{tsx,ts}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': hooks },
    rules: { 'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'warn' },
  },
)
