import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Button, Code, Options, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';

const code = {
  Shake: `x.value = withSequence(\n  withTiming(-10, { duration: 60 }),\n  withTiming(10, { duration: 60 }),\n  withTiming(-10, { duration: 60 }),\n  withTiming(0, { duration: 60 }),\n);`,
  Pulse: `scale.value = withRepeat(\n  withTiming(1.1, { duration: 500 }),\n  6,      // times. -1 is forever\n  true,   // and back\n);`,
  Delay: `x.value = withDelay(500, withSpring(60));`,
};
type Effect = keyof typeof code;

export function AnimationFunctions() {
  const [effect, setEffect] = useState<Effect>('Shake');
  const x = useSharedValue(0);
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { scale: scale.value }] }));

  const reset = () => {
    cancelAnimation(x);
    cancelAnimation(scale);
    x.value = 0;
    scale.value = 1;
  };
  const play = () => {
    reset();
    const quick = { duration: 60 };
    if (effect === 'Shake') {
      x.value = withSequence(withTiming(-10, quick), withTiming(10, quick), withTiming(-10, quick), withTiming(0, quick));
    }
    if (effect === 'Pulse') scale.value = withRepeat(withTiming(1.1, { duration: 500 }), 6, true);
    if (effect === 'Delay') x.value = withDelay(500, withSpring(60));
  };

  return (
    <>
      <Options
        label="Effect"
        options={Object.keys(code) as Effect[]}
        value={effect}
        onChange={(next) => {
          reset();
          setEffect(next);
        }}
      />
      <Code>{code[effect]}</Code>
      <Stage>
        <Animated.View style={[styles.field, style]}>
          <Text style={styles.text}>Wrong password</Text>
        </Animated.View>
      </Stage>
      <Button label="Play" onPress={play} />
    </>
  );
}

const styles = StyleSheet.create({
  field: { alignSelf: 'flex-start', padding: 16, marginLeft: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.danger },
  text: { fontSize: 16, color: colors.danger },
});
