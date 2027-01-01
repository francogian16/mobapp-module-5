import { Ordering } from '../shared/ordering';

export function PlaySteps() {
  return (
    <Ordering
      shuffled={[2, 5, 0, 4, 1, 3]}
      steps={[
        ['Create a Play Console account', 'USD 25 once, and they check your identity.'],
        ['Create the app', 'Name, language, free or paid.'],
        ['Upload the AAB to a test track', 'Internal, closed or open testing.'],
        ['Complete the listing and policies', 'Content rating, Data safety, privacy policy.'],
        ['Run the closed test', 'New personal accounts only. Then apply for production.'],
        ['Release to production', 'To all users, or step by step.'],
      ]}
    />
  );
}
