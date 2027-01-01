import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { Caption, Stage, Toggle } from '@/components/ui';
import { colors } from '@/constants/theme';
import { blockJs } from '@/lib/block-js';

export function BusyDrag() {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => blockJs(250), 300);
    return () => clearInterval(timer);
  }, [busy]);
  return (
    <>
      <Toggle label="Keep JavaScript busy" value={busy} onChange={setBusy} />
      <Stage style={{ gap: 12 }}>
        <OnUiThread />
        <OnJsThread />
      </Stage>
      {Platform.OS === 'web' && <Caption>The browser has one thread, so both cards stutter. Use a phone.</Caption>}
    </>
  );
}

/** The finger moves the card without asking JavaScript. */
function OnUiThread() {
  const x = useSharedValue(0);
  const pan = usePanGesture({
    onUpdate: (e) => {
      x.value = e.translationX;
    },
    onDeactivate: () => {
      x.value = withSpring(0);
    },
  });
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, style]}>
        <Text style={styles.text}>UI thread: drag me</Text>
      </Animated.View>
    </GestureDetector>
  );
}

/** Every movement waits for JavaScript and a React render. */
function OnJsThread() {
  const [x, setX] = useState(0);
  const pan = usePanGesture({
    runOnJS: true,
    onUpdate: (e) => setX(e.translationX),
    onDeactivate: () => setX(0),
  });
  return (
    <GestureDetector gesture={pan}>
      <View style={[styles.card, styles.js, { transform: [{ translateX: x }] }]}>
        <Text style={styles.text}>JavaScript: drag me</Text>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 64, width: 190, justifyContent: 'center', padding: 12, borderRadius: 10, backgroundColor: colors.green },
  js: { backgroundColor: colors.danger },
  text: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
