import { useState } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';

import { Body, Button, Caption, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useAnimatedValue } from '@/hooks/useAnimatedValue';
import { blockJs } from '@/lib/block-js';

export function NativeDriver() {
  const native = useAnimatedValue(0);
  const js = useAnimatedValue(0);
  const [running, setRunning] = useState(false);

  const start = () => {
    setRunning(true);
    native.setValue(0);
    js.setValue(0);
    Animated.parallel([
      Animated.timing(native, { toValue: 200, duration: 2400, useNativeDriver: true }),
      Animated.timing(js, { toValue: 200, duration: 2400, useNativeDriver: false }),
    ]).start(() => setRunning(false));
    // Halfway, JavaScript is busy for more than a second.
    setTimeout(() => blockJs(1200), 500);
  };

  return (
    <>
      <Stage style={{ gap: 8 }}>
        <Body>useNativeDriver: true</Body>
        <Animated.View style={[styles.box, { transform: [{ translateX: native }] }]} />
        <Body>useNativeDriver: false</Body>
        <Animated.View style={[styles.box, styles.js, { transform: [{ translateX: js }] }]} />
        <View />
      </Stage>
      <Button label={running ? 'Running...' : 'Move both, then block JavaScript'} disabled={running} onPress={start} />
      {Platform.OS === 'web' && <Caption>The browser has no native driver, so both boxes freeze. Use a phone to see the difference.</Caption>}
    </>
  );
}

const styles = StyleSheet.create({
  box: { width: 40, height: 40, borderRadius: 8, backgroundColor: colors.green },
  js: { backgroundColor: colors.danger },
});
