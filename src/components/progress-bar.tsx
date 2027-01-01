import { StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';

type Props = { value: number; max: number; label: string };

/** Two flex children share the width: a real use of flex ratios (Module 2). */
export function ProgressBar({ value, max, label }: Props) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max, now: value }}
      style={styles.track}>
      <View style={{ flex: value, backgroundColor: colors.green }} />
      <View style={{ flex: max - value }} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    flexDirection: 'row',
    backgroundColor: colors.border,
  },
});
