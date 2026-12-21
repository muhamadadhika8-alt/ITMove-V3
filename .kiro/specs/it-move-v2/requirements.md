# IT Move v2 — Enhancement Requirements

**Status:** referensi kebutuhan; bukan bukti semua fitur sudah tersedia.

> **Status source (v2.4):** Implementasi terkini berada langsung di `index.html`, `styles.css`, `app.js`, dan `sw.js`. Lihat `README.md`, `MVP-SPEC.md`, dan `docs/TEST-EXECUTION-REPORT.md` untuk fitur, batasan, dan status validasi. Source v2.4 memakai Holistic Landmarker dengan fallback Pose dan Hand Landmarker untuk setiap sesi kamera, mengembalikan builder aktivitas custom, menyediakan nada bawaan/upload serta popup dan notifikasi sistem browser. Penghitungan otomatis tetap dibatasi pada aturan gerakan yang tertulis dalam README; gerakan custom tidak otomatis dilatih AI dari media contoh. Tidak ada klaim akurasi akademik sebelum 100 sesi berlabel diuji.

**Product:** IT Move — Smart Movement Reminder
**Audience:** mahasiswa yang belajar/kerja lama di depan komputer.

## Product principles
- Bahasa UI Indonesia; mobile-first, accessible, polished and intentionally art-directed.
- No fake AI. Show explicit model status: loading, camera permission required, detecting, pose unavailable, low confidence, paused, error.
- Camera only during an explicitly started session. Stop all tracks on pause/end/navigation/unmount. No face recognition and no raw video/photo persistence.
- On-device inference. Never upload camera frames, pose landmarks, or custom demo videos.
- Exercise advice is general movement guidance, not medical diagnosis or treatment. Never claim to prevent/cure carpal tunnel, computer neck, or other conditions.
- Allow skip, pause, stop, and reduced range/intensity. Show a gentle safety note; stop if pain/dizziness/discomfort occurs.
- Preserve existing vanilla HTML/CSS/JS architecture unless a documented technical reason justifies a change.

## R1 — Expanded exercise library
The library must include at least these 11 built-in movements, grouped by body area:

### Neck and shoulders
1. Neck Rolls — slow, controlled side-to-side neck mobility; avoid fast rotation; target 20–30 seconds.
2. Chin Tucks — gently glide head backward, hold 3–5 seconds; 5–8 repetitions.
3. Shoulder Shrugs & Rolls — raise shoulders, hold 2 seconds, roll forward/back 8–10 times.

### Hands and wrists
4. Wrist Flexor & Extensor Stretch — alternate palm-out and palm-down gentle stretches; 15–20 seconds per side.
5. Fist & Finger Spread — close fist 3 seconds, spread fingers comfortably; 8–10 repetitions.

### Back and torso
6. Seated Thoracic Twist / Windmill — seated controlled right/left rotation; 5–8 each side.
7. Chest & Upper Back Stretch — open chest with hands behind back or overhead; hold 15–20 seconds.

### Hips and legs
8. Half-Kneeling Hip Flexor Stretch — 30 seconds each side; suggest soft knee pad and stable support.
9. Sit-to-Stand Squat — rise from chair and sit with control; 8–10 repetitions.

### Existing full-body exercises
10. Squat — 10 repetitions.
11. Jumping Jack — 15 repetitions.

Each card must show group, difficulty, target, duration, short purpose, instructions, safety cue, and verification mode. The exact default target can be edited before a session. Search and category filters should be available. Never state that a stretch prevents or treats a medical condition.

## R2 — Verification modes and camera AI
- Integrate MediaPipe Tasks Vision Pose Landmarker for live browser camera pose landmarks. Use documented web API with runningMode VIDEO and detectForVideo; load wasm and model assets from a pinned version / controlled URL, not an unpinned `latest` in production.
- Camera must be requested only after user taps Start Detection and sees a clear camera/privacy explanation. Require HTTPS or localhost. Handle permission denied, no camera, camera in use, unsupported browser, model download failure, and no body visible.
- Render live video plus canvas pose skeleton. Show camera-active indicator and confidence/readiness. Avoid face landmarks/face recognition; do not display identity.
- On-device processing only. Do not persist raw video, frames, or pose landmarks. Stop MediaStream tracks and close model resources when session ends or user leaves detection.
- Automatic rep counter must be a temporal state machine with hysteresis and minimum transition time, not a single-frame threshold. Do not count if required landmarks are missing/low visibility. Debounce duplicate reps.
- Initial automatic repetition support: Squat and Sit-to-Stand Squat (standing→lowered/sitting→standing using hip/knee angles and body visibility); Jumping Jack (arms and legs open→closed using wrist/ankle positions). Calibrate thresholds with device/camera placement tests. Give feedback such as “mundur sedikit”, “seluruh tubuh belum terlihat”, “turunkan tubuh lebih terkontrol”, “angkat tangan lebih tinggi”.
- Pose Landmarker alone is not a universal exercise classifier. For neck, wrist/hand, torso rotation and static stretches, use guided timer + relevant pose/hand landmarks only where validated; otherwise label “Panduan + timer” and do not claim AI validates form. Use Hand Landmarker only if finger/wrist tracking is genuinely needed.
- A successful session requires target completion from automatic counter or timer completion. Never offer manual “valid rep” buttons in production UI. Add a developer/demo simulator only behind an explicit DEMO mode, never default.
- If inference fails or confidence is low, pause counting and guide repositioning; never silently switch to manual counting.

## R3 — Custom exercise builder
- Users can create/edit/delete custom movements with name, body-area category, description/purpose, target type (reps or timed hold), target value, duration estimate, difficulty, step-by-step instructions, safety note, and optional example media.
- Example can be selected from a local image/video file or recorded as a short local demonstration only after explicit permission. Preview before saving; store in IndexedDB, not localStorage. Enforce file type and size limits; provide delete control.
- Before saving, user selects verification method: (A) guided timer, (B) supported built-in AI template (only when exercise semantics match a supported classifier), or (C) experimental calibration.
- Experimental calibration may collect several reference pose snapshots locally, with explicit consent and delete option. It must be labelled experimental and must not be represented as reliable generic AI recognition. If robust classifier cannot be implemented/validated, keep this mode disabled and explain why.
- Custom exercises default to guided timer, never auto-verified by a generic model. User-created exercise metadata and history must persist and be safely validated on load.

## R4 — Theme system
- Add Light, Dark, and System theme options. Persist preference. Default System for new installs; existing users retain their previous appearance until they choose.
- Use semantic CSS variables for surfaces, text, muted text, borders, shadows, accent, success, warning, and camera preview. Ensure all screens, forms, charts, dialogs, and navigation adapt.
- Respect `prefers-color-scheme`, avoid flash of wrong theme, preserve contrast (WCAG AA target for normal text), and show a clear selected state in settings.

## R5 — Reminder sound and alarm settings
- Settings include sound on/off, built-in tone choices, volume, preview button, and custom audio upload (MP3/WAV/OGG where browser supports decoding).
- Custom audio file is stored in IndexedDB with size limit (suggest max 5 MB); do not store base64 audio in localStorage. Include replace/remove controls and fallback to built-in tone if decoding fails.
- Built-in tones may be synthesized with Web Audio; custom sound plays only after a user gesture due browser autoplay policy. Provide preview and a “tes pengingat” flow.
- Reminder sound is separate from browser Notification permission. Explain browser/OS limitations; do not promise alarms while browser/app is fully closed in a plain web app.
- Allow optional vibration where supported and user enabled.

## R6 — Visual and interaction quality
- Replace generic template feel with a coherent editorial/product design: strong typography hierarchy, deliberate spacing, custom exercise illustrations/icons, subtle motion, meaningful data visualization, clear empty/loading/error states, and consistent components.
- Avoid excessive gradients, glassmorphism, random emoji, stock AI-looking imagery, decorative clutter, and oversized cards everywhere.
- Keep primary actions obvious, tap targets >=44px, responsive 360px–430px and desktop widths, reduced-motion support, visible focus states, and accessible labels.
- Include dark mode art direction; not simply invert colors.

## R7 — Data model and migration
- Extend existing persisted state with `theme`, `soundSettings`, `customExercises`, and versioned schema. Migrate v1 data without losing profile/settings/history. Keep large media blobs in IndexedDB.
- History records include exercise id/name, verification mode, reps/target/unit, duration, status, timestamp, and optional quality summary. Do not store video or raw landmarks.
- Validate every stored field and cap record sizes/counts. Provide export/delete local data actions where practical.

## Acceptance criteria
1. All 11 built-in exercises appear in searchable/grouped catalog and can be opened and started.
2. Custom exercise can be created, edited, deleted, and appears in catalog/history; example media persists across reload and can be deleted.
3. Custom exercise defaults to timer mode; UI never falsely claims arbitrary custom motion is AI-verified.
4. Light/Dark/System themes work on all screens and persist after reload.
5. User can preview and select built-in sound, upload/remove custom audio, toggle sound and set volume.
6. Camera permission is requested only on explicit start; live video and real pose landmarks appear when permission/model/device are available.
7. Squat and Jumping Jack counters increment automatically only after complete valid movement cycles; invalid/incomplete motion does not increment.
8. Supported camera errors are handled with actionable Indonesian guidance; no manual counter is shown outside DEMO mode.
9. Camera stops on end, pause policy, screen exit, and page hide; no raw video/frame/landmark is saved or transmitted.
10. Guided-timer exercises finish from timer, pause/resume correctly, and are clearly distinguished from AI-verified reps.
11. Existing onboarding, reminder, history, profile, quiet hours, and local persistence remain functional after v1→v2 migration.
12. Keyboard navigation, reduced motion, responsive layouts, and color contrast are checked.
13. Test evidence is recorded; never claim a measured AI accuracy threshold without a documented test dataset and results.

## Non-goals for this release
- Medical diagnosis or treatment.
- Generic AI recognition of any user-created movement from one video/example.
- Cloud accounts, social feed, leaderboard, or server-side video processing.
- Guaranteed alarm delivery after browser/app termination without native scheduling or push infrastructure.
