export const TESTERS_NEEDED = 12;
export const DAYS_NEEDED = 14;

/**
 * Each number is how many days in a row one tester has been opted in.
 * Google Play wants 12 testers with 14 days each (new personal accounts).
 */
export const readyTesters = (days: number[]) => days.filter((d) => d >= DAYS_NEEDED).length;
export const canApply = (days: number[]) => readyTesters(days) >= TESTERS_NEEDED;
/** How many more days until you can apply, or undefined when there are too few testers. */
export function daysLeft(days: number[]) {
  if (days.length < TESTERS_NEEDED) return undefined;
  const twelfth = [...days].sort((a, b) => b - a)[TESTERS_NEEDED - 1];
  return Math.max(0, DAYS_NEEDED - twelfth);
}
