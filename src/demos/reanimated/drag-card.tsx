import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { Caption, Options, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';

const releases = ['Spring back', 'Snap to a side', 'Stay'] as const;
type Release = (typeof releases)[number];

export function DragDemo() {
  const [release, setRelease] = useState<Release>('Spring back');
  return (
    <>
      <Options label="When the finger lifts" options={releases} value={release} onChange={setRelease} />
      <Stage>
        {/* The key starts a new card in the middle when you switch. */}
        <DraggableCard key={release} release={release} />
      </Stage>
      <Caption>Drag the card left and right.</Caption>
    </>
  );
}

function DraggableCard({ release }: { release: Release }) {
  const x = useSharedValue(0);
  const start = useSharedValue(0);
  const pan = usePanGesture({
    onActivate: () => {
      start.value = x.value;
    },
    onUpdate: (e) => {
      x.value = start.value + e.translationX;
    },
    onDeactivate: () => {
      if (release === 'Spring back') x.value = withSpring(0);
      if (release === 'Snap to a side') x.value = withSpring(x.value > 0 ? 90 : -90);
    },
  });
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, style]}>
        <Text style={styles.text}>Drag me</Text>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: { alignSelf: 'center', width: 120, height: 90, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: colors.green },
  text: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
