import { Body, Reveal } from '@/components/ui';

/** Mistakes you can tap to see the fix. Used at the end of every lesson. */
export function Fixes({ items }: { items: [mistake: string, fix: string][] }) {
  return items.map(([mistake, fix]) => (
    <Reveal key={mistake} title={mistake}>
      <Body>{fix}</Body>
    </Reveal>
  ));
}
