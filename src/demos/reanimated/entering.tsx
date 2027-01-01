import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  LinearTransition,
  SlideInRight,
  SlideOutLeft,
  ZoomIn,
} from 'react-native-reanimated';

import { Body, Button, Options, Toggle } from '@/components/ui';
import { colors } from '@/constants/theme';

const entering = { FadeIn, FadeInDown, SlideInRight, ZoomIn };
const exiting = { FadeOut, SlideOutLeft };

export function Entering() {
  const [enter, setEnter] = useState<keyof typeof entering>('FadeInDown');
  const [exit, setExit] = useState<keyof typeof exiting>('FadeOut');
  const [layout, setLayout] = useState(true);
  const [items, setItems] = useState([1, 2]);
  const [next, setNext] = useState(3);
  return (
    <>
      <Options label="entering" options={Object.keys(entering) as (keyof typeof entering)[]} value={enter} onChange={setEnter} />
      <Options label="exiting" options={Object.keys(exiting) as (keyof typeof exiting)[]} value={exit} onChange={setExit} />
      <Toggle label="layout={LinearTransition}" value={layout} onChange={setLayout} />
      <Button
        label="Add a task"
        onPress={() => {
          setItems([next, ...items].slice(0, 5));
          setNext(next + 1);
        }}
      />
      {items.map((id) => (
        <Animated.View
          key={id}
          entering={entering[enter]}
          exiting={exiting[exit]}
          layout={layout ? LinearTransition : undefined}
          style={styles.item}>
          <Body style={{ flex: 1 }}>Task {id}</Body>
          <Button label="Done" kind="secondary" onPress={() => setItems(items.filter((item) => item !== id))} />
        </Animated.View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 8, paddingLeft: 16, borderRadius: 10, backgroundColor: colors.mint },
});
