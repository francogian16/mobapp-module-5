import { Sorter } from '../shared/sorter';

export function WhichDebugTool() {
  return (
    <Sorter
      question="Where do you look first?"
      options={['Terminal', 'Red screen', 'Network panel', 'Profiler']}
      items={[
        { item: '"Unable to resolve module" right after you save', answer: 'Terminal', why: 'The bundler failed, and it writes the details there.' },
        { item: 'The app crashes when you open a screen', answer: 'Red screen', why: 'It shows the message, the file and the line.' },
        { item: 'The list is empty and there is no error', answer: 'Network panel', why: 'See if the request failed or returned nothing.' },
        { item: 'Typing in a search box feels slow', answer: 'Profiler', why: 'It shows which component takes long to render.' },
      ]}
    />
  );
}
