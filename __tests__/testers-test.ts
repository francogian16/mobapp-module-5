import { canApply, daysLeft } from '../src/lib/testers';

const testers = (count: number, days: number) => Array<number>(count).fill(days);

test('12 testers with 14 days can apply', () => {
  expect(canApply(testers(12, 14))).toBe(true);
  expect(canApply(testers(11, 30))).toBe(false);
  expect(canApply(testers(12, 13))).toBe(false);
});

test('a new tester starts the wait again', () => {
  expect(daysLeft([...testers(11, 10), 0])).toBe(14);
});

test('extra testers protect you when one leaves', () => {
  expect(daysLeft(testers(13, 10).slice(1))).toBe(4);
});
