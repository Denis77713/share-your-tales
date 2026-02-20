const { defineConfig } = require('eslint/config')
const expoConfig = require('eslint-config-expo/flat')
const stylisticJs = require('@stylistic/eslint-plugin-js')

module.exports = defineConfig([
  expoConfig,
  {
    plugins: {
      '@stylistic/js': stylisticJs,
    },
    rules: {
      semi: 'off',
      '@stylistic/js/semi': ['error', 'never'],

      '@stylistic/js/max-len': [
        'error',
        {
          code: 120,
          tabWidth: 2,
          ignoreComments: true,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreRegExpLiterals: true,
        },
      ],

      '@stylistic/js/no-extra-semi': 'error',
    },
  },
  {
    ignores: ['dist/*'],
  },
])
