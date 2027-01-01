import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet } from 'react-native';

import { Button, Options, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useAnimatedValue } from '@/hooks/useAnimatedValue';

const ways = ['sequence', 'parallel', 'stagger', 'loop'] as const;
type Way = (typeof ways)[number];

export function Combine() {
  const [way, setWay] = useState<Way>('sequence');
  const a = useAnimatedValue(0);
  const b = useAnimatedValue(0);
  const c = useAnimatedValue(0);
  const running = useRef<Animated.CompositeAnimation>(null);

  // A loop never ends by itself, so stop it when this step closes.
  useEffect(() => () => running.current?.stop(), []);

  const play = () => {
    running.current?.stop();
    [a, b, c].forEach((value) => value.setValue(0));
    const move = (value: Animated.Value) =>
      Animated.timing(value, { toValue: 1, duration: 500, useNativeDriver: true });
    const all = [move(a), move(b), move(c)];
    running.current = {
      sequence: () => Animated.sequence(all),
      parallel: () => Animated.parallel(all),
      stagger: () => Animated.stagger(150, all),
      loop: () => Animated.loop(Animated.sequence(all)),
    }[way]();
    running.current.start();
  };

  return (
    <>
      <Options
        label="Combine with"
        options={ways}
        value={way}
        onChange={(next) => {
          running.current?.stop();
          setWay(next);
        }}
      />
      <Stage style={{ gap: 8 }}>
        {[a, b, c].map((value, i) => (
          <Animated.View
            key={i}
            style={[
              styles.box,
              { transform: [{ translateX: value.interpolate({ inputRange: [0, 1], outputRange: [0, 200] }) }] },
            ]}
          />
        ))}
      </Stage>
      <Button label={`Play ${way}`} onPress={play} />
      {way === 'loop' && <Button label="Stop the loop" kind="secondary" onPress={() => running.current?.stop()} />}
    </>
  );
}

const styles = StyleSheet.create({ box: { width: 32, height: 32, borderRadius: 6, backgroundColor: colors.green } });
