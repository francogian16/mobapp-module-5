import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Caption } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useProgress } from '@/context/progress';

/** Saved boxes. They are for the student only and do not count as lesson progress. */
export function Checklist({ id, items }: { id: string; items: [title: string, how: string][] }) {
  const { done, setDone } = useProgress();
  return items.map(([title, how], i) => {
    const key = `${id}/${i}`;
    const checked = !!done[key];
    return (
      <Pressable
        key={key}
        accessibilityRole="checkbox"
        aria-checked={checked}
        onPress={() => setDone(key, !checked)}
        style={styles.row}>
        <Ionicons name={checked ? 'checkbox' : 'square-outline'} size={26} color={colors.green} />
        <View style={styles.text}>
          <Text style={styles.title}>{title}</Text>
          <Caption>{how}</Caption>
        </View>
      </Pressable>
    );
  });
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  text: { flex: 1 },
  title: { fontSize: 16, lineHeight: 22, fontWeight: '600', color: colors.text },
});
