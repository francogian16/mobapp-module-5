import { Facts } from '../shared/facts';

export function Stages() {
  return (
    <Facts
      label="Stage"
      facts={{
        '1. Upload': [['What', 'Your project, without the files in .gitignore']],
        '2. Queue': [['What', 'Your build waits for a free machine'], ['Free plan', 'Low priority, so it can take a while']],
        '3. Build': [['What', 'Install packages, compile, sign'], ['Free plan', 'Stops after 45 minutes']],
        '4. Download': [['What', 'A link to the APK on expo.dev'], ['Free plan', 'Up to 15 Android builds a month. Failed builds count']],
      }}
    />
  );
}
