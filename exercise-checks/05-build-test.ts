import app from '@exercises/05-build/app.json';
import eas from '@exercises/05-build/eas.json';
import { reviewBuild } from '@/lib/build-config';

// Each line is one rule. The text after the colon says how to pass it.
test.each(reviewBuild(app, eas).map(({ rule, why, ok }) => [rule, why, ok] as const))('%s: %s', (_rule, _why, ok) => {
  expect(ok).toBe(true);
});
