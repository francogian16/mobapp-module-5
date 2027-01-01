import { Ordering } from '../shared/ordering';

export function Process() {
  return (
    <Ordering
      shuffled={[3, 0, 4, 2, 1]}
      steps={[
        ['Reproduce', 'Find the exact steps that make it happen every time.'],
        ['Read the error', 'The message, the file, the line.'],
        ['Isolate', 'Which screen, function or request?'],
        ['Inspect', 'Look at real values: logs, breakpoints, network.'],
        ['Fix and test', 'Change one thing. Repeat the steps.'],
      ]}
    />
  );
}
