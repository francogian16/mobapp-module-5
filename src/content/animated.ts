import { Combine } from '@/demos/animated/combine';
import { FadeInDemo } from '@/demos/animated/fade-in';
import { LayoutDemo } from '@/demos/animated/layout-demo';
import { AnimatedMistakes } from '@/demos/animated/mistakes';
import { NativeDriver } from '@/demos/animated/native-driver';
import { ReduceMotionDemo } from '@/demos/animated/reduce-motion';
import { SpringDemo } from '@/demos/animated/spring';
import { WhichTool } from '@/demos/animated/which-tool';
import { WhyAnimate } from '@/demos/animated/why';
import type { Lesson } from './types';

export const animated: Lesson = {
  id: 'animated',
  title: 'Animated and LayoutAnimation',
  summary: 'Motion that is built into React Native',
  goal: 'Fade, press and expand with the tools in React Native, and respect Reduce Motion.',
  deck: 'Animations_with_Animated_and_LayoutAnimation.pptx',
  steps: [
    {
      title: 'Why animate',
      body: [
        'Good animation explains what just happened. It shows that a tap worked, or where a new item went.',
        'Keep it short. A few hundred milliseconds is enough for most things.',
      ],
      task: 'Add to the cart a few times. Then turn on the animation and do it again.',
      Demo: WhyAnimate,
      file: 'animated/why.tsx',
    },
    {
      title: 'Three tools',
      body: [
        'Animated and LayoutAnimation come with React Native. Reanimated is a library, and it is the next lesson.',
        'Use the simplest tool that does the job.',
      ],
      task: 'Pick a tool for each case.',
      Demo: WhichTool,
      file: 'animated/which-tool.tsx',
    },
    {
      title: 'Your first fade',
      body: [
        'useAnimatedValue holds a number that changes over time. Animated.timing moves it to toValue. Animated.View reads it in its style. A plain View cannot.',
      ],
      code: `
import { Animated, useAnimatedValue } from 'react-native';

const opacity = useAnimatedValue(0);

useEffect(() => {
  Animated.timing(opacity, {
    toValue: 1,
    duration: 300,
    useNativeDriver: true,
  }).start();
}, [opacity]);

<Animated.View style={{ opacity }}>{children}</Animated.View>`,
      task: 'Play it at 300 ms, then at 2100 ms. Which one feels slow?',
      Demo: FadeInDemo,
      file: 'animated/fade-in.tsx',
      note: {
        title: 'In the browser',
        text: 'useAnimatedValue is missing there, so this project has a small copy in src/hooks. On phones it is the real one.',
      },
    },
    {
      title: 'useNativeDriver',
      body: [
        'JavaScript runs on one thread and the phone draws on another. With useNativeDriver: true, the phone gets the whole animation first. Busy JavaScript can no longer stop it.',
        'It works for opacity and transform. It does not work for width, height, margin or top.',
      ],
      task: 'Press the button and watch both boxes when JavaScript gets busy.',
      Demo: NativeDriver,
      file: 'animated/native-driver.tsx',
    },
    {
      title: 'Spring and interpolate',
      body: [
        'Animated.spring uses physics instead of a duration, so it feels natural for touch.',
        'interpolate turns one range into another. Here 0 to 1 becomes 0 to 180 degrees.',
      ],
      code: `
const scale = useAnimatedValue(1);
const springTo = (toValue: number) =>
  Animated.spring(scale, { toValue, useNativeDriver: true }).start();

<Pressable onPressIn={() => springTo(0.96)} onPressOut={() => springTo(1)}>
  <Animated.View style={{ transform: [{ scale }] }}>

const rotate = open.interpolate({
  inputRange: [0, 1],
  outputRange: ['0deg', '180deg'],
});`,
      task: 'Change 0.9 to 0.5 in the file and save.',
      Demo: SpringDemo,
      file: 'animated/spring.tsx',
    },
    {
      title: 'Combine animations',
      body: [
        'sequence runs them one after another. parallel runs them together. stagger starts each one a little later. loop repeats until you stop it.',
      ],
      code: `
useEffect(() => {
  const anim = Animated.loop(Animated.sequence([fadeIn, fadeOut]));
  anim.start();
  return () => anim.stop();   // stop when leaving
}, []);`,
      task: 'Predict how the boxes move. Then play each one.',
      Demo: Combine,
      file: 'animated/combine.tsx',
    },
    {
      title: 'LayoutAnimation',
      body: [
        'This one does not animate a value. It animates the next layout change: whatever moves, grows, appears or disappears.',
        'Call configureNext right before you change the state.',
      ],
      code: `
function toggle() {
  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  setOpen((o) => !o);   // this change animates
}`,
      task: 'Open a question without a preset. Then try the three presets.',
      Demo: LayoutDemo,
      file: 'animated/layout-demo.tsx',
      note: {
        title: 'Old tutorials',
        text: 'They call setLayoutAnimationEnabledExperimental for Android. You do not need it any more.',
      },
    },
    {
      title: 'Respect Reduce Motion',
      body: [
        'Motion makes some people dizzy. They turn on Reduce Motion in the accessibility settings of the phone.',
        'Skip motion that only decorates. Make useful motion instant.',
      ],
      code: `
const reduceMotion = useReduceMotion();

Animated.timing(x, {
  toValue: 200,
  duration: reduceMotion ? 0 : 500,
  useNativeDriver: true,
}).start();`,
      task: 'Move the box. Then turn on Reduce Motion in your phone settings and come back.',
      Demo: ReduceMotionDemo,
      file: 'animated/reduce-motion.tsx',
      note: { title: 'The hook', text: 'useReduceMotion is in src/hooks/useReduceMotion.ts. Copy it to your own app.' },
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix before you open it.'],
      Demo: AnimatedMistakes,
      file: 'animated/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'Which style can use the native driver?',
      options: ['width', 'marginTop', 'opacity', 'height'],
      answer: 2,
      why: 'Only opacity and transform are safe. The others change the layout.',
    },
    {
      question: 'When do you call LayoutAnimation.configureNext?',
      options: ['Right before the state change', 'After the state change', 'Once when the app starts', 'In the styles'],
      answer: 0,
      why: 'It animates the next layout change.',
    },
    {
      question: 'The opacity value changes but the card does not fade. Why?',
      options: ['The duration is too short', 'The card is a plain View', 'JavaScript is busy', 'It needs a key'],
      answer: 1,
      why: 'Only Animated.View and the other Animated components read animated values.',
    },
    {
      question: 'What does Animated.stagger do?',
      options: ['Repeats forever', 'Runs all at once', 'Plays backwards', 'Starts each one a little after the last'],
      answer: 3,
      why: 'It is useful for lists where items come in one by one.',
    },
    {
      question: 'Reduce Motion is on. What do you do with a pulsing card?',
      options: ['Keep it', 'Make it pulse slower', 'Skip the pulse', 'Show an alert'],
      answer: 2,
      why: 'A pulse only decorates, so leave it out.',
    },
  ],
};
