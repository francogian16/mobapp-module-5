import { useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { Button, Caption, Toggle } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useAnimatedValue } from '@/hooks/useAnimatedValue';

export function WhyAnimate() {
  const [motion, setMotion] = useState(false);
  const [count, setCount] = useState(0);
  const pop = useAnimatedValue(1);

  const add = () => {
    setCount(count + 1);
    if (!motion) return;
    pop.setValue(1.5);
    Animated.spring(pop, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <>
      <Toggle label="Animate the badge" value={motion} onChange={setMotion} />
      <View style={styles.cart}>
        <Text style={styles.text}>Cart</Text>
        <Animated.View style={[styles.badge, { transform: [{ scale: pop }] }]}>
          <Text style={styles.count}>{count}</Text>
        </Animated.View>
      </View>
      <Button label="Add to cart" onPress={add} />
      <Caption>Look away from the badge and press. In which version do you notice the change?</Caption>
    </>
  );
}

const styles = StyleSheet.create({
  cart: { flexDirection: 'row', alignItems: 'center', gap: 16, minHeight: 64, paddingHorizontal: 16, borderRadius: 10, backgroundColor: colors.surface },
  text: { flex: 1, fontSize: 18, fontWeight: '700', color: colors.forest },
  badge: { minWidth: 32, height: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: colors.green },
  count: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
