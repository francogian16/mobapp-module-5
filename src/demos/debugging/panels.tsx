import { Facts } from '../shared/facts';

export function Panels() {
  return (
    <Facts
      label="Panel"
      facts={{
        Console: [['Use it to', 'See logs and run code in the app'], ['Try it', 'Type 1 + 1 and press Enter']],
        Sources: [['Use it to', 'Pause on a line and read the variables'], ['Try it', 'Press Ctrl+P or Cmd+P and type breakpoint']],
        Network: [['Use it to', 'Read the status and body of each request'], ['Try it', 'Open it, then do step 8 of this lesson']],
        Memory: [['Use it to', 'Find memory that is never freed'], ['Try it', 'Take a heap snapshot']],
        Components: [['Use it to', 'Read the props and state of a component'], ['Try it', 'Select one and look at the phone']],
        Profiler: [['Use it to', 'Find slow renders'], ['Try it', 'Record step 7 of this lesson']],
      }}
    />
  );
}
