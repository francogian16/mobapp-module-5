/** One way to solve exercise 2. */
import { StyleSheet, Text } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

/** Further left than this deletes the row. */
const DELETE_AT = -120;

type Props = { title: string; onDelete: () => void };

export function SwipeRow({ title, onDelete }: Props) {
  const x = useSharedValue(0);

  const pan = usePanGesture({
    testID: 'swipe', // the automatic check uses this
    // Start only for a sideways swipe, so the list can still scroll.
    activeOffsetX: [-10, 10],
    onUpdate: (e) => {
      x.value = Math.min(0, e.translationX);
    },
    onDeactivate: () => {
      if (x.value < DELETE_AT) scheduleOnRN(onDelete);
      else x.value = withSpring(0);
    },
  });

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        testID="row"
        style={[styles.row, style]}
        // A swipe is hard for some people, so a screen reader gets a delete action too.
        accessible
        accessibilityActions={[{ name: 'delete', label: 'Delete' }]}
        onAccessibilityAction={onDelete}>
        <Text style={styles.title}>{title}</Text>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 60, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 10, backgroundColor: '#D8F3DC' },
  title: { fontSize: 16, color: '#1A2E24' },
});
