import { useRouter, type Href } from 'expo-router';

import { Button, Caption } from '@/components/ui';

/** For demos that need a screen of their own. */
export function OpenScreen({ label, href, file }: { label: string; href: Href; file: string }) {
  const router = useRouter();
  return (
    <>
      <Button label={label} onPress={() => router.push(href)} />
      <Caption>Screen code: src/app/{file}</Caption>
    </>
  );
}
