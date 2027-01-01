import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/screen';
import { Body, Button, Caption, Heading, Title } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';
import { useProgress } from '@/context/progress';
import { exercises } from '@/exercises';

export default function ExercisesTab() {
  const router = useRouter();
  const { done } = useProgress();
  return (
    <Screen>
      <Title>Your turn to code</Title>
      <Body>
        Each exercise is a file in src/exercises. Open it in your editor, follow the TODOs and save.
        Then run its check in the terminal to see if it works.
      </Body>
      {exercises.map((exercise, index) => {
        const checked = exercise.checks.filter((_, i) => done[`${exercise.id}/${i}`]).length;
        return (
          <View key={exercise.id} style={styles.item}>
            <Heading>
              {index + 1}. {exercise.title}
            </Heading>
            <Body>{exercise.goal}</Body>
            <Caption>
              {checked} of {exercise.checks.length} checks done
            </Caption>
            <Button
              label={`Open exercise ${index + 1}`}
              kind="secondary"
              onPress={() =>
                router.push({ pathname: '/exercise/[id]', params: { id: exercise.id } })
              }
            />
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  item: {
    gap: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
