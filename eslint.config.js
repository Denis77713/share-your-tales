const { defineConfig } = require('eslint/config')
const expoConfig = require('eslint-config-expo/flat')
const stylisticJs = require('@stylistic/eslint-plugin-js')

module.exports = defineConfig([
  expoConfig,
  {
    plugins: {
      '@stylistic/js': stylisticJs,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      semi: 'off',
      '@stylistic/js/semi': ['error', 'never'],
      '@stylistic/js/no-extra-semi': 'error',
    },
  },
  {
    ignores: ['dist/*'],
  },
])
