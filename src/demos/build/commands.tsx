import { Ordering } from '../shared/ordering';

export function Commands() {
  return (
    <Ordering
      shuffled={[2, 3, 0, 1]}
      steps={[
        ['npm install -g eas-cli', 'Installs the command.'],
        ['eas login', 'Uses your free expo.dev account.'],
        ['eas build:configure', 'Creates eas.json and links the project.'],
        ['eas build -p android --profile preview', 'Sends the project to Expo to build.'],
      ]}
    />
  );
}
