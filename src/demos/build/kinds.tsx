import { Sorter } from '../shared/sorter';

export function BuildKinds() {
  return (
    <Sorter
      question="What do you use?"
      options={['Expo Go', 'Development build', 'Preview build', 'Production build']}
      items={[
        { item: 'You write code every day in this course', answer: 'Expo Go', why: 'It loads your code from your laptop.' },
        { item: 'A classmate installs your app. Your laptop is off', answer: 'Preview build', why: 'An APK has all the code inside. The graded task needs this one.' },
        { item: 'You upload the app to Google Play', answer: 'Production build', why: 'It gives an AAB.' },
        { item: 'You need a library that Expo Go does not have', answer: 'Development build', why: 'It is your own version of Expo Go. This course does not need it.' },
      ]}
    />
  );
}
