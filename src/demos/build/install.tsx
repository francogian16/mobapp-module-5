import { Ordering } from '../shared/ordering';

export function Install() {
  return (
    <Ordering
      shuffled={[1, 3, 0, 2]}
      steps={[
        ['Open the build link on the phone', 'It is on the build page on expo.dev.'],
        ['Download the .apk', 'Save the file.'],
        ['Allow this source', 'Android asks once for each app, such as Chrome.'],
        ['Install and open', 'The app no longer needs a laptop.'],
      ]}
    />
  );
}
