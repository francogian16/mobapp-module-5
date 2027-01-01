import { listing } from '@exercises/06-store-listing';
import { reviewListing } from '@/lib/listing';

test.each(reviewListing(listing).map(({ rule, why, ok }) => [rule, why, ok] as const))('%s: %s', (_rule, _why, ok) => {
  expect(ok).toBe(true);
});
