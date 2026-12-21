# Design Document — IT Move MVP

## 1. Overview
MVP adalah web app mobile-first yang dapat dipasang sebagai PWA. Arsitektur sengaja sederhana: satu halaman HTML dengan beberapa screen section, CSS responsif, JavaScript vanilla untuk state dan alur, `localStorage` untuk persistensi, serta Service Worker untuk cache aset statis.

## 2. Goals and non-goals
### Goals
- Demonstrasi alur pengguna dari onboarding sampai riwayat.
- Countdown, snooze 10 menit, dan quiet hours.
- Tiga jenis latihan sesuai brief.
- Valid/invalid event simulation agar aturan penghitungan dapat diuji.
- Penyimpanan lokal dan kontrol hapus/reset.
- UI Bahasa Indonesia, mobile-first, konsisten dengan identitas visual kelompok.

### Non-goals
- AI pose estimation sungguhan atau pengenalan gerakan dari kamera.
- Akses/rekam kamera.
- Push notification background yang terjamin.
- Akun, server, database cloud, sinkronisasi, analitik.

## 3. Architecture

```text
Browser / PWA
  ├── index.html
  │    └── 9 view sections: onboarding, home, reminder, activities,
  │        instructions, camera-demo, completion, history, profile
  ├── styles.css
  │    └── design tokens + responsive components
  ├── app.js
  │    ├── application state & localStorage
  │    ├── navigation and rendering
  │    ├── reminder scheduler (page-active timer)
  │    ├── exercise session state machine (demo events)
  │    └── history/statistics
  ├── manifest.webmanifest
  └── sw.js (static asset cache)
```

## 4. Main flows
### First-time user
1. Load app → no onboarding flag → onboarding.
2. User enters display name, selects interval (default 60) and preferred exercise.
3. Save state to localStorage; calculate next reminder; show dashboard.

### Reminder
1. Countdown ticks every second while page is running.
2. On expiry: if in quiet hours, set nextAt to quiet end; otherwise show reminder.
3. Start → exercise instructions; Snooze → nextAt now + 10 minutes.

### Exercise demo
1. User opens exercise instructions and activates session view.
2. Non-stretching session initializes counter 0 and timer start timestamp.
3. `valid` demo event increments exactly one; `invalid` event changes only feedback.
4. Pause blocks event increments; resume restores interaction.
5. Counter reaching target completes once; manual end stores incomplete status.
6. Stretching uses a 30-second countdown; pause freezes remaining time.
7. Completion summary is persisted and dashboard/history refresh.

### Data lifecycle
- Settings and summaries stored under a versioned localStorage key.
- No images, videos, camera frames, face data, or pose landmarks persisted.
- Delete history removes only session records.
- Reset removes all IT Move app data for this browser origin.

## 5. Data model

```ts
interface AppState {
  name: string;
  interval: 30 | 45 | 60 | 90;
  exercise: 'squat' | 'jumping-jack' | 'stretching';
  goal: 3 | 5 | 8;
  quietStart: string; // HH:mm
  quietEnd: string;   // HH:mm
  nextAt: string | null; // ISO timestamp
  onboarded: boolean;
  reminderEnabled: boolean;
  history: ActivityRecord[];
}

interface ActivityRecord {
  id: string;
  exerciseId: string;
  exercise: string;
  reps: number; // for stretching, seconds completed
  target: number;
  unit: 'kali' | 'detik';
  durationSeconds: number;
  status: 'Berhasil' | 'Belum tercapai';
  startedAt: string; // ISO timestamp
}
```

## 6. Exercise configuration
- Squat: 10 kali; expected display duration 2–3 menit.
- Jumping Jack: 15 kali; expected display duration 2–3 menit.
- Stretching: 30 detik; timer-based, not repetition-based.
- Exercise metadata and instructional steps must come from a single configuration map in `app.js`.

## 7. UX and visual system
- Base width reference: 390 × 844 px.
- Primary `#22A06B`; navy `#15243A`; background `#F7F9F8`; accent `#DDF5E8`.
- Touch controls should be comfortably tappable; focus states must remain visible.
- Use Indonesian microcopy, short instructional copy, and helpful empty/error states.
- Camera-demo screen must retain clear labels such as `SIMULASI AI` and `PRATINJAU ILUSTRATIF`.

## 8. Error handling
- Invalid localStorage JSON: fall back to safe defaults without crashing.
- Unsupported Notification API: show a user-facing unsupported message.
- Notification permission denied: keep in-app reminder UI working; do not repeatedly prompt.
- Missing/invalid exercise ID: fall back to Squat or show an actionable message.
- Timer callback after completion: guard against duplicate save using a session-finished flag.
- Invalid user-entered names are trimmed and bounded by the input's max length.

## 9. Security and privacy
- No backend/network transmission.
- No external scripts, trackers, or remote font loading.
- Escape user-controlled text in any HTML template; prefer `textContent`.
- No camera API, face recognition, or raw visual data in MVP.
- Browser localStorage is not encrypted; README must state data is local to the browser, not a secure account vault.

## 10. Future AI integration seam (not part of MVP)
When the group is ready to implement actual computer vision:
1. Introduce an explicit camera-permission screen before media access.
2. Use an on-device pose model (e.g., selected after a separate feasibility review).
3. For Squat, begin with a state machine: standing → descending → bottom/threshold → returning → standing; only count one full valid cycle.
4. Gate detections by landmark visibility/confidence and require body framing; do not count low-confidence frames.
5. Keep processing local where feasible; avoid saving frame/video data.
6. Compare every AI decision with manual labels in at least 100 sessions and report accuracy plus error cases. Target in the source brief is ≥90%; do not claim it until measured.

## 11. Operational limitations
- A page timer can be throttled or suspended by the browser/OS in background.
- Browser Notification permission does not equal a reliable scheduled alarm.
- Service Worker asset caching is not a notification scheduler.
- localStorage data is per browser/profile/origin and does not sync across devices.
