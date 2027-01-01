import { Facts } from '../shared/facts';

export function CompareStores() {
  return (
    <Facts
      label="Store"
      facts={{
        'Google Play': [
          ['Account', 'USD 25, one time'],
          ['File', 'AAB'],
          ['Must target', 'Android API 36'],
          ['Testing', 'New personal accounts: 12 testers for 14 days'],
          ['Website', 'Play Console'],
          ['From Windows', 'Yes, with EAS'],
        ],
        'App Store': [
          ['Account', 'USD 99 a year. Some schools can ask for a waiver'],
          ['File', 'IPA'],
          ['Must use', 'Xcode 26 and the iOS 26 SDK. From April 2027, the iOS 27 SDK'],
          ['Testing', 'TestFlight, recommended'],
          ['Website', 'App Store Connect'],
          ['From Windows', 'Yes, with EAS. No Mac'],
        ],
      }}
    />
  );
}
