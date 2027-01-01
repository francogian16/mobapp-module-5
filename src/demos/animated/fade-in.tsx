import { useEffect, useState, type ReactNode } from 'react';
import { Animated } from 'react-native';

import { Body, Button, Stage, Stepper } from '@/components/ui';
import { useAnimatedValue } from '@/hooks/useAnimatedValue';

function FadeIn({ duration, children }: { duration: number; children: ReactNode }) {
  const opacity = useAnimatedValue(0);
  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration, useNativeDriver: true }).start();
  }, [opacity, duration]);
  return <Animated.View style={{ opacity }}>{children}</Animated.View>;
}

export function FadeInDemo() {
  const [duration, setDuration] = useState(300);
  const [run, setRun] = useState(0);
  return (
    <>
      <Stepper label="duration, ms" value={duration} onChange={setDuration} min={100} max={2500} step={200} />
      <Stage>
        {/* A new key mounts the card again, so the effect runs again. */}
        <FadeIn key={run} duration={duration}>
          <Body>Your order is ready.</Body>
        </FadeIn>
      </Stage>
      <Button label="Play again" onPress={() => setRun(run + 1)} />
    </>
  );
}
