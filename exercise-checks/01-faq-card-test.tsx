import { act, render, screen, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo, Animated, LayoutAnimation } from 'react-native';

import { FaqCard } from '@exercises/01-faq-card';

let timing: jest.SpyInstance;
const start = jest.fn();
let configureNext: jest.SpyInstance;

beforeEach(() => {
  start.mockClear();
  // There is no phone here to draw the fade, so the check only reads the settings.
  timing = jest
    .spyOn(Animated, 'timing')
    .mockReturnValue({ start, stop: jest.fn(), reset: jest.fn() } as unknown as Animated.CompositeAnimation);
  configureNext = jest.spyOn(LayoutAnimation, 'configureNext').mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

async function open({ reduce }: { reduce: boolean }) {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(reduce);
  await render(<FaqCard question="When?" answer="At 7." />);
  await act(async () => {});
}

test('the card fades in with the native driver', async () => {
  await open({ reduce: false });
  const config = timing.mock.calls[0]?.[1];
  expect(config).toMatchObject({ toValue: 1, useNativeDriver: true });
  expect(start).toHaveBeenCalled();
  expect(config.duration).toBeGreaterThan(0);
  expect(config.duration).toBeLessThanOrEqual(500);
});

test('the answer opens and closes', async () => {
  await open({ reduce: false });
  expect(screen.queryByText('At 7.')).toBeNull();
  await userEvent.press(screen.getByRole('button', { name: 'When?' }));
  expect(screen.getByText('At 7.')).toBeOnTheScreen();
  await userEvent.press(screen.getByRole('button', { name: 'When?' }));
  expect(screen.queryByText('At 7.')).toBeNull();
});

test('LayoutAnimation animates the change', async () => {
  await open({ reduce: false });
  await userEvent.press(screen.getByRole('button', { name: 'When?' }));
  expect(configureNext).toHaveBeenCalledTimes(1);
});

test('with Reduce Motion, the fade takes no time and the layout does not animate', async () => {
  await open({ reduce: true });
  expect(timing.mock.calls.at(-1)?.[1]).toMatchObject({ toValue: 1, duration: 0 });
  await userEvent.press(screen.getByRole('button', { name: 'When?' }));
  expect(screen.getByText('At 7.')).toBeOnTheScreen();
  expect(configureNext).not.toHaveBeenCalled();
});
