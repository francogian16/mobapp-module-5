import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Missing } from '@/components/missing';
import { Screen } from '@/components/screen';
import { Body, Button, Caption, Result, Title } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';
import { lessons } from '@/content/lessons';
import { useProgress } from '@/context/progress';

export default function Quiz() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { saveQuiz } = useProgress();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const lesson = lessons.find((item) => item.id === id);
  if (!lesson) return <Missing what="Quiz" />;

  const total = lesson.quiz.length;
  const header = <Stack.Screen options={{ title: 'Quiz' }} />;

  if (index >= total) {
    return (
      <Screen>
        {header}
        <Title>
          {score} of {total} correct
        </Title>
        <Body>
          {score === total
            ? 'All correct. Use what you learned in the Exercises tab.'
            : 'Go back to the steps you were unsure about, then try again.'}
        </Body>
        <Button label="Go to exercises" onPress={() => router.dismissTo('/exercises')} />
        <Button
          label="Try the quiz again"
          kind="secondary"
          onPress={() => {
            setIndex(0);
            setScore(0);
          }}
        />
      </Screen>
    );
  }

  const question = lesson.quiz[index];
  const answered = picked !== null;

  const pick = (option: number) => {
    setPicked(option);
    if (option === question.answer) setScore(score + 1);
  };

  const next = () => {
    if (index === total - 1) saveQuiz(lesson.id, score);
    setPicked(null);
    setIndex(index + 1);
  };

  return (
    <Screen>
      {header}
      <Caption>
        Question {index + 1} of {total}
      </Caption>
      <Title>{question.question}</Title>
      <View style={styles.options}>
        {question.options.map((option, i) => {
          const right = answered && i === question.answer;
          const wrong = answered && i === picked && !right;
          return (
            <Pressable
              key={option}
              accessibilityRole="button"
              aria-disabled={answered}
              aria-selected={i === picked}
              disabled={answered}
              onPress={() => pick(i)}
              style={[styles.option, right && styles.right, wrong && styles.wrong]}>
              <Text style={styles.optionText}>{option}</Text>
              {right && <Text style={styles.tag}>Correct</Text>}
              {wrong && <Text style={[styles.tag, { color: colors.danger }]}>Your answer</Text>}
            </Pressable>
          );
        })}
      </View>
      {answered && (
        <>
          <Result ok={picked === question.answer}>{question.why}</Result>
          <Button label={index === total - 1 ? 'See my score' : 'Next question'} onPress={next} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  options: { gap: spacing.sm },
  option: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: 14,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  right: { borderColor: colors.green, backgroundColor: colors.mint },
  wrong: { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
  optionText: { flex: 1, fontSize: 16, lineHeight: 22, color: colors.text },
  tag: { fontSize: 14, fontWeight: '700', color: colors.forest },
});
