import type { ComponentType } from 'react';

export type Step = {
  title: string;
  /** One string per paragraph. */
  body: string[];
  code?: string;
  /** What to do with the demo. */
  task?: string;
  Demo?: ComponentType;
  /** Path of the demo inside src/demos, shown so students can open it. */
  file?: string;
  note?: { title: string; text: string };
};

export type Question = {
  question: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
  why: string;
};

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  goal: string;
  deck: string;
  steps: Step[];
  quiz: Question[];
};
