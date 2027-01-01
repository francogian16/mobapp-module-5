import { Sorter } from '../shared/sorter';

export function ReviewGame() {
  return (
    <Sorter
      question="You are the reviewer"
      options={['Approve', 'Reject']}
      items={[
        { item: 'The app needs a login. The review notes are empty.', answer: 'Reject', why: 'You cannot get in. Give the reviewer a demo account.' },
        { item: 'Camera permission: "Used to photograph your receipts"', answer: 'Approve', why: 'It says what the camera is for.' },
        { item: 'Camera permission: "This app needs the camera"', answer: 'Reject', why: 'It does not say why.' },
        { item: 'The Reports tab says "Coming soon".', answer: 'Reject', why: 'Placeholder screens are not finished. Remove the tab.' },
        { item: 'The privacy policy opens without logging in.', answer: 'Approve', why: 'Anyone can read it, and that is the rule.' },
        { item: 'The screenshots show charts. The app has none.', answer: 'Reject', why: 'The listing must match the app.' },
      ]}
    />
  );
}
