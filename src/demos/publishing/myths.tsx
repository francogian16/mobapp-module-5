import { Sorter } from '../shared/sorter';

export function Myths() {
  return (
    <Sorter
      question="Myth or fact?"
      options={['Myth', 'Fact']}
      items={[
        { item: 'You need a Mac to publish an iPhone app.', answer: 'Myth', why: 'EAS builds and signs it in the cloud. eas submit uploads it.' },
        { item: 'Every update is reviewed again.', answer: 'Fact', why: 'On both stores.' },
        { item: 'TestFlight is required before App Review.', answer: 'Myth', why: 'It is recommended.' },
        { item: 'You upload the APK to Google Play.', answer: 'Myth', why: 'New apps must be an AAB.' },
        { item: 'Google Play raises the target API level every year.', answer: 'Fact', why: 'An old app needs work even when nothing is broken.' },
      ]}
    />
  );
}
