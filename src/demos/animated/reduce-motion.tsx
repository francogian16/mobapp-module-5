import { useEffect, useState } from 'react';
import { Animated, StyleSheet } from 'react-native';

import { Body, Button, Stage, Toggle } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useAnimatedValue } from '@/hooks/useAnimatedValue';
import { useReduceMotion } from '@/hooks/useReduceMotion';

export function ReduceMotionDemo() {
  const fromPhone = useReduceMotion();
  const [pretend, setPretend] = useState(false);
  const reduce = fromPhone || pretend;
  const [right, setRight] = useState(false);
  const x = useAnimatedValue(0);

  useEffect(() => {
    // The box still arrives. It just does not travel.
    Animated.timing(x, { toValue: right ? 200 : 0, duration: reduce ? 0 : 500, useNativeDriver: true }).start();
  }, [right, reduce, x]);

  return (
    <>
      <Body>Reduce Motion on this phone: {fromPhone ? 'on' : 'off'}</Body>
      <Toggle label="Pretend it is on" value={pretend} onChange={setPretend} />
      <Stage>
        <Animated.View style={[styles.box, { transform: [{ translateX: x }] }]} />
      </Stage>
      <Button label="Move" onPress={() => setRight(!right)} />
    </>
  );
}

const styles = StyleSheet.create({ box: { width: 40, height: 40, borderRadius: 8, backgroundColor: colors.green } });
