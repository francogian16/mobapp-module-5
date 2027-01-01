import { animated } from './animated';
import { build } from './build';
import { debugging } from './debugging';
import { offline } from './offline';
import { publishing } from './publishing';
import { reanimated } from './reanimated';
import type { Lesson } from './types';

export const lessons: Lesson[] = [animated, reanimated, offline, debugging, build, publishing];
