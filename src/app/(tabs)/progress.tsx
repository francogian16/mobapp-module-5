import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ProgressBar } from '@/components/progress-bar';
import { Screen } from '@/components/screen';
import { Body, Button, Caption, Heading, Title } from '@/components/ui';
import { spacing } from '@/constants/theme';
import { lessons } from '@/content/lessons';
import { useProgress } from '@/context/progress';
import { exercises } from '@/exercises';

export default function ProgressTab() {
  const { done, quiz, reset } = useProgress();
  const [confirming, setConfirming] = useState(false);

  return (
    <Screen>
      <Title>Your progress</Title>
      <Body>Saved on this device only.</Body>

      <Title style={styles.section}>Lessons</Title>
      <Caption>A step counts when you tap Next step at the bottom of it.</Caption>
      {lessons.map((lesson) => {
        const finished = lesson.steps.filter((_, step) => done[`${lesson.id}/${step}`]).length;
        const score = quiz[lesson.id];
        return (
          <View key={lesson.id} style={styles.item}>
            <Heading>{lesson.title}</Heading>
            <ProgressBar value={finished} max={lesson.steps.length} label={`${lesson.title} steps`} />
            <Caption>
              {finished} of {lesson.steps.length} steps.{' '}
              {score === undefined
                ? 'Quiz not taken yet.'
                : `Best quiz score: ${score} of ${lesson.quiz.length}.`}
            </Caption>
          </View>
        );
      })}

      <Title style={styles.section}>Exercises</Title>
      <Caption>These count the boxes you tick under Check your work.</Caption>
      {exercises.map((exercise) => {
        const checked = exercise.checks.filter((_, i) => done[`${exercise.id}/${i}`]).length;
        return (
          <View key={exercise.id} style={styles.item}>
            <Heading>{exercise.title}</Heading>
            <ProgressBar value={checked} max={exercise.checks.length} label={`${exercise.title} checks`} />
            <Caption>
              {checked} of {exercise.checks.length} checks done
            </Caption>
          </View>
        );
      })}

      {confirming ? (
        <View style={styles.item}>
          <Body>Erase all steps, scores and checklists on this device?</Body>
          <Button
            label="Erase my progress"
            onPress={() => {
              reset();
              setConfirming(false);
            }}
          />
          <Button label="Keep it" kind="secondary" onPress={() => setConfirming(false)} />
        </View>
      ) : (
        <Button label="Start over" kind="secondary" onPress={() => setConfirming(true)} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontSize: 22, lineHeight: 28, marginTop: spacing.sm },
  item: { gap: spacing.sm, paddingVertical: spacing.sm },
});
