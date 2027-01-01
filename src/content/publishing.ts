import { AppleSteps } from '@/demos/publishing/apple-steps';
import { CompareStores } from '@/demos/publishing/compare';
import { FreeWays } from '@/demos/publishing/free-ways';
import { GradedTask } from '@/demos/publishing/graded-task';
import { ListingLimits } from '@/demos/publishing/listing-limits';
import { Myths } from '@/demos/publishing/myths';
import { StorePath } from '@/demos/publishing/path';
import { PlaySteps } from '@/demos/publishing/play-steps';
import { ReviewGame } from '@/demos/publishing/review-game';
import { Testers } from '@/demos/publishing/testers';
import type { Lesson } from './types';

export const publishing: Lesson = {
  id: 'publishing',
  title: 'Publish to the stores',
  summary: 'Google Play, the App Store and the free ways',
  goal: 'Know what the stores ask for, and how to share your app without paying.',
  deck: 'Publishing_to_Google_Play_and_the_App_Store.pptx',
  steps: [
    {
      title: 'Five stages',
      body: ['Both stores work the same way. You do not have to publish for this course.'],
      task: 'Put the stages in order.',
      Demo: StorePath,
      file: 'publishing/path.tsx',
    },
    {
      title: 'Compare the stores',
      body: ['Costs, files and rules are different.'],
      task: 'Find two things that are the same and two that are not.',
      Demo: CompareStores,
      file: 'publishing/compare.tsx',
      note: {
        title: 'Checked in January 2027',
        text: 'These rules change every year. Read the official pages before you publish.',
      },
    },
    {
      title: 'Google Play',
      body: ['You upload to a test track first. The review takes from hours to a few days, and longer for new accounts.'],
      task: 'Put the steps in order.',
      Demo: PlaySteps,
      file: 'publishing/play-steps.tsx',
    },
    {
      title: '12 testers, 14 days',
      body: [
        'This is for personal accounts created after November 13, 2023. At least 12 testers must stay in the test for 14 days in a row.',
      ],
      task: 'Wait 7 days, let one tester leave, and add a new one. When can you apply?',
      Demo: Testers,
      file: 'publishing/testers.tsx',
      note: { title: 'Plan for it', text: 'Ask more than 12 people, and keep two to three weeks free.' },
    },
    {
      title: 'App Store',
      body: ['EAS builds and signs the iPhone app in the cloud, so a Windows laptop is fine. The account costs money every year.'],
      task: 'Put the steps in order.',
      Demo: AppleSteps,
      file: 'publishing/apple-steps.tsx',
      note: { title: 'Every year', text: 'If you stop paying Apple, your apps leave the store.' },
    },
    {
      title: 'Write the listing',
      body: [
        'Short fields are hard to write. Both stores also need an icon, real screenshots, a category, an age rating and a link to a privacy policy.',
        'Google Play wants a 512 x 512 icon and a 1024 x 500 graphic. The App Store wants a 1024 x 1024 icon.',
      ],
      task: 'Write the texts for your own app. Stay under the limits.',
      Demo: ListingLimits,
      file: 'publishing/listing-limits.tsx',
    },
    {
      title: 'You are the reviewer',
      body: ['Reviewers open the app and use it. Crashes, a login they cannot pass and unfinished screens are quick rejections.'],
      task: 'Approve or reject.',
      Demo: ReviewGame,
      file: 'publishing/review-game.tsx',
      note: { title: 'Rejected?', text: 'The message names the exact rule. Fix that one and send it again.' },
    },
    {
      title: 'Myths and facts',
      body: ['People repeat these every term.'],
      task: 'Decide before you read the answer.',
      Demo: Myths,
      file: 'publishing/myths.tsx',
    },
    {
      title: 'Share it for free',
      body: ['You can show your work without a paid account.'],
      task: 'Pick a way for an Android friend, an iPhone friend and a future employer.',
      Demo: FreeWays,
      file: 'publishing/free-ways.tsx',
    },
    {
      title: 'The graded task',
      body: ['Your app needs animations, a gesture, offline data and an APK, and the code goes on GitHub.'],
      task: 'Tick what is done. The app remembers it.',
      Demo: GradedTask,
      file: 'publishing/graded-task.tsx',
    },
  ],
  quiz: [
    {
      question: 'Which file do you upload to Google Play?',
      options: ['.apk', '.ipa', '.aab', '.zip'],
      answer: 2,
      why: 'New apps must use the Android App Bundle.',
    },
    {
      question: 'You have 12 testers on day 10 and one leaves. You add a new one. How long do you still wait?',
      options: ['14 days', '4 days', '10 days', 'You can apply now'],
      answer: 0,
      why: 'The new tester starts at day 0 and needs 14 days in a row.',
    },
    {
      question: 'You have a Windows laptop. Can you publish an iPhone app?',
      options: ['No, you need a Mac', 'Yes, with EAS and a paid Apple account', 'Yes, for free', 'Only with TestFlight'],
      answer: 1,
      why: 'EAS builds and signs in the cloud.',
    },
    {
      question: 'Which permission text is best?',
      options: ['"Camera needed"', '"This app uses the camera"', '"Please allow"', '"Used to photograph your receipts"'],
      answer: 3,
      why: 'It says what the camera is for.',
    },
    {
      question: 'How can an iPhone classmate try your app for free?',
      options: ['Install the APK', 'Scan your QR code with Expo Go', 'Open the .aab', 'Use Play Console'],
      answer: 1,
      why: 'Your laptop must run the project.',
    },
  ],
};
