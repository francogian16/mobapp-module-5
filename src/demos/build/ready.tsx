import { Checklist } from '../shared/checklist';

export function ReadyToBuild() {
  return (
    <Checklist
      id="ready-to-build"
      items={[
        ['Every screen works in Expo Go', 'A build does not fix bugs.'],
        ['npx expo-doctor finds no problems', 'Run it in your project folder.'],
        ['android.package is your own name', 'You cannot change it after you publish.'],
        ['The preview profile has "buildType": "apk"', 'An .aab cannot be installed.'],
        ['EXPO_PUBLIC_ variables are on expo.dev', 'Only if your app uses them. Set them for preview.'],
        ['The secret key is nowhere in the project', 'Anyone can read what is inside an APK.'],
      ]}
    />
  );
}
