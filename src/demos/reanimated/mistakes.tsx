import { Fixes } from '../shared/fixes';

export function ReanimatedMistakes() {
  return (
    <Fixes
      items={[
        ['"GestureDetector must be used as a descendant of GestureHandlerRootView"', 'Wrap the root layout. In the browser you see no error, and gestures do nothing.'],
        ['The shared value changes but the view does not', 'Animated comes from react-native. Import it from react-native-reanimated.'],
        ['offset = 100', 'Change offset.value.'],
        ['The tutorial uses Gesture.Pan()', 'That is version 2. Use usePanGesture({ ... }).'],
        ['setState in a gesture callback crashes the app', 'Add runOnJS: true to the config, or keep the value in a shared value.'],
        ['The versions do not match', 'Install with npx expo install, not npm install.'],
        ['You cannot test pinch on an emulator', 'Use a real phone.'],
      ]}
    />
  );
}
