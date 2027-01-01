import { Result } from '@/components/ui';
import type { Finding } from '@/lib/listing';

export function Findings({ items }: { items: Finding[] }) {
  return items.map(({ rule, ok, why }) => (
    <Result key={rule} ok={ok}>
      {rule}. {why}
    </Result>
  ));
}
