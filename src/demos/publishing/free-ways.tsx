import { Facts } from '../shared/facts';

export function FreeWays() {
  return (
    <Facts
      label="Way"
      facts={{
        APK: [['For', 'Classmates with an Android phone'], ['Needs', 'A free Expo account']],
        'Expo Go': [['For', 'Classmates with an iPhone'], ['Needs', 'Your laptop, running the project']],
        GitHub: [['For', 'Teachers and future employers'], ['Needs', 'A README: what it does, how to run it, screenshots']],
        Video: [['For', 'Everyone, on any device'], ['Needs', 'A 60-second screen recording']],
        'Limited account': [['For', 'Up to 50 Android devices, when developer verification reaches them'], ['Needs', 'A free limited distribution account. No fee and no government ID']],
      }}
    />
  );
}
