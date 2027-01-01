/**
 * EXERCISE 1: An FAQ card that moves (Lesson 1)
 * The card works, but nothing moves. Follow the TODOs, save, and look at the
 * preview in the app. Use a phone: the browser does not animate layout changes.
 * Check your work in the terminal: npm run check -- 01
 */
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useReduceMotion } from '@/hooks/useReduceMotion';
// TODO 1: import Animated and LayoutAnimation from 'react-native',
//         useEffect from 'react', and useAnimatedValue from '@/hooks/useAnimatedValue'.

type Props = { question: string; answer: string };

export function FaqCard({ question, answer }: Props) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReduceMotion();

  // TODO 2: fade the card in when it appears. Start an opacity value at 0 and move it
  //         to 1 in an effect, with Animated.timing, 300 ms and the native driver.

  // TODO 3: when reduceMotion is true, use a duration of 0.

  function toggle() {
    // TODO 4: animate the next layout change, but not when reduceMotion is true.
    setOpen(!open);
  }

  // TODO 5: make this an Animated.View and give it the opacity.
  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" aria-expanded={open} onPress={toggle} style={styles.question}>
        <Text style={styles.title}>{question}</Text>
      </Pressable>
      {open && <Text style={styles.answer}>{answer}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, overflow: 'hidden', backgroundColor: '#D8F3DC' },
  question: { minHeight: 48, justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: 'bold', color: '#1A4731' },
  answer: { fontSize: 16, lineHeight: 24, color: '#1A2E24' },
});
