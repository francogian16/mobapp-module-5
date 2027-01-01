import { Commands } from '@/demos/build/commands';
import { EnvVars } from '@/demos/build/env-vars';
import { FileTypes } from '@/demos/build/files';
import { Install } from '@/demos/build/install';
import { BuildKinds } from '@/demos/build/kinds';
import { BuildMistakes } from '@/demos/build/mistakes';
import { PackageName } from '@/demos/build/package-name';
import { Profiles } from '@/demos/build/profiles';
import { ReadyToBuild } from '@/demos/build/ready';
import { Stages } from '@/demos/build/stages';
import { Troubleshoot } from '@/demos/build/troubleshoot';
import type { Lesson } from './types';

export const build: Lesson = {
  id: 'build',
  title: 'Build an Android app',
  summary: 'From Expo Go to an APK with EAS Build',
  goal: 'Make an APK that installs on any Android phone, with a free Expo account.',
  deck: 'Building_an_Android_App_with_EAS_Build.pptx',
  steps: [
    {
      title: 'Expo Go or a build',
      body: [
        'Expo Go loads your code from your laptop. A build is your own app, with its own name and icon. It runs when the laptop is off.',
      ],
      task: 'Choose for each case.',
      Demo: BuildKinds,
      file: 'build/kinds.tsx',
    },
    {
      title: 'APK, AAB and IPA',
      body: ['EAS makes an AAB by default, because Google Play needs it. Your classmates need an APK.'],
      task: 'Find out which file a phone cannot install.',
      Demo: FileTypes,
      file: 'build/files.tsx',
    },
    {
      title: 'Name your app',
      body: [
        'android.package is the ID of your app. It must be unique, and you cannot change it after you publish.',
        'Before you build, test every screen in Expo Go and run npx expo-doctor.',
      ],
      task: 'Write a package name for your own app.',
      Demo: PackageName,
      file: 'build/package-name.tsx',
    },
    {
      title: 'Four commands',
      body: [
        'The build runs on the computers of Expo, so any laptop works. You do not need Android Studio.',
        'The first time, EAS asks about a keystore. It is the key that signs your app. Let EAS make it and keep it.',
      ],
      task: 'Put the commands in order.',
      Demo: Commands,
      file: 'build/commands.tsx',
    },
    {
      title: 'eas.json',
      body: [
        'A profile is a set of build settings. The name after --profile picks one.',
        'distribution: internal lets you share the build with a link.',
      ],
      task: 'Get an .apk.',
      Demo: Profiles,
      file: 'build/profiles.tsx',
    },
    {
      title: 'Your .env stays at home',
      body: [
        'Git ignores .env, so EAS never gets it. The build still works, but the values are missing in the app.',
        'Add them on expo.dev, in your project, under Environment variables, for preview. Use Plain text or Sensitive. Secret does not work for EXPO_PUBLIC_ values.',
      ],
      task: 'Make the APK find its variable.',
      Demo: EnvVars,
      file: 'build/env-vars.tsx',
      note: {
        title: 'Only public values',
        text: 'Anyone can read what is inside an APK. Use the publishable key, and never the secret key.',
      },
    },
    {
      title: 'While you wait',
      body: ['The build goes through four stages. On the free plan, the queue can be the longest one.'],
      task: 'Read the limits of the free plan.',
      Demo: Stages,
      file: 'build/stages.tsx',
    },
    {
      title: 'Install it',
      body: [
        'Open the link on an Android phone. Android asks for your permission, because the app does not come from a store.',
      ],
      task: 'Put the steps in order.',
      Demo: Install,
      file: 'build/install.tsx',
      note: {
        title: 'New in 2027: developer verification',
        text: 'Google is starting to block apps from unknown developers, country by country. The phone owner can allow them once, and then waits one day. Or the developer uses a free limited distribution account for up to 50 devices.',
      },
    },
    {
      title: 'When it fails',
      body: ['Open the build on expo.dev and read the log of the step that failed. Do that before anything else.'],
      task: 'Choose the fix.',
      Demo: Troubleshoot,
      file: 'build/troubleshoot.tsx',
    },
    {
      title: 'Ready to build?',
      body: ['Failed builds count too. Check this list for your own app first.'],
      task: 'Tick what is done. The app remembers it.',
      Demo: ReadyToBuild,
      file: 'build/ready.tsx',
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix before you open it.'],
      Demo: BuildMistakes,
      file: 'build/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'Which setting gives you a file that installs on a phone?',
      options: ['"distribution": "internal"', '"buildType": "apk"', '"environment": "preview"', '"slug": "apk"'],
      answer: 1,
      why: 'Without it, a build can be an .aab.',
    },
    {
      question: 'Data loads in Expo Go but not in the APK. What is the usual reason?',
      options: ['The phone is too old', 'The queue was long', 'The icon is missing', 'The variables are not on expo.dev'],
      answer: 3,
      why: 'The .env file does not reach the cloud build.',
    },
    {
      question: 'What can you never change after you publish?',
      options: ['android.package', 'version', 'icon', 'name'],
      answer: 0,
      why: 'It is the ID of the app.',
    },
    {
      question: 'Why let EAS keep the keystore?',
      options: ['It makes the app faster', 'It hides your code', 'Updates must be signed with the same key', 'Expo Go needs it'],
      answer: 2,
      why: 'If you lose the key, phones refuse your update.',
    },
    {
      question: 'How many Android builds does the free plan give you?',
      options: ['5 a day', '15 a month', '100 a month', 'No limit'],
      answer: 1,
      why: 'Failed builds count, so test in Expo Go first.',
    },
  ],
};
