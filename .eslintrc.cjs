module.exports = {
  root: true,
  env: { browser: true, es2022: true },
  extends: ['airbnb', 'airbnb/hooks', 'plugin:react/jsx-runtime'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  ignorePatterns: ['dist', 'node_modules', 'storybook-static'],
  rules: {
    'linebreak-style': 'off',
    'react/require-default-props': ['error', { functions: 'defaultArguments' }],
  },
  overrides: [
    {
      files: ['src/states/**/*.js'],
      rules: { 'no-param-reassign': ['error', { props: false }] },
    },
    {
      files: ['*.config.js', 'src/setupTests.js', 'src/**/*.test.{js,jsx}'],
      rules: { 'import/no-extraneous-dependencies': ['error', { devDependencies: true }] },
    },
    {
      files: ['cypress/**/*.js'],
      env: { mocha: true },
      globals: { cy: 'readonly' },
    },
  ],
};
