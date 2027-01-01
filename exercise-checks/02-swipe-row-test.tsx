import { act, render, screen } from '@testing-library/react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { createGestureController } from 'react-native-gesture-handler/jest-utils';

import { SwipeRow } from '@exercises/02-swipe-row';

jest.useFakeTimers();

type Style = { transform?: { translateX?: number }[] };
const { getAnimatedStyle } = jest.requireActual<{ getAnimatedStyle: (row: unknown) => Style }>('react-native-reanimated');

/** How far the row moved. Left is less than 0. */
const position = () =>
  getAnimatedStyle(screen.getByTestId('row')).transform?.find((t) => 'translateX' in t)?.translateX;

async function swipe(...moves: number[]) {
  const onDelete = jest.fn();
  await render(<SwipeRow title="Buy load" onDelete={onDelete} />, { wrapper: GestureHandlerRootView });
  const finger = createGestureController('swipe');
  await act(async () => {
    finger.begin();
    finger.activate();
    moves.forEach((translationX) => finger.update({ translationX }));
    jest.advanceTimersByTime(50);
  });
  const lift = () =>
    act(async () => {
      finger.end({ translationX: moves.at(-1) });
      await jest.advanceTimersByTimeAsync(3000);
    });
  return { onDelete, lift };
}

test('the row follows the finger to the left', async () => {
  await swipe(-30, -80);
  expect(position()).toBe(-80);
});

test('the row does not go to the right', async () => {
  await swipe(60);
  expect(position()).toBeCloseTo(0);
});

test('a short swipe springs back and deletes nothing', async () => {
  const { onDelete, lift } = await swipe(-60);
  expect(position()).toBe(-60);
  await lift();
  expect(position()).toBeCloseTo(0);
  expect(onDelete).not.toHaveBeenCalled();
});

test('a long swipe deletes the row once', async () => {
  const { onDelete, lift } = await swipe(-60, -200);
  expect(onDelete).not.toHaveBeenCalled(); // not before the finger lifts
  await lift();
  expect(onDelete).toHaveBeenCalledTimes(1);
});
