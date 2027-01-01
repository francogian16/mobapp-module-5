import { Fixes } from '../shared/fixes';

export function DebuggingMistakes() {
  return (
    <Fixes
      items={[
        ['You change code until the bug goes away', 'Reproduce, read, isolate, inspect, then fix one thing.'],
        ['You read only the last line of the red screen', 'Read the first line, then the file and the line number.'],
        ['You guess that the request failed', 'Look at the status and the body in Network.'],
        ['The console is full of values without names', 'Use console.log({ name }), or pause at a breakpoint.'],
        ['debugger; is still in the code you submit', 'Remove it, and remove your logs too.'],
        ['A log prints the session', 'Never log tokens or passwords.'],
        ['A new package is "not found"', 'Restart with npx expo start --clear.'],
      ]}
    />
  );
}
