import { BreakpointDemo } from '@/demos/debugging/breakpoint';
import { ConsoleDemo } from '@/demos/debugging/console-demo';
import { Crashes } from '@/demos/debugging/crashes';
import { EmptyList } from '@/demos/debugging/empty-list';
import { DebuggingMistakes } from '@/demos/debugging/mistakes';
import { NetworkDemo } from '@/demos/debugging/network-demo';
import { Panels } from '@/demos/debugging/panels';
import { Process } from '@/demos/debugging/process';
import { SlowListDemo } from '@/demos/debugging/slow-list';
import { WhichDebugTool } from '@/demos/debugging/which-tool';
import type { Lesson } from './types';

export const debugging: Lesson = {
  id: 'debugging',
  title: 'Debugging',
  summary: 'Look at real values instead of guessing',
  goal: 'Find the cause of a bug with the red screen and React Native DevTools.',
  deck: 'Debugging_with_React_Native_DevTools.pptx',
  steps: [
    {
      title: 'Work in a loop',
      body: [
        'If you change five things and the bug goes away, you do not know which one fixed it.',
        'Asking an AI? Give it the exact error, the code, and what you already checked. Then test its answer yourself.',
      ],
      task: 'Put the five steps in order.',
      Demo: Process,
      file: 'debugging/process.tsx',
    },
    {
      title: 'Four places to look',
      body: [
        'The terminal shows logs and bundling errors. The red screen shows a crash. The developer menu opens with m in the terminal, or when you shake the phone. DevTools opens with j.',
      ],
      task: 'Choose where to look first.',
      Demo: WhichDebugTool,
      file: 'debugging/which-tool.tsx',
    },
    {
      title: 'Read the red screen',
      body: ['Read the first line, then the file and line number under it. Most beginner crashes are one of a few errors.'],
      task: 'Find the bug in the code. Then open the broken screen and compare the message.',
      Demo: Crashes,
      file: 'debugging/crashes.tsx',
      note: {
        title: 'After the red screen',
        text: 'Close it to see a normal error page. That page is an ErrorBoundary. Users see it instead of a closed app.',
      },
    },
    {
      title: 'Open DevTools',
      body: [
        'Run the app on a phone or an emulator. Press j in the terminal where Expo is running. DevTools opens on your computer.',
        'It works in Expo Go. If the app runs in the browser, use the tools of the browser: F12, or Cmd+Option+I on a Mac.',
      ],
      code: `
npx expo start
  > Press j | open debugger
  > Press m | toggle menu`,
      task: 'Open DevTools now and keep it open. Try one thing in each panel.',
      Demo: Panels,
      file: 'debugging/panels.tsx',
    },
    {
      title: 'Better logs',
      body: [
        'Put values in an object. Then the log shows the name and the value.',
        'Remove your logs before you submit. Never log a session or a token.',
      ],
      task: 'Run each log and find it in the Console or the terminal.',
      Demo: ConsoleDemo,
      file: 'debugging/console-demo.tsx',
    },
    {
      title: 'Pause with a breakpoint',
      body: [
        'A breakpoint stops the app on a line, so you can read every variable at that moment. Click a line number in Sources, or write debugger; in the code.',
      ],
      task: 'Step through the code and find the bug. Then do it for real in DevTools.',
      Demo: BreakpointDemo,
      file: 'debugging/breakpoint.tsx',
      note: { title: 'The real one', text: 'In Sources, open breakpoint.tsx, click the line with total =, then press Run.' },
    },
    {
      title: 'Find a slow render',
      body: [
        'The Components panel shows props and state. The Profiler records which components rendered and how long they took.',
      ],
      task: 'Type fast and feel the delay. Record it in the Profiler, then change what the report gets.',
      Demo: SlowListDemo,
      file: 'debugging/slow-list.tsx',
    },
    {
      title: 'Read the network',
      body: [
        'Look at the status first. 2xx worked, 4xx means your request is wrong, and 5xx means the server has a problem. Then read the body.',
      ],
      task: 'Open the Network panel. Predict the status, then send each request.',
      Demo: NetworkDemo,
      file: 'debugging/network-demo.tsx',
      note: { title: 'This one needs internet', text: 'It sends real requests to Open-Meteo, a free weather API.' },
    },
    {
      title: 'A real bug: the list is empty',
      body: [
        'The Notes app from Module 4 shows no notes and no error. The Network panel tells you which problem you have.',
      ],
      task: 'Look at each result. Why is the fix different?',
      Demo: EmptyList,
      file: 'debugging/empty-list.tsx',
      note: { title: 'One more question', text: 'Why was there no error on the screen? The code probably ignored { error }. Show it.' },
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix before you open it.'],
      Demo: DebuggingMistakes,
      file: 'debugging/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'What do you do first when you find a bug?',
      options: ['Change the code', 'Reinstall the packages', 'Find steps that make it happen every time', 'Add ten logs'],
      answer: 2,
      why: 'If you cannot repeat it, you cannot know that you fixed it.',
    },
    {
      question: 'Which key opens DevTools from the terminal?',
      options: ['j', 'm', 'r', 'd'],
      answer: 0,
      why: 'm opens the developer menu.',
    },
    {
      question: 'The Network panel shows 200 and []. What happened?',
      options: ['The server is down', 'The table does not exist', 'The phone is offline', 'The request worked and no row matched'],
      answer: 3,
      why: 'With Supabase, look at the row level security policy.',
    },
    {
      question: 'What causes "Too many re-renders"?',
      options: ['A long list', 'onPress={setOpen(true)}', 'A missing key', 'A slow phone'],
      answer: 1,
      why: 'It calls setOpen during the render. Write () => setOpen(true).',
    },
    {
      question: 'Which log is the most useful?',
      options: ['console.log(data)', "console.log('here')", 'console.log({ data, error })', 'console.log(session)'],
      answer: 2,
      why: 'It prints names and values. Never log a session.',
    },
  ],
};
