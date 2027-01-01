import { Checklist } from '../shared/checklist';

export function GradedTask() {
  return (
    <Checklist
      id="graded-task"
      items={[
        ['The app has animations', 'Lessons 1 and 2. They respect Reduce Motion.'],
        ['The app has a gesture', 'Lesson 2. I tried it on a real phone.'],
        ['The data is still there offline', 'Lesson 3. I tested it in airplane mode.'],
        ['The APK installs on an Android phone', 'Lesson 5. It is an .apk, not an .aab.'],
        ['The code is on GitHub', 'With a README, and without .env or keys.'],
        ['No logs, breakpoints or placeholder text', 'Lessons 4 and 6.'],
      ]}
    />
  );
}
