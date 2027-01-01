# MobApp Module 5

An interactive app for Module 5. Each lesson has live demos you can change, a quiz and a coding exercise that checks itself.

| Lesson | Slides | Exercise |
| --- | --- | --- |
| 1. Animated and LayoutAnimation | `Animations_with_Animated_and_LayoutAnimation.pptx` | Animate an FAQ card |
| 2. Reanimated and gestures | `Reanimated_and_Gesture_Handler.pptx` | Swipe a row to delete it |
| 3. Data that works offline | `Local_and_Offline_Data_AsyncStorage_and_SQLite.pptx` | Write a migration and safe SQL |
| 4. Debugging | `Debugging_with_React_Native_DevTools.pptx` | Find four bugs in a screen |
| 5. Build an Android app | `Building_an_Android_App_with_EAS_Build.pptx` | Fix `app.json` and `eas.json` |
| 6. Publish to the stores | `Publishing_to_Google_Play_and_the_App_Store.pptx` | Rewrite a store listing |

## Run it

This works on Windows, macOS and Linux. You need the [Node.js LTS version](https://nodejs.org) and a code editor.

Open a terminal in this folder:

```bash
npm install
npx expo start
```

Then pick one way to see the app:

| Where | Works from | How |
| --- | --- | --- |
| Android phone | Windows, macOS, Linux | Install Expo Go from the Play Store, then scan the QR code inside Expo Go |
| iPhone | Windows, macOS, Linux | Install Expo Go from the App Store, then scan the QR code with the Camera app |
| Android emulator | Windows, macOS, Linux | Install Android Studio, start a virtual device, then press `a` in the terminal |
| Browser | Windows, macOS, Linux | Press `w` in the terminal |
| iOS simulator | macOS only | Install Xcode, then press `i` in the terminal |

You do not need a Mac. **Use a real phone for this module.** In the browser, layout changes do not animate and you cannot pinch. Everything else works there.

### If something goes wrong

- **The phone cannot connect.** Put the phone and computer on the same Wi-Fi. School networks often block this, so try a phone hotspot or run `npx expo start --tunnel`.
- **Windows asks about the firewall.** Allow Node.js on private networks.
- **PowerShell says "running scripts is disabled on this system".** Use Command Prompt or Git Bash instead, or type `npx.cmd` and `npm.cmd`.
- **Expo Go says the SDK version does not match.** Update Expo Go. This project uses SDK 58.
- **The app looks stuck on old code.** Stop the server with Ctrl+C and run `npx expo start --clear`.
- **The animations do nothing.** Check that Reduce Motion is off in the phone's accessibility settings.

## Accounts

You do not need any account for the lessons and exercises. Lessons 5 and 6 use models, so nothing is built, uploaded or paid.

To build an APK of **your own app** for the graded task, you need a free account at [expo.dev](https://expo.dev). Follow Lesson 5 in your own project. Do not put passwords, keys or a keystore in your code.

## How to study with it

1. Open a lesson and go through the steps. Predict the result before you change a demo.
2. Each demo shows the name of its file. Open it in `src/demos` and read how it works.
3. Take the quiz.
4. Open the **Exercises** tab and edit the file it names. Compare your version with the target in the preview.
5. Run the automatic check for that exercise.

Solutions are in `src/exercises/solutions`. Try the hints first.

## Tests

Keep the app running and open a second terminal in this folder.

```bash
npm test                # the example tests, runs again when you save
npm run check           # checks all six exercises
npm run check -- 01     # checks only exercise 1
```

The exercise checks fail at first. They pass when the exercise is done. Exercise 3 runs your SQL on the database inside Node.js, so it needs Node.js 22.13 or newer. The "SQLite is an experimental feature" warning is normal.

## Where things are

```
__tests__/          example tests
exercise-checks/    automatic checks for the exercises
test-helpers/       stand-ins for the phone, used by the tests
src/
  app/              screens, with the Expenses app in app/expenses.tsx
  components/       buttons, fields and rows used everywhere
  content/          lesson text and quiz questions
  context/          ThemeContext, which remembers the theme
  demos/            one file per interactive demo
  exercises/        the files you edit
  hooks/            useReduceMotion
  lib/              the database, and the rules for builds and listings
```

## For teachers

- To change lesson text or quizzes, edit the files in `src/content`. To add a step, add an object to `steps`.
- `npm run check:solutions` runs the checks against the sample solutions. All of them should pass.
- To hide the answers, delete `src/exercises/solutions`, then remove `Target` and the solution imports from `src/exercises/index.ts`, `src/exercises/previews.tsx` and `src/app/preview/[id].tsx`.
- Store prices, free plan limits and review rules come from the slides, checked in January 2027. They are in `src/demos/publishing`, `src/demos/build` and `src/content`. Check them each term.
- The lessons work without internet once the app is loaded. Only step 8 of Lesson 4 needs it.
