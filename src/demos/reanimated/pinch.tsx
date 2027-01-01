import { StyleSheet, Text } from 'react-native';
import { GestureDetector, usePinchGesture, useSimultaneousGestures, useTapGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Caption, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';

export function PinchDemo() {
  const scale = useSharedValue(1);
  const start = useSharedValue(1);
  const pinch = usePinchGesture({
    onActivate: () => {
      start.value = scale.value;
    },
    onUpdate: (e) => {
      scale.value = Math.min(3, Math.max(0.5, start.value * e.scale));
    },
  });
  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onActivate: () => {
      scale.value = withTiming(scale.value === 1 ? 2 : 1);
    },
  });
  const both = useSimultaneousGestures(pinch, doubleTap);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <>
      <GestureDetector gesture={both}>
        <Stage style={styles.stage}>
          <Animated.View style={[styles.photo, style]}>
            <Text style={styles.text}>Photo</Text>
          </Animated.View>
        </Stage>
      </GestureDetector>
      <Caption>Pinch with two fingers on a phone. Double tap to zoom in and to reset.</Caption>
    </>
  );
}

const styles = StyleSheet.create({
  stage: { height: 260, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  photo: { width: 110, height: 80, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: colors.leaf },
  text: { fontSize: 16, fontWeight: '700', color: colors.code },
});
