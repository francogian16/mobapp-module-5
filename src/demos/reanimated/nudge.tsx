import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';

import { Button, Options, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';

const ways = ['No animation', 'withTiming', 'withSpring'] as const;

export function Nudge() {
  const [way, setWay] = useState<(typeof ways)[number]>('No animation');
  const offset = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));
  const move = () => {
    const to = offset.value === 0 ? 200 : 0;
    offset.value = way === 'withSpring' ? withSpring(to) : way === 'withTiming' ? withTiming(to) : to;
  };
  return (
    <>
      <Options label="offset.value =" options={ways} value={way} onChange={setWay} />
      <Stage>
        <Animated.View style={[styles.box, animatedStyle]} />
      </Stage>
      <Button label="Move" onPress={move} />
    </>
  );
}

const styles = StyleSheet.create({ box: { width: 48, height: 48, borderRadius: 8, backgroundColor: colors.green } });
