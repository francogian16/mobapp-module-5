// A small script instead of EXERCISES=solutions in package.json, because that
// syntax does not work in the Windows terminal.
process.env.EXERCISES = 'solutions';
process.env.NODE_ENV = 'test'; // the jest command sets this itself
require('jest').run(['--config', 'exercise-checks/jest.config.js', ...process.argv.slice(2)]);
