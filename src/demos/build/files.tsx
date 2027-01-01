import { Facts } from '../shared/facts';

export function FileTypes() {
  return (
    <Facts
      label="File"
      facts={{
        '.apk': [['Use', 'Install it directly on an Android phone'], ['How', '"buildType": "apk"'], ['Cost', 'Free Expo account']],
        '.aab': [['Use', 'Upload it to Google Play'], ['How', 'The default for production'], ['Careful', 'A phone cannot install it']],
        '.ipa': [['Use', 'iPhone app'], ['Cost', 'Paid Apple Developer account'], ['In class', 'iPhone users open your project in Expo Go']],
      }}
    />
  );
}
