# ExamDuo

Expo React Native recreation of the ExamDuo home screen from the supplied reference.

## Run locally

```sh
npm install
npx expo start
```

Use an Android device or emulator. The course Enroll buttons open `https://examduo.ai/cat/practice` in an in-app WebView. Android Wi-Fi radio changes show a status message, including when mobile data remains active. Offline or failed WebView loads show a retry screen. Network state changes are observed while the app is running.

## Android APK

Install and sign in to EAS CLI, then run:

```sh
npx eas-cli build --platform android --profile preview
```

The preview profile produces an installable APK.

## Notes

- Course, ranking and profile data are local sample data.
- The Home tab is implemented; the remaining bottom tabs are visual placeholders.
- The illustration and thumbnails use local emoji and native shapes because the Figma asset export was not available with the supplied screenshot.
