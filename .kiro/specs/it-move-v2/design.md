> **Current source note (v2.4):** Implementasi nyata tetap disatukan dalam `app.js` dan mengintegrasikan Holistic Landmarker untuk pose, face mesh, dan kedua tangan. Custom exercise, IndexedDB assets, Web Audio ringtone, in-app popup, serta service-worker notification tersedia. README dan test report menjelaskan batas validasi dan keterbatasan; rancangan lama di bawah adalah panduan arsitektur, bukan bukti fitur sudah teruji.

# IT Move v2 — Technical Design

## Architecture
Keep the current static web/PWA architecture. Separate concerns into modules (or clear files):
- `exercise-catalog.js`: immutable built-in catalog + validated custom catalog adapter.
- `pose-engine.js`: MediaPipe initialization, camera lifecycle, pose landmarks, canvas renderer, frame loop.
- `movement-rules.js`: exercise-specific temporal state machines and angle/distance helpers.
- `audio-manager.js`: Web Audio built-in tones, custom audio from IndexedDB, preview/volume.
- `storage.js`: localStorage settings/history migration + IndexedDB binary assets.
- `app.js`: navigation, session orchestration, UI rendering.

If Kiro retains one JS file, keep equivalent isolated classes/functions and document boundaries.

## MediaPipe integration
Use `@mediapipe/tasks-vision` PoseLandmarker. Official web guide: https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker/web_js
Recommended initial model: Pose Landmarker Lite. Pin package/model version and document model URL/checksum. Initialize with `FilesetResolver.forVisionTasks(WASM_URL)`, `PoseLandmarker.createFromOptions(...)`, `runningMode: 'VIDEO'`, `numPoses: 1`, conservative confidence thresholds. Use `detectForVideo(video, performance.now())` only when `video.currentTime` changes. Throttle to a device-appropriate rate (e.g. 15–24 FPS); consider Worker only if profiling shows main-thread jank.

Camera constraints: `navigator.mediaDevices.getUserMedia({video:{facingMode:'user', width:{ideal:640}, height:{ideal:480}}, audio:false})`. No audio capture. Prefer front camera. Show setup hints: phone stable, full body visible for squat/jumping jack, sufficient light, camera at suitable distance. Camera access requires secure context (localhost/HTTPS).

Pose landmarks use MediaPipe Pose indices; centralize constants and validate visibility/presence before rules. Draw skeleton on a canvas layered over video. Mirror preview for user comfort but keep coordinate calculations consistent.

## Rep state machines
Use explicit states `READY`, `DESCENDING/OPENING`, `BOTTOM/OPEN`, `RETURNING`, with hysteresis and min-duration guards. Count only a full cycle and emit one event. Avoid double-counting while user holds at end-range. Use angle calculation from three landmarks with normalized vector dot product. Tune thresholds empirically and make them configurable internally, not user-facing initially.

- Squat: hip/knee angle and hip vertical displacement. Require knees/hips/ankles visible. Count standing→squat-depth threshold→standing threshold. Avoid over-prescriptive posture scoring.
- Sit-to-Stand: seated/lowered state→standing state→seated/lowered state (define one complete stand-sit cycle consistently; document whether one rep means stand up and sit down).
- Jumping Jack: wrist height relative to shoulders/head plus ankle separation ratio; open state then closed state counts one full cycle.

The algorithm is heuristic pose-based motion verification, not a medical-grade form assessment. UI wording: “siklus gerakan terdeteksi” rather than “gerakan pasti benar”.

## Exercise verification matrix
| Exercise | Verification |
|---|---|
| Squat | Pose AI automatic rep counter |
| Sit-to-Stand Squat | Pose AI automatic cycle counter |
| Jumping Jack | Pose AI automatic cycle counter |
| Neck Rolls | Guided timer; no AI correctness claim |
| Chin Tucks | Guided timer; optional posture visibility, no validated rep classifier |
| Shoulder Shrugs & Rolls | Guided timer/count cue; AI classifier deferred |
| Wrist Flexor & Extensor Stretch | Guided timer |
| Fist & Finger Spread | Guided timer initially; Hand Landmarker is a separate future enhancement |
| Seated Thoracic Twist | Guided timer; pose-based torso rotation feedback only after validation |
| Chest & Upper Back Stretch | Guided timer |
| Half-Kneeling Hip Flexor Stretch | Guided timer; optional pose visibility, not automatic form judgement |
| Custom exercise | Guided timer default; experimental calibration off by default |

## Camera lifecycle
1. User reads camera privacy sheet and taps start.
2. Request camera permission and initialize model; show progress/error.
3. Start frame loop after video metadata and play resolve.
4. Pause: stop counting and either keep stream with explicit “kamera aktif saat jeda” warning or stop tracks; recommended stop tracks on pause and reacquire on resume.
5. End/navigation/pagehide: cancel animation frame, stop every media track, clear video srcObject, close PoseLandmarker, clear canvas.
6. Do not store frames or landmarks. Camera indicator remains visible while stream active.

## Custom exercise and IndexedDB
Store metadata in localStorage, but image/video blobs in IndexedDB database `itmove-assets` object store `custom-exercise-media`. Limit uploads to 5 MB, image types JPEG/PNG/WebP, video MP4/WebM, reject unsupported types. Generate object URLs only for preview and revoke them when no longer needed. Save optional example media locally; user can delete it. Do not infer that uploaded example media trains the AI.

## Theme
Set `data-theme="light|dark"` on `html`. Use semantic tokens in `styles.css`. System mode listens to `matchMedia('(prefers-color-scheme: dark)')`; do not overwrite saved explicit choice. Apply theme before first paint via a small inline bootstrap reading only theme preference.

## Audio
Store tone id, enabled, volume, and optional custom media key. IndexedDB stores binary. Built-in tones use Web Audio oscillator/envelope; preview starts only from click/tap. For custom audio use object URL from IndexedDB and revoke after replacement/removal. Browser notifications may be denied; in-app sound works only while page is alive and after audio unlock. Explain no guaranteed background alarm.

## Performance and testing
- Target 15–24 pose inferences/sec on mid-range phone; profile rather than promise.
- Handle model download/offline failures with retry and fallback to guided timer (not manual AI count).
- Unit tests for angle math, rep state transitions, hysteresis, debounce, timer pause/resume, migration, and audio validation.
- Manual device matrix: Android Chrome, iOS Safari (if supported), desktop Chrome; permission granted/denied/no camera; low light; partial body; camera switch; rotate device; background tab; stop during inference.
- AI evaluation dataset: at least 100 sessions as required by original assignment, labelled manually. Report precision/recall or rep-count error and conditions, not only a single accuracy percentage. Do not claim ≥90% until measured.
