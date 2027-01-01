// EXERCISES=solutions runs the same checks against the sample solutions.
const folder = process.env.EXERCISES === 'solutions' ? 'solutions/' : '';

module.exports = {
  preset: 'jest-expo',
  rootDir: '..',
  roots: ['<rootDir>/exercise-checks'],
  testMatch: ['**/*-test.ts?(x)'],
  // Tests have no phone, so gestures and worklets use their own test versions.
  resolver: 'react-native-reanimated/jest/resolver.js',
  setupFiles: ['<rootDir>/test-helpers/gestures.js'],
  moduleNameMapper: {
    '^@exercises/(.*)$': `<rootDir>/src/exercises/${folder}$1`,
    '^@/assets/(.*)$': '<rootDir>/assets/$1',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};
