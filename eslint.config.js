const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  { ignores: ['dist/*', '.expo/*'] },
  // This rule does not know Reanimated, where you must change offset.value.
  { rules: { 'react-hooks/immutability': 'off' } },
]);
