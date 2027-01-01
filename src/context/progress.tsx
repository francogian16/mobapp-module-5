/**
 * Remembers finished steps, quiz scores and exercise checklists on the device.
 * This is the pattern from Module 4: a context, a provider and a useProgress hook.
 * AsyncStorage is fine here, because progress is not a secret (Module 4).
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'module-5-progress';

type Saved = {
  /** Keys such as "core/3" (lesson/step) or "exercise-card/0" (exercise/check). */
  done: Record<string, boolean>;
  /** Best quiz score per lesson id. */
  quiz: Record<string, number>;
};

type Progress = Saved & {
  setDone: (key: string, value: boolean) => void;
  saveQuiz: (lessonId: string, score: number) => void;
  reset: () => void;
};

const empty: Saved = { done: {}, quiz: {} };
const ProgressContext = createContext<Progress | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(empty);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((json) => {
        if (json) setSaved({ ...empty, ...JSON.parse(json) });
      })
      .catch((error) => console.warn('Could not load progress', error))
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    // Saving before the first load would overwrite the stored progress.
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(saved)).catch((error) =>
      console.warn('Could not save progress', error),
    );
  }, [saved, loaded]);

  const value: Progress = {
    ...saved,
    setDone: (key, isDone) =>
      setSaved((old) => ({ ...old, done: { ...old.done, [key]: isDone } })),
    saveQuiz: (lessonId, score) =>
      setSaved((old) => ({
        ...old,
        quiz: { ...old.quiz, [lessonId]: Math.max(score, old.quiz[lessonId] ?? 0) },
      })),
    reset: () => setSaved(empty),
  };

  // Wait for storage so no screen changes progress that is about to be replaced.
  if (!loaded) return null;
  return <ProgressContext value={value}>{children}</ProgressContext>;
}

export function useProgress() {
  const progress = use(ProgressContext);
  if (!progress) throw new Error('useProgress must be used inside ProgressProvider');
  return progress;
}
