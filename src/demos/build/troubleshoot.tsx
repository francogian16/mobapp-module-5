import { Sorter } from '../shared/sorter';

export function Troubleshoot() {
  return (
    <Sorter
      question="What do you do?"
      options={['npx expo install --check', 'Add variables on expo.dev', 'Uninstall the old app', 'Wait']}
      items={[
        { item: 'The build fails at "Install dependencies"', answer: 'npx expo install --check', why: 'A package version does not match the SDK. Run npx expo-doctor too.' },
        { item: 'Data loads in Expo Go but not in the APK', answer: 'Add variables on expo.dev', why: 'The .env file never reached the build. Build again after you add them.' },
        { item: 'The phone says "App not installed"', answer: 'Uninstall the old app', why: 'The old one was signed with a different key. You lose its local data.' },
        { item: 'The build has been in the queue for 20 minutes', answer: 'Wait', why: 'The free plan has low priority. Another build does not make it faster.' },
      ]}
    />
  );
}
