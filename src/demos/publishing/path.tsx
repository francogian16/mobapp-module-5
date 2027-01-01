import { Ordering } from '../shared/ordering';

export function StorePath() {
  return (
    <Ordering
      shuffled={[3, 1, 4, 0, 2]}
      steps={[
        ['Build', 'Make the store file: AAB for Google, IPA for Apple.'],
        ['Test', 'Real users try it through the store.'],
        ['Listing', 'Text, screenshots and privacy information.'],
        ['Review', 'The store checks the app.'],
        ['Release', 'To everyone, or to a few percent first.'],
      ]}
    />
  );
}
