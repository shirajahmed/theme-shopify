module.exports = {
  root: true,
  plugins: ['@typescript-eslint'],
  extends: ['eslint:recommended', 'prettier'],
  env: {
    browser: true,
    es2020: true,
  },
  rules: {
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'prefer-const': 'error',
  },
  overrides: [
    // TypeScript source files
    {
      files: ['scripts/**/*.ts'],
      parser: '@typescript-eslint/parser',
      parserOptions: { ecmaVersion: 2020, sourceType: 'module' },
      extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
      rules: {
        '@typescript-eslint/no-explicit-any': 'warn',
        'no-console': ['warn', { allow: ['warn', 'error'] }],
        'prefer-const': 'error',
      },
    },
    // Node.js config files (CJS)
    {
      files: ['*.config.js', 'esbuild.config.js', '.eslintrc.js'],
      env: { node: true, browser: false },
      parserOptions: { ecmaVersion: 2020, sourceType: 'commonjs' },
      rules: {
        '@typescript-eslint/no-var-requires': 'off',
        'no-undef': 'off',
      },
    },
  ],
  ignorePatterns: ['assets/', 'node_modules/'],
};
