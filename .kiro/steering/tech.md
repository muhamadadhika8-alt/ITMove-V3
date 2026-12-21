---
inclusion: always
---
# Technology Steering — IT Move v3.0.0

## Current architecture
- Single source HTML/CSS/JavaScript; Vite builds the app into `www/`.
- Web/PWA is deployed from `www/` over HTTPS.
- Android is wrapped with Capacitor 8 and also consumes `www/`.
- Node.js HTTP server serves the production `www/` build locally and exposes `/api/health`.
- localStorage stores preferences/history metadata; IndexedDB stores custom media/audio blobs. There is no account backend or cloud sync.

## Native platform bridge
- `native-bridge.js` imports Capacitor and Local Notifications.
- Web uses browser Notification API and Service Worker. Android uses native Local Notifications; do not register the PWA service worker inside Capacitor.
- Android manifest declares CAMERA and POST_NOTIFICATIONS. Do not request microphone; `getUserMedia()` uses `audio: false`.
- Android notifications schedule only the next `state.nextAt` reminder and reschedule after relevant state changes. Android can delay regular alarms due to Doze/battery policy; do not claim exact-second delivery.
- Request notification permission from an explicit user click only.

## Computer vision v2.4+
- Use pinned `@mediapipe/tasks-vision@1.2.2` Holistic Landmarker for every camera session.
- Run `runningMode: 'VIDEO'` and `detectForVideo` with monotonic timestamps.
- Use pose, face, left-hand and right-hand landmarks. Total 553 is theoretical when all 33 pose + 478 face + 21 points per hand are detected.
- Draw body skeleton, face mesh, both hand/finger networks, and estimated head/neck orientation.
- If pose or either hand is missing for six consecutive frames, initialize standalone PoseLandmarker + two-hand HandLandmarker as a recovery path (confidence 0.25); GPU first, CPU fallback. Only infer missing body/hand components.
- Neck indicators are geometric estimates, not clinical measurements.
- Landmarks do not identify arbitrary exercise categories. Keep movement-specific state machines separate; manual fallback remains mandatory.
- Custom exercise demo media is visual guidance only and does not train the model.
- Keep frames/landmarks in memory; never upload or persist camera frames.
- Stop media tracks, animation loop, primary Holistic task, fallback Pose/Hand tasks, and model resources on pause/end/navigation/pagehide/error.

## Build and release
- Run `npm install`, then `npm run build` for web, or `npm run android:add` for first Android project setup.
- Run `npm run android:sync` after web source/plugin changes.
- Build debug APK with `npm run android:apk`; signed release must use owner-managed keystore. Never commit keystore files/passwords.
- Do not claim the APK is ready until it has been built and physically tested on an Android device.

## Quality and privacy
- Test Chrome/Edge desktop, PWA install, Android physical device, camera, MediaPipe performance, notifications, sound and lifecycle.
- Do not claim KPI accuracy ≥90% until at least 100 labelled sessions are measured.
- Do not claim medical diagnosis or clinical measurement.
