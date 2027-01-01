import { Sorter } from '../shared/sorter';

const answers = ['usePanGesture({ ... })', 'usePinchGesture({ ... })', 'onActivate', 'onDeactivate'] as const;

export function Versions() {
  return (
    <Sorter
      question="Write it in version 3"
      options={answers}
      items={[
        { item: 'Gesture.Pan()', answer: 'usePanGesture({ ... })', why: 'Every gesture is now a hook with one config object.' },
        { item: '.onEnd(cb)', answer: 'onDeactivate', why: 'It runs when the gesture ends.' },
        { item: 'Gesture.Pinch()', answer: 'usePinchGesture({ ... })', why: 'A tap is useTapGesture.' },
        { item: '.onStart(cb)', answer: 'onActivate', why: 'It runs when the gesture is recognized.' },
      ]}
    />
  );
}
