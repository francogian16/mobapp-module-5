import { Ordering } from '../shared/ordering';

export function AppleSteps() {
  return (
    <Ordering
      shuffled={[4, 2, 0, 5, 3, 1]}
      steps={[
        ['Join the Developer Program', 'USD 99 a year.'],
        ['Create the app in App Store Connect', 'Bundle ID, name, SKU.'],
        ['Build and upload', 'eas build -p ios, then eas submit -p ios.'],
        ['Test with TestFlight', 'Recommended, not required.'],
        ['Complete the listing', 'Screenshots, App Privacy, age rating.'],
        ['Submit for App Review', 'Then release it yourself, automatically or in phases.'],
      ]}
    />
  );
}
