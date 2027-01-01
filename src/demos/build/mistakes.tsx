import { Fixes } from '../shared/fixes';

export function BuildMistakes() {
  return (
    <Fixes
      items={[
        ['You submitted an .aab for the graded task', 'Use the preview profile with "buildType": "apk".'],
        ['The APK shows no data', 'Set the environment variables on expo.dev.'],
        ['The Supabase secret key is in the EAS variables', 'Remove it and make a new one. The app needs only the publishable key.'],
        ["You copied a classmate's android.package", 'Use com.yoursurname.appname with your own names.'],
        ['You used your builds to look for bugs', 'Test every screen in Expo Go first.'],
        ['You build on the night of the deadline', 'The queue can be long. Do a test build in the first week.'],
        ['You deleted the credentials on expo.dev', 'Let EAS keep the keystore. Updates need the same key.'],
      ]}
    />
  );
}
