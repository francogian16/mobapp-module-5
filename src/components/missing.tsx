import { useRouter } from 'expo-router';

import { Screen } from '@/components/screen';
import { Body, Button, Title } from '@/components/ui';

/** Shown when a dynamic route gets an id that matches nothing. */
export function Missing({ what }: { what: string }) {
  const router = useRouter();
  return (
    <Screen>
      <Title>{what} not found</Title>
      <Body>The route matched, but no item has that id.</Body>
      <Button label="Go to lessons" onPress={() => router.dismissTo('/')} />
    </Screen>
  );
}
