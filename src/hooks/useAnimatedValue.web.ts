import { useState } from 'react';
import { Animated } from 'react-native';

/** The same idea as the real hook: one Animated.Value that survives every render. */
export function useAnimatedValue(initial: number) {
  const [value] = useState(() => new Animated.Value(initial));
  return value;
}
