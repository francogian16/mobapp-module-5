import { Sorter } from '../shared/sorter';

export function WhichTool() {
  return (
    <Sorter
      question="Which tool?"
      options={['Animated', 'LayoutAnimation', 'Reanimated']}
      items={[
        { item: 'Fade in a card when it appears', answer: 'Animated', why: 'A simple fade. It is built in.' },
        { item: 'Open a FAQ answer and push the rest down', answer: 'LayoutAnimation', why: 'The size changes, and one line animates it.' },
        { item: 'A card that follows the finger', answer: 'Reanimated', why: 'The motion depends on the gesture, so it must run on the UI thread.' },
        { item: 'A button that shrinks when pressed', answer: 'Animated', why: 'Scale is a transform, so the native driver can run it.' },
      ]}
    />
  );
}
