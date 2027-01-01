/**
 * EXERCISE 2: Swipe to delete (Lesson 2)
 * The row shows a task, but it does not move yet. Follow the TODOs, save, and
 * look at the preview in the app.
 * Check your work in the terminal: npm run check -- 02
 */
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
      // TODO 1: move the row with the finger, but only to the left.
      //         Math.min(0, e.translationX) is never more than 0.
    },
    onDeactivate: () => {
      // TODO 2: if the row is further left than DELETE_AT, call onDelete.
      //         This code runs on the UI thread, so use scheduleOnRN(onDelete).
      // TODO 3: if not, bring the row back to 0 with a spring.
    },
  });

  const style = useAnimatedStyle(() => ({
    // TODO 4: move the row with transform and translateX.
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
