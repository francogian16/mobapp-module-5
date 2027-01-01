/** One way to solve exercise 1. */
import { useEffect, useState } from 'react';
import { Animated, LayoutAnimation, Pressable, StyleSheet, Text } from 'react-native';

import { useAnimatedValue } from '@/hooks/useAnimatedValue';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type Props = { question: string; answer: string };

export function FaqCard({ question, answer }: Props) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReduceMotion();

  const opacity = useAnimatedValue(0);

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: reduceMotion ? 0 : 300,
      useNativeDriver: true,
    }).start();
  }, [opacity, reduceMotion]);

  function toggle() {
    if (!reduceMotion) LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen(!open);
  }

  return (
    <Animated.View style={[styles.card, { opacity }]}>
      <Pressable accessibilityRole="button" aria-expanded={open} onPress={toggle} style={styles.question}>
        <Text style={styles.title}>{question}</Text>
      </Pressable>
      {open && <Text style={styles.answer}>{answer}</Text>}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, overflow: 'hidden', backgroundColor: '#D8F3DC' },
  question: { minHeight: 48, justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: 'bold', color: '#1A4731' },
  answer: { fontSize: 16, lineHeight: 24, color: '#1A2E24' },
});
