import { useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { Caption, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useAnimatedValue } from '@/hooks/useAnimatedValue';

export function SpringDemo() {
  return (
    <Stage style={{ gap: 12 }}>
      <ShrinkButton />
      <Chevron />
      <Caption>Hold the button down, then let go. Tap the arrow to flip it.</Caption>
    </Stage>
  );
}

function ShrinkButton() {
  const scale = useAnimatedValue(1);
  const springTo = (toValue: number) => Animated.spring(scale, { toValue, useNativeDriver: true }).start();
  return (
    <Pressable accessibilityRole="button" onPressIn={() => springTo(0.9)} onPressOut={() => springTo(1)}>
      <Animated.View style={[styles.button, { transform: [{ scale }] }]}>
        <Text style={styles.label}>Press and hold</Text>
      </Animated.View>
    </Pressable>
  );
}

function Chevron() {
  const [open, setOpen] = useState(false);
  const turn = useAnimatedValue(0);
  const rotate = turn.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const flip = () => {
    setOpen(!open);
    Animated.timing(turn, { toValue: open ? 0 : 1, duration: 250, useNativeDriver: true }).start();
  };
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Flip the arrow" aria-expanded={open} onPress={flip} style={styles.flip}>
      <Animated.View style={{ transform: [{ rotate }] }}>
        <View style={styles.arrow} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: colors.forest },
  label: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  flip: { alignSelf: 'center', width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
  // A triangle made of borders.
  arrow: { borderLeftWidth: 14, borderRightWidth: 14, borderTopWidth: 18, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: colors.green },
});
