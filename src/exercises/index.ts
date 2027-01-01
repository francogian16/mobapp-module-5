import type { ComponentType } from 'react';

import {
  BuildTarget,
  DbTarget,
  FaqTarget,
  ListingTarget,
  MyBuild,
  MyDb,
  MyFaq,
  MyListing,
  MyOrders,
  MySwipe,
  OrdersTarget,
  SwipeTarget,
} from './previews';

export type Exercise = {
  id: string;
  title: string;
  goal: string;
  /** Files to edit, from the project folder. */
  files: string[];
  /** Runs only this exercise's automatic check. */
  command: string;
  Mine: ComponentType;
  Target: ComponentType;
  hints: string[];
  /** What students confirm about their own version. */
  checks: string[];
};

export const exercises: Exercise[] = [
  {
    id: 'exercise-faq',
    title: 'FAQ card',
    goal: 'Fade a card in, animate its answer, and respect Reduce Motion.',
    files: ['src/exercises/01-faq-card.tsx'],
    command: 'npm run check -- 01',
    Mine: MyFaq,
    Target: FaqTarget,
    hints: [
      'const opacity = useAnimatedValue(0); goes next to the other hooks.',
      'Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }).start();',
      'duration: reduceMotion ? 0 : 300',
      'if (!reduceMotion) LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut); goes before setOpen.',
    ],
    checks: [
      'The cards fade in',
      'On a phone, the answer opens smoothly',
      'With Reduce Motion on, nothing moves and everything still works',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-swipe',
    title: 'Swipe to delete',
    goal: 'Connect a pan gesture to a row, and decide what happens when the finger lifts.',
    files: ['src/exercises/02-swipe-row.tsx'],
    command: 'npm run check -- 02',
    Mine: MySwipe,
    Target: SwipeTarget,
    hints: [
      'x.value = Math.min(0, e.translationX);',
      'transform: [{ translateX: x.value }]',
      'In onDeactivate: if (x.value < DELETE_AT) ... else ...',
      'scheduleOnRN(onDelete) calls a normal function from the UI thread. x.value = withSpring(0) brings the row back.',
    ],
    checks: [
      'The row follows my finger to the left, and not to the right',
      'A short swipe springs back',
      'A long swipe deletes only that row, also on a phone',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-db',
    title: 'Expenses database',
    goal: 'Write a migration, safe SQL and a saved setting.',
    files: ['src/exercises/03-expenses-db.ts'],
    command: 'npm run check -- 03',
    Mine: MyDb,
    Target: DbTarget,
    hints: [
      "Step 2 is a new if (version < 2) block with ALTER TABLE expenses ADD COLUMN category TEXT NOT NULL DEFAULT 'Other'. Then version = 2.",
      "db.runAsync('INSERT INTO expenses (label, amount, category) VALUES (?, ?, ?)', label, amount, category)",
      'ORDER BY id DESC, or ORDER BY amount DESC',
      'SELECT COALESCE(SUM(amount), 0) AS total FROM expenses WHERE category = ?',
      "const saved = await AsyncStorage.getItem(SORT_KEY); Then compare it with 'newest' and 'highest'.",
    ],
    checks: [
      "I can save Mom's gift",
      'The total counts only Food',
      'Delete removes one row',
      'The sort is the same after I close the app',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-debug',
    title: 'Fix a broken screen',
    goal: 'Find four bugs with the red screen and DevTools, one at a time.',
    files: ['src/exercises/04-broken-screen.tsx'],
    command: 'npm run check -- 04',
    Mine: MyOrders,
    Target: OrdersTarget,
    hints: [
      'The first error says that something is undefined. What is orders before the data arrives? What is orders[0] when the list is empty?',
      'The total must be PHP 210. Put a breakpoint inside the for loop.',
      'Choose "An error" in the preview. loadOrders gives { data, error }. Who reads error?',
      'Press Help and look at the help state in the Components panel. Does it change?',
    ],
    checks: [
      'I wrote down the cause of each bug before I fixed it',
      'The screen works with two orders, no orders and an error',
      'I left no logs and no debugger; in the file',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-build',
    title: 'Build settings',
    goal: 'Fix app.json and eas.json so that the preview build is an APK.',
    files: ['src/exercises/05-build/app.json', 'src/exercises/05-build/eas.json'],
    command: 'npm run check -- 05',
    Mine: MyBuild,
    Target: BuildTarget,
    hints: [
      'A package name has lowercase parts with dots, such as com. + your surname + . + the name of the app.',
      'The preview profile needs distribution, environment and android.buildType.',
      'Production goes to Google Play. Which file does Google Play need?',
    ],
    checks: [
      'The package name is mine',
      'I can say what each line of the preview profile does',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-listing',
    title: 'Store listing',
    goal: 'Rewrite a listing so that a reviewer can approve it.',
    files: ['src/exercises/06-store-listing.ts'],
    command: 'npm run check -- 06',
    Mine: MyListing,
    Target: ListingTarget,
    hints: [
      'Cut words before you cut meaning. "An application that lets you" can go.',
      'A good permission text starts with "Used to".',
      'In the review notes, name a demo account. Type its password in the store console, not in your code.',
    ],
    checks: [
      'Every text describes what the app really does',
      'The permission text says what the camera is for',
      'The automatic check passes',
    ],
  },
];
