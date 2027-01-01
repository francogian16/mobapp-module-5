import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Missing } from '@/components/missing';
import { Screen } from '@/components/screen';
import { Body, Button, Caption, Title } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';
import { lessons } from '@/content/lessons';
import { useProgress } from '@/context/progress';

export default function LessonOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { done } = useProgress();
  const number = lessons.findIndex((item) => item.id === id) + 1;
  const lesson = lessons[number - 1];
  if (!lesson) return <Missing what="Lesson" />;

  const open = (step: number) =>
    router.push({ pathname: '/lesson/[id]/[step]', params: { id, step: String(step + 1) } });
  const firstUnfinished = lesson.steps.findIndex((_, step) => !done[`${id}/${step}`]);

  return (
    <Screen>
      <Stack.Screen options={{ title: `Lesson ${number}` }} />
      <Title>{lesson.title}</Title>
      <Body>{lesson.goal}</Body>
      <Button
        label={firstUnfinished === -1 ? 'Review from the start' : `Go to step ${firstUnfinished + 1}`}
        onPress={() => open(Math.max(0, firstUnfinished))}
      />
      <View style={styles.list}>
        {lesson.steps.map((step, index) => {
          const isDone = !!done[`${id}/${index}`];
          return (
            <Pressable
              key={step.title}
              accessibilityRole="button"
              accessibilityLabel={`Step ${index + 1}, ${step.title}${isDone ? ', done' : ''}`}
              onPress={() => open(index)}
              style={[styles.row, index > 0 && styles.divider]}>
              <Ionicons
                name={isDone ? 'checkmark-circle' : 'ellipse-outline'}
                size={22}
                color={colors.green}
              />
              <Text style={styles.rowText}>{step.title}</Text>
            </Pressable>
          );
        })}
      </View>
      <Button
        label="Take the quiz"
        kind="secondary"
        onPress={() => router.push({ pathname: '/quiz/[id]', params: { id } })}
      />
      <Caption>Slides: {lesson.deck}</Caption>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  row: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  divider: { borderTopWidth: 1, borderTopColor: colors.chip },
  rowText: { flex: 1, fontSize: 16, lineHeight: 22, color: colors.text },
});
