// Gesture Handler asks for the UI thread of a phone. Tests have none, so give it an empty object.
require('react-native-gesture-handler/jestSetup');

jest.mock('react-native-worklets', () => ({
  ...jest.requireActual('react-native-worklets'),
  getUIRuntimeHolder: () => ({}),
}));
