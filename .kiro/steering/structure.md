---
inclusion: always
---
# Repository structure — IT Move v3.0.0

```text
.
├── index.html                 # Screen markup and stable DOM IDs
├── styles.css                 # Base UI and responsive layout
├── stitch-theme.css           # Stitch visual system
├── app.js                     # UI state, camera, exercise sessions, storage
├── native-bridge.js           # Capacitor and local-notification bridge
├── server.js                  # Node.js static server for www/ + health endpoint
├── vite.config.js             # Web production build to www/
├── capacitor.config.json      # Android wrapper configuration
├── package.json               # Vite, Capacitor and scripts
├── public/                    # PWA manifest, Service Worker, icon assets
├── resources/android/         # Android icons and notification drawable
├── scripts/                   # Android manifest setup and debug APK helper
├── www/                       # Generated web bundle (npm run build)
├── docs/                      # QA, technical decisions, test evidence
└── reference/                 # Original assignment PDF
```

## Boundaries
- `index.html`: markup and stable DOM IDs used by `app.js`.
- `styles.css` and `stitch-theme.css`: presentation only.
- `app.js`: local state, countdown, camera/model, sessions, data storage, and cross-platform notification calls.
- `native-bridge.js`: native-only Local Notifications APIs; browser path remains browser Notification API.
- `public/sw.js`: web/PWA cache and notification click routing. Not registered by Capacitor runtime.
- `www/`: generated output; do not edit manually.
- `scripts/prepare-android.mjs`: idempotent camera/notification permissions and Android icon setup after Capacitor add/sync.

## Invariants
- All exercise targets are repetitions, not time.
- Every camera session attempts Holistic Landmarker for body, face and hands.
- Pose tracking is not arbitrary movement classification; automatic counting only applies to supported exercise rules.
- Custom demo media does not train the model.
- Frame/landmark data must not be persisted or uploaded.
- Binary assets belong in IndexedDB.
- Notification permission follows an explicit user action.
- Android ordinary local notifications may be delayed by OS power policy; do not promise exact-minute delivery.
- PWA timers are not guaranteed while the browser is fully closed.
- Do not claim 90% accuracy before labelled 100-session validation.
