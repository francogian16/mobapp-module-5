import { BusyDrag } from '@/demos/reanimated/busy-drag';
import { DragDemo } from '@/demos/reanimated/drag-card';
import { Entering } from '@/demos/reanimated/entering';
import { AnimationFunctions } from '@/demos/reanimated/functions';
import { ReanimatedMistakes } from '@/demos/reanimated/mistakes';
import { Nudge } from '@/demos/reanimated/nudge';
import { PinchDemo } from '@/demos/reanimated/pinch';
import { Versions } from '@/demos/reanimated/versions';
import type { Lesson } from './types';

export const reanimated: Lesson = {
  id: 'reanimated',
  title: 'Reanimated and gestures',
  summary: 'Motion that follows the finger',
  goal: 'Animate with shared values, and connect drag, pinch and tap to your views.',
  deck: 'Reanimated_and_Gesture_Handler.pptx',
  steps: [
    {
      title: 'Why a second library',
      body: [
        'A drag changes with every movement of the finger, so you cannot plan the animation in advance.',
        'Reanimated runs small functions, called worklets, on the UI thread. The card follows the finger and never waits for JavaScript.',
      ],
      task: 'Drag both cards. Then keep JavaScript busy and drag them again.',
      Demo: BusyDrag,
      file: 'reanimated/busy-drag.tsx',
    },
    {
      title: 'Set it up',
      body: [
        'This project already has the three packages, and Expo Go includes them. You do not edit the Babel config.',
        'In your own app, wrap the root layout in GestureHandlerRootView. Without it, a phone shows an error while you develop. In the browser and in a finished app, gestures just do nothing.',
      ],
      code: `
npx expo install react-native-reanimated \\
  react-native-worklets react-native-gesture-handler

// src/app/_layout.tsx
<GestureHandlerRootView style={{ flex: 1 }}>
  <Stack />
</GestureHandlerRootView>`,
      task: 'Open src/app/_layout.tsx and find GestureHandlerRootView.',
    },
    {
      title: 'Shared values',
      body: [
        'A shared value is a number that both threads can read. Change .value, and never the variable itself.',
        'useAnimatedStyle runs again when a shared value inside it changes. withTiming and withSpring animate the change.',
      ],
      code: `
import Animated, { useSharedValue, useAnimatedStyle,
  withSpring } from 'react-native-reanimated';

const offset = useSharedValue(0);
const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ translateX: offset.value }],
}));

offset.value = withSpring(200);

<Animated.View style={[styles.box, animatedStyle]} />`,
      task: 'Move the box with each of the three ways.',
      Demo: Nudge,
      file: 'reanimated/nudge.tsx',
      note: {
        title: 'Two things named Animated',
        text: 'This Animated comes from react-native-reanimated. The one from react-native cannot read shared values.',
      },
    },
    {
      title: 'Build an effect',
      body: [
        'You can put these functions inside each other. withSequence runs steps in order, withRepeat repeats, and withDelay waits.',
        'Use motion that means something. A shake says that the password is wrong.',
      ],
      task: 'Play each effect. Then make the shake stronger in the file.',
      Demo: AnimationFunctions,
      file: 'reanimated/functions.tsx',
      note: { title: 'Reduce Motion', text: 'Reanimated has its own hook for it: useReducedMotion().' },
    },
    {
      title: 'Enter, exit and move',
      body: [
        'entering runs when a view appears, exiting when it goes away, and layout when it moves.',
        'This does the same job as LayoutAnimation, but you choose it for each component.',
      ],
      code: `
{items.map((item) => (
  <Animated.View key={item.id}
    entering={FadeInDown}
    exiting={FadeOut}
    layout={LinearTransition}>`,
      task: 'Add and finish tasks. Then turn off layout and watch the other rows jump.',
      Demo: Entering,
      file: 'reanimated/entering.tsx',
    },
    {
      title: 'Drag a card',
      body: [
        'Every gesture has three parts: a shared value, a gesture hook that changes it, and a style that reads it. GestureDetector goes around the view.',
        'onUpdate runs on every movement. onDeactivate runs when the finger lifts.',
      ],
      code: `
const x = useSharedValue(0);
const pan = usePanGesture({
  onUpdate: (e) => { x.value = e.translationX; },
  onDeactivate: () => { x.value = withSpring(0); },
});
const style = useAnimatedStyle(() => ({
  transform: [{ translateX: x.value }],
}));

<GestureDetector gesture={pan}>
  <Animated.View style={[styles.card, style]} />
</GestureDetector>`,
      task: 'Drag the card. Then change what happens when you let go.',
      Demo: DragDemo,
      file: 'reanimated/drag-card.tsx',
      note: {
        title: 'Calling your own functions',
        text: 'These callbacks run on the UI thread, so setState crashes there. Call it with scheduleOnRN(setOpen, true) from react-native-worklets, or add runOnJS: true to the config. runOnJS moves every callback to JavaScript.',
      },
    },
    {
      title: 'Pinch and double tap',
      body: [
        'usePinchGesture gives e.scale. It starts at 1. It is 2 when your fingers are twice as far apart.',
        'useTapGesture can wait for two taps with numberOfTaps: 2.',
      ],
      code: `
const pinch = usePinchGesture({
  onUpdate: (e) => { scale.value = e.scale; },
  onDeactivate: () => { scale.value = withSpring(1); },
});
const doubleTap = useTapGesture({
  numberOfTaps: 2,
  onActivate: () => { scale.value = withTiming(1); },
});`,
      task: 'Zoom with two fingers, or double tap.',
      Demo: PinchDemo,
      file: 'reanimated/pinch.tsx',
      note: { title: 'Two gestures on one view', text: 'Join them with useSimultaneousGestures(pinch, doubleTap).' },
    },
    {
      title: 'Old tutorials',
      body: [
        'Most tutorials and AI answers show version 2, with Gesture.Pan() and .onEnd(). This project has version 3, which uses hooks.',
      ],
      task: 'Translate each one to version 3.',
      Demo: Versions,
      file: 'reanimated/versions.tsx',
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix before you open it.'],
      Demo: ReanimatedMistakes,
      file: 'reanimated/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'How do you move a shared value to 100 with a spring?',
      options: ['offset = withSpring(100)', 'offset.value = withSpring(100)', 'setOffset(100)', 'withSpring(offset, 100)'],
      answer: 1,
      why: 'Always change .value.',
    },
    {
      question: 'Gestures do nothing in the browser. On a phone you get an error. What is missing?',
      options: ['A Babel plugin', 'useEffect', 'useNativeDriver', 'GestureHandlerRootView'],
      answer: 3,
      why: 'It must wrap the app in the root layout.',
    },
    {
      question: 'Which one is Gesture Handler 3?',
      options: ['usePanGesture({ onUpdate })', 'Gesture.Pan().onUpdate()', 'PanResponder.create()', '<PanGestureHandler>'],
      answer: 0,
      why: 'Version 3 uses hooks with one config object.',
    },
    {
      question: 'Which prop animates the rows that move up after a delete?',
      options: ['entering', 'exiting', 'layout', 'key'],
      answer: 2,
      why: 'layout runs when the position changes.',
    },
    {
      question: 'Why does a drag stay smooth when JavaScript is busy?',
      options: ['It uses less memory', 'The callbacks run on the UI thread', 'React skips renders', 'The phone slows JavaScript down'],
      answer: 1,
      why: 'Worklets do not wait for the JavaScript thread.',
    },
  ],
};
