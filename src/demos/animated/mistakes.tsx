import { Fixes } from '../shared/fixes';

export function AnimatedMistakes() {
  return (
    <Fixes
      items={[
        ['The value changes but a plain View does not move', 'Use Animated.View or Animated.Text.'],
        ['TypeScript asks for useNativeDriver', 'It is required. Use true for opacity and transform.'],
        ['The native driver fails on width or height', 'Use transform: scale, or LayoutAnimation.'],
        ['configureNext is called after setState', 'Call it right before the state change.'],
        ['A loop keeps running after the screen closes', 'Call anim.stop() in the effect cleanup.'],
        ['The app feels slow, but nothing is loading', 'The animations are too long. Keep most of them to a few hundred milliseconds.'],
        ['A user gets dizzy', 'Check Reduce Motion, and skip or shorten the motion.'],
      ]}
    />
  );
}
