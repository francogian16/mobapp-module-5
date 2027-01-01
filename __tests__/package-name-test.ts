import { packageProblem } from '../src/lib/build-config';

test.each(['ph.tipidnotes.app', 'com.santos.lab_report2'])('%s is fine', (name) => {
  expect(packageProblem(name)).toBeUndefined();
});

test.each(['', 'tipidnotes', 'com.my app', 'com.2cool.app', 'com.Santos.app', 'com.example.app', 'com..app'])(
  '"%s" has a problem',
  (name) => {
    expect(packageProblem(name)).toBeDefined();
  },
);
