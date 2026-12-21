# IT Move v2 — Implementation Tasks

> **Catatan source v2.4:** Perbaikan source dilakukan langsung. Holistic tracking di semua sesi kamera, custom exercise builder, nada bawaan/upload, popup dan notifikasi sistem browser sudah tersedia di build. Lihat `README.md` dan `docs/TEST-EXECUTION-REPORT.md` untuk detail serta status tes. Tasks di bawah merupakan rencana sejarah/backlog lanjutan, bukan panduan run atau klaim bahwa semua item sudah teruji.

## Phase 0 — Baseline and migration
- [ ] Audit v1 source and preserve all existing flows.
- [ ] Introduce schema version and migration tests for existing user settings/history.
- [ ] Split code into exercise catalog, storage, audio, pose engine, movement rules, and app orchestration (or equivalent clear boundaries).

## Phase 1 — Exercise library
- [ ] Add all 11 built-in exercises and categories from requirements.
- [ ] Add searchable catalog and category filters.
- [ ] Add per-exercise instruction, target editor, duration, difficulty, and safety cue.
- [ ] Ensure timer sessions and rep sessions have distinct UI and history units.

## Phase 2 — Theme and reminder audio
- [ ] Implement Light/Dark/System theme tokens and first-paint theme bootstrap.
- [ ] Add theme selector in Profile; test every screen in both modes.
- [ ] Implement built-in Web Audio tones, volume, preview, enable/disable.
- [ ] Add IndexedDB custom audio upload, size/type validation, replace/remove, playback preview.
- [ ] Add optional vibration and explain browser background limitations.

## Phase 3 — Real camera and pose engine
- [ ] Add camera permission/privacy preflight UI.
- [ ] Integrate pinned MediaPipe Tasks Vision dependency/model.
- [ ] Render actual live camera preview and pose skeleton overlay.
- [ ] Add explicit camera/model/pose readiness and error states.
- [ ] Implement camera cleanup for end, pause, navigation, pagehide, and errors.
- [ ] Remove production manual valid/invalid counter controls; retain only gated DEMO mode.

## Phase 4 — Automatic motion rules
- [ ] Implement angle and landmark visibility utilities with unit tests.
- [ ] Implement squat state machine and duplicate-rep debounce.
- [ ] Implement jumping-jack state machine and duplicate-rep debounce.
- [ ] Implement sit-to-stand cycle state machine.
- [ ] Validate thresholds with recorded test observations; document camera framing and known failure modes.
- [ ] Use timer-guided mode for remaining stretches until their AI validation is proven.

## Phase 5 — Custom exercises
- [ ] Build create/edit/delete form and validation.
- [ ] Support custom target (reps/timed), category, difficulty, instructions, safety cue.
- [ ] Add local example media upload/preview and IndexedDB persistence.
- [ ] Default custom exercise to guided timer.
- [ ] Keep experimental calibration disabled until a meaningful classifier is validated; explain limitation in UI.

## Phase 6 — Quality and release
- [ ] Refresh visual design with consistent typography, iconography, spacing, motion, and responsive states.
- [ ] Test accessibility, reduced motion, focus, contrast, and 44px targets.
- [ ] Test storage migration, history, reminder, quiet hours, theme, sound, and custom exercise persistence.
- [ ] Test Android Chrome camera permissions and lifecycle on real hardware.
- [ ] Run at least 100 manually labelled sessions before making any AI accuracy claim.
- [ ] Update README, QA checklist, demo script, and known limitations from actual test results.
