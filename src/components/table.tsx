import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

/** Two columns: a short name and what it means. */
export function Table({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <View>
      {rows.map(([name, value]) => (
        <View key={name} style={styles.row}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, paddingVertical: 10, borderTopWidth: 1, borderTopColor: colors.border },
  name: { width: 110, fontSize: 15, lineHeight: 21, color: colors.muted },
  value: { flex: 1, fontSize: 15, lineHeight: 21, fontWeight: '600', color: colors.forest },
});
