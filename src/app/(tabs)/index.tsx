import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { Body, Caption, Title } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';
import { lessons } from '@/content/lessons';
import { useProgress } from '@/context/progress';

export default function LessonsTab() {
  const { done } = useProgress();
  return (
    <Screen>
      <Title>Polish it and ship it</Title>
      <Body>
        Six lessons. Change the live demos, read the code behind them, then write your own in the
        Exercises tab.
      </Body>
      {lessons.map((lesson, index) => {
        const finished = lesson.steps.filter((_, step) => done[`${lesson.id}/${step}`]).length;
        return (
          <Link
            key={lesson.id}
            href={{ pathname: '/lesson/[id]', params: { id: lesson.id } }}
            asChild>
            <Pressable accessibilityRole="button" style={styles.card}>
              <Text style={styles.number}>{index + 1}</Text>
              <View style={styles.text}>
                <Text style={styles.title}>{lesson.title}</Text>
                <Caption>{lesson.summary}</Caption>
                <Caption style={styles.progress}>
                  {finished} of {lesson.steps.length} steps done
                </Caption>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.green} />
            </Pressable>
          </Link>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  number: { minWidth: 24, fontSize: 30, fontWeight: '700', color: colors.green, textAlign: 'center' },
  text: { flex: 1, gap: spacing.xs },
  title: { fontSize: 18, lineHeight: 24, fontWeight: '700', color: colors.forest },
  progress: { fontWeight: '600', color: colors.green },
});
