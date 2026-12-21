import './native-bridge.js';
import './wellness.js';

(() => {
  'use strict';

  const STORE_KEY = 'itmove_mvp_v1';
  const EXERCISES = {
    'neck-rolls': {
      name: 'Neck Rolls', target: 8, unit: 'kali', duration: 'sekitar 1 menit', icon: '◉', mode: 'manual',
      steps: ['Duduk atau berdiri tegak dengan bahu rileks.', 'Turunkan dagu perlahan ke arah dada.', 'Putar kepala dalam lingkaran kecil dan nyaman; jangan memaksa leher ke belakang.', 'Lakukan 4 putaran searah dan 4 putaran berlawanan arah.']
    },
    'chin-tucks': {
      name: 'Chin Tucks', target: 10, unit: 'kali', duration: 'sekitar 1 menit', icon: '⌃', mode: 'manual',
      steps: ['Duduk tegak dengan pandangan lurus ke depan.', 'Tarik dagu perlahan ke belakang seolah membuat dagu berlipat.', 'Jaga kepala tetap rata, tidak menunduk.', 'Kembali ke posisi awal dan ulangi 10 kali.']
    },
    'shoulder-shrugs-rolls': {
      name: 'Shoulder Shrugs & Rolls', target: 10, unit: 'kali', duration: 'sekitar 1 menit', icon: '↻', mode: 'manual',
      steps: ['Duduk atau berdiri dengan lengan rileks di samping tubuh.', 'Angkat kedua bahu mendekati telinga secara perlahan.', 'Putar bahu ke belakang lalu turunkan.', 'Ulangi dengan gerakan terkontrol sebanyak 10 kali.']
    },
    'wrist-flexor-extensor-stretch': {
      name: 'Wrist Flexor & Extensor Stretch', target: 8, unit: 'kali', duration: 'sekitar 1–2 menit', icon: '✋', mode: 'manual',
      steps: ['Luruskan satu lengan ke depan dengan telapak menghadap ke atas.', 'Dengan tangan lain, tarik jari perlahan ke arah tubuh.', 'Balik telapak menghadap ke bawah dan arahkan jari perlahan ke bawah.', 'Lakukan bergantian pada kedua tangan, 4 gerakan per tangan.']
    },
    'fist-finger-spread': {
      name: 'Fist & Finger Spread', target: 12, unit: 'kali', duration: 'sekitar 1 menit', icon: '✊', mode: 'manual',
      steps: ['Rentangkan kedua tangan di depan tubuh.', 'Kepalkan jari dengan lembut, jangan terlalu kuat.', 'Buka kepalan dan rentangkan jari selebar yang nyaman.', 'Satu kepal-buka dihitung satu repetisi. Ulangi 12 kali.']
    },
    'seated-thoracic-windmills': {
      name: 'Seated Thoracic Windmills / Twist', target: 8, unit: 'kali', duration: 'sekitar 1 menit', icon: '⤺', mode: 'manual',
      steps: ['Duduk tegak dengan kedua telapak kaki menapak.', 'Silangkan tangan di depan dada atau letakkan di bahu.', 'Putar badan bagian atas perlahan ke satu sisi tanpa memaksa pinggang.', 'Kembali ke tengah dan ganti sisi. Lakukan 4 kali tiap sisi.']
    },
    'chest-upper-back-stretch': {
      name: 'Chest & Upper Back Stretch', target: 8, unit: 'kali', duration: 'sekitar 1 menit', icon: '↔', mode: 'manual',
      steps: ['Duduk atau berdiri tegak dengan bahu rileks.', 'Buka dada dengan menarik siku sedikit ke belakang.', 'Kembali, lalu dorong kedua tangan ke depan sambil membulatkan punggung atas dengan lembut.', 'Buka dan bulatkan punggung bergantian sebanyak 8 kali.']
    },
    'half-kneeling-hip-flexor-stretch': {
      name: 'Half-Kneeling Hip Flexor Stretch', target: 8, unit: 'kali', duration: 'sekitar 1–2 menit', icon: '↗', mode: 'manual',
      steps: ['Ambil posisi setengah berlutut dengan satu kaki di depan.', 'Jaga badan tegak dan kencangkan perut dengan ringan.', 'Geser panggul sedikit ke depan sampai terasa regangan nyaman di depan pinggul.', 'Kembali ke posisi awal dan ganti kaki. Lakukan 4 kali tiap sisi.']
    },
    'sit-to-stand-squat': {
      name: 'Sit-to-Stand Squat', target: 10, unit: 'kali', duration: 'sekitar 2 menit', icon: '▴', mode: 'auto',
      steps: ['Duduk di kursi yang kokoh dengan telapak kaki menapak.', 'Condongkan badan sedikit ke depan dan berdiri tanpa terburu-buru.', 'Turunkan badan kembali sampai duduk dengan terkontrol.', 'Pastikan kursi stabil dan lakukan 10 repetisi. Kamera menghitung saat pola tekuk-lurus lutut terlihat.']
    },
    'squat': {
      name: 'Squat', target: 10, unit: 'kali', duration: 'sekitar 2–3 menit', icon: '↘', mode: 'auto',
      steps: ['Berdiri dengan kaki selebar bahu dan pandangan ke depan.', 'Tekuk lutut dan dorong pinggul ke belakang secara perlahan.', 'Turun hanya sejauh yang nyaman sambil menjaga tumit menapak.', 'Kembali berdiri tegak. Kamera menghitung satu repetisi setelah posisi berdiri kembali terdeteksi.']
    },
    'jumping-jack': {
      name: 'Jumping Jack', target: 15, unit: 'kali', duration: 'sekitar 2 menit', icon: '✳', mode: 'auto',
      steps: ['Berdiri tegak dengan kaki rapat dan tangan di samping tubuh.', 'Lompat atau langkahkan kaki ke samping sambil mengangkat kedua tangan.', 'Kembali ke posisi awal dengan kaki rapat dan tangan di samping.', 'Satu gerakan membuka dan menutup dihitung satu repetisi.']
    },
    'push-up': {
      name: 'Push Up', target: 8, unit: 'kali', duration: 'sekitar 1–2 menit', icon: '⬇', mode: 'auto',
      steps: ['Mulai pada posisi plank dengan tangan sedikit lebih lebar dari bahu.', 'Tekuk siku dan turunkan dada secara terkontrol.', 'Dorong kembali sampai siku hampir lurus.', 'Jaga tubuh tetap satu garis; kamera menghitung dari tekuk lalu lurusnya siku.']
    },
    'sit-up': {
      name: 'Sit Up', target: 10, unit: 'kali', duration: 'sekitar 1–2 menit', icon: '↗', mode: 'auto',
      steps: ['Berbaring telentang dengan lutut ditekuk dan telapak kaki menapak.', 'Angkat bahu dan dada ke arah paha dengan nyaman.', 'Turunkan kembali sampai bahu mendekati posisi awal.', 'Kamera menghitung siklus badan turun dan naik; lakukan tanpa menarik leher.']
    },
    'waist-stretch-side': {
      name: 'Stretching Pinggang Kiri & Kanan', target: 8, unit: 'kali', duration: 'sekitar 1 menit', icon: '↔', mode: 'auto',
      steps: ['Berdiri atau duduk tegak dengan panggul menghadap ke depan.', 'Miringkan badan perlahan ke kiri tanpa memutar pinggul.', 'Kembali ke tengah lalu miringkan ke kanan.', 'Satu gerakan kiri dan kanan dihitung sebagai satu repetisi.']
    },
    // Keep the old key so previously saved history can still be read.
    'stretching': {
      name: 'Stretching (riwayat lama)', target: 10, unit: 'kali', duration: 'terpandu', icon: '⌁', mode: 'manual', legacy: true,
      steps: ['Gerakan lama dari versi sebelumnya. Pilih salah satu latihan regangan terbaru di menu Aktivitas.']
    }
  };
  // Exercise IDs are declared below; do not reference the const before initialization.
  const DEFAULTS = { name: 'Pengguna', interval: 60, exercise: 'squat', goal: 5, snoozeMinutes: 10, theme: 'system', accessibilityMode: false, quietStart: '22:00', quietEnd: '07:00', nextAt: null, history: [], onboarded: false, reminderEnabled: false, customExercises: [], reminderSound: 'chime', customSoundKey: null, exerciseTargets: {} };
  // All built-in movements with a supported landmark rule use camera repetition counting.
  const EXERCISE_IDS = Object.keys(EXERCISES).filter(id => !EXERCISES[id].legacy);
  const AUTO_EXERCISES = new Set(['squat','sit-to-stand-squat','jumping-jack','neck-rolls','chin-tucks','shoulder-shrugs-rolls','wrist-flexor-extensor-stretch','fist-finger-spread','seated-thoracic-windmills','chest-upper-back-stretch','half-kneeling-hip-flexor-stretch','push-up','sit-up','waist-stretch-side']);

  EXERCISE_IDS.forEach(id => { EXERCISES[id].mode = AUTO_EXERCISES.has(id) ? 'auto' : 'manual'; });  const LANDMARK = { LEFT_SHOULDER: 11, RIGHT_SHOULDER: 12, LEFT_HIP: 23, RIGHT_HIP: 24, LEFT_KNEE: 25, RIGHT_KNEE: 26, LEFT_ANKLE: 27, RIGHT_ANKLE: 28, LEFT_WRIST: 15, RIGHT_WRIST: 16 };

  let state = loadState();
  let currentScreen = 'onboarding';
  let currentExercise = state.exercise || 'squat';
  let reps = 0;
  let sessionStarted = null;
  let sessionPausedAt = null;
  let totalPausedMs = 0;
  let sessionFinished = false;
  let countdownTimer = null;
  let toastTimer = null;
  let historyFilter = 'daily';
  let holisticLandmarker = null;
  let holisticModule = null;
  let holisticVisionFileset = null;
  let fallbackPoseLandmarker = null;
  let fallbackHandLandmarker = null;
  let fallbackLoadPromise = null;
  let missingBodyHandFrames = 0;
  let fallbackLoadFailed = false;
  let mediaStream = null;
  let cameraFrameId = null;
  let cameraGeneration = 0;
  let lastVideoTime = -1;
  let lastDetectionAt = 0;
  let lastReminderDisplay = null;
  let repPhase = 'start';
  let lastRepAt = 0;
  let modelLoadPromise = null;
  let cameraRunning = false;
  let assetDbPromise = null;
  let activeSoundAudio = null;
  let activeSoundObjectUrl = null;
  let activeSoundContext = null;
  let activeSoundOscillators = new Set();
  let soundPlaybackGeneration = 0;
  let reminderPopupOpen = false;
  let lastHolisticStatus = '';
  let neckBaseline = null;
  let lastPoseLandmarks = null;
  let movementCalibration = null;
  let lastPostureHintAt = 0;
  let postureWarningUntil = 0;
  let cameraFacingMode = 'user';
  let routinePack = null;
  const ROUTINE_PACK_KEY = 'itmove_routine_pack_v1';
  let demoCaptureMode = false, demoCaptureActive = false, demoCaptureFrames = [], lastDemoCaptureAt = 0, pendingDemoName = '', pendingDemoTarget = 8, demoCaptureCountdownTimer = null, lastAcceptedDemoPose = null;

  const $ = id => document.getElementById(id);
  const screens = ['onboarding', 'home', 'reminder', 'activities', 'instructions', 'camera', 'completion', 'history', 'wellness', 'profile'];

  function sanitizeCustomExercises(items) {
    if (!Array.isArray(items)) return [];
    return items.slice(0, 50).map((item, index) => {
      if (!item || typeof item !== 'object') return null;
      const id = typeof item.id === 'string' && /^custom-[a-z0-9-]{6,70}$/i.test(item.id) ? item.id : `custom-restored-${index}`;
      const name = typeof item.name === 'string' ? item.name.trim().slice(0, 48) : '';
      if (!name) return null;
      const target = Math.max(1, Math.min(100, Math.floor(Number(item.target) || 8)));
      const steps = Array.isArray(item.steps) ? item.steps.map(x => String(x).trim().slice(0, 240)).filter(Boolean).slice(0, 8) : [];
      return { id, name, target, unit: 'kali', duration: 'sesuai kebutuhan', icon: '✦', mode: 'manual', custom: true,
        mediaKey: typeof item.mediaKey === 'string' ? item.mediaKey.slice(0, 100) : null,
        poseFrames: Array.isArray(item.poseFrames) ? item.poseFrames.slice(0, 12).map(frame => Array.isArray(frame) ? frame.slice(0, 33).map(p => ({ x: Math.max(0, Math.min(1, Number(p?.x) || 0)), y: Math.max(0, Math.min(1, Number(p?.y) || 0)), z: Math.max(-2, Math.min(2, Number(p?.z) || 0)), visibility: Math.max(0, Math.min(1, Number(p?.visibility) || 0)) })) : []).filter(frame => frame.length >= 25) : [],
        steps: steps.length ? steps : ['Lakukan gerakan secara perlahan dan sesuai kemampuan.', 'Selesaikan target repetisi yang ditentukan.'] };
    }).filter(Boolean);
  }
  function getExercise(id) { return EXERCISES[id] || (state.customExercises || []).find(item => item.id === id) || null; }
  function getTarget(id) {
    const ex = getExercise(id);
    const saved = Number(state.exerciseTargets?.[id]);
    return Number.isInteger(saved) && saved >= 1 && saved <= 100 ? saved : (ex?.target || 8);
  }
  function setTarget(id, value) {
    const target = Math.max(1, Math.min(100, Math.floor(Number(value) || 1)));
    state.exerciseTargets = { ...(state.exerciseTargets || {}), [id]: target };
    saveState();
    return target;
  }
  function allExerciseIds() { return [...EXERCISE_IDS, ...(state.customExercises || []).map(item => item.id)]; }
  function openAssetDb() {
    if (assetDbPromise) return assetDbPromise;
    assetDbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) { reject(new Error('Penyimpanan file tidak didukung browser.')); return; }
      const request = indexedDB.open('itmove-assets-v2', 1);
      request.onupgradeneeded = () => { const db = request.result; if (!db.objectStoreNames.contains('assets')) db.createObjectStore('assets'); };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Gagal membuka penyimpanan file.'));
    });
    return assetDbPromise;
  }
  async function saveAsset(key, blob) {
    const db = await openAssetDb();
    return new Promise((resolve, reject) => { const tx = db.transaction('assets', 'readwrite'); tx.objectStore('assets').put(blob, key); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
  }
  async function readAsset(key) {
    if (!key) return null;
    const db = await openAssetDb();
    return new Promise((resolve, reject) => { const request = db.transaction('assets', 'readonly').objectStore('assets').get(key); request.onsuccess = () => resolve(request.result || null); request.onerror = () => reject(request.error); });
  }
  async function removeAsset(key) {
    if (!key) return;
    try { const db = await openAssetDb(); await new Promise((resolve, reject) => { const tx = db.transaction('assets', 'readwrite'); tx.objectStore('assets').delete(key); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); }); } catch (error) { console.warn('Asset cleanup:', error); }
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { ...DEFAULTS };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { ...DEFAULTS };
      const customExercises = sanitizeCustomExercises(parsed.customExercises);
      const customById = new Map(customExercises.map(item => [item.id, item]));
      const allowedIntervals = [15, 30, 45, 60, 90, 120], allowedSnoozes = [5, 10, 15, 20];
      const safeTime = value => typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : null;
      const history = Array.isArray(parsed.history) ? parsed.history.slice(0, 500).filter(item => {
        return item && typeof item === 'object' && (EXERCISES[item.exerciseId] || customById.has(item.exerciseId)) &&
          ['Berhasil', 'Belum tercapai'].includes(item.status) &&
          Number.isFinite(Number(item.reps)) && Number.isFinite(Number(item.durationSeconds)) &&
          typeof item.startedAt === 'string' && Number.isFinite(new Date(item.startedAt).getTime());
      }).map(item => {
        const ex = EXERCISES[item.exerciseId] || customById.get(item.exerciseId);
        const isLegacyStretch = item.exerciseId === 'stretching';
        const legacyTarget = isLegacyStretch ? 30 : ex.target;
        return {
          id: typeof item.id === 'string' ? item.id.slice(0, 80) : `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
          exerciseId: item.exerciseId,
          exercise: isLegacyStretch ? 'Stretching (versi lama)' : ex.name,
          reps: Math.max(0, Math.min(100, Math.floor(Number(item.reps)))),
          target: isLegacyStretch ? legacyTarget : (Number.isFinite(Number(item.target)) ? Math.max(1, Math.min(100, Number(item.target))) : ex.target),
          unit: isLegacyStretch ? 'detik' : 'kali',
          durationSeconds: Math.max(0, Math.min(86400, Math.floor(Number(item.durationSeconds)))),
          status: item.status,
          startedAt: new Date(item.startedAt).toISOString()
        };
      }) : [];
      const nextAt = typeof parsed.nextAt === 'string' && Number.isFinite(new Date(parsed.nextAt).getTime()) ? new Date(parsed.nextAt).toISOString() : null;
      const savedExercise = parsed.exercise === 'stretching' ? 'shoulder-shrugs-rolls' : (EXERCISES[parsed.exercise] && !EXERCISES[parsed.exercise].legacy) || customById.has(parsed.exercise) ? parsed.exercise : DEFAULTS.exercise;
      return {
        ...DEFAULTS,
        name: typeof parsed.name === 'string' ? parsed.name.trim().slice(0, 32) || DEFAULTS.name : DEFAULTS.name,
        interval: allowedIntervals.includes(Number(parsed.interval)) ? Number(parsed.interval) : DEFAULTS.interval,
        snoozeMinutes: allowedSnoozes.includes(Number(parsed.snoozeMinutes)) ? Number(parsed.snoozeMinutes) : DEFAULTS.snoozeMinutes,
        theme: ['system','light','dark'].includes(parsed.theme) ? parsed.theme : DEFAULTS.theme,
        accessibilityMode: parsed.accessibilityMode === true,
        exercise: savedExercise,
        goal: Number.isFinite(Number(parsed.goal)) ? Math.max(1, Math.min(20, Math.floor(Number(parsed.goal)))) : DEFAULTS.goal,
        quietStart: safeTime(parsed.quietStart) || DEFAULTS.quietStart,
        quietEnd: safeTime(parsed.quietEnd) || DEFAULTS.quietEnd,
        nextAt,
        onboarded: parsed.onboarded === true,
        reminderEnabled: parsed.reminderEnabled === true,
        customExercises,
        exerciseTargets: Object.fromEntries(Object.entries(parsed.exerciseTargets || {}).filter(([id, value]) =>
          (EXERCISES[id] || customById.has(id)) && Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= 100
        ).map(([id, value]) => [id, Number(value)])),
        reminderSound: ['silent','chime','bell','digital','custom'].includes(parsed.reminderSound) ? parsed.reminderSound : 'chime',
        customSoundKey: typeof parsed.customSoundKey === 'string' ? parsed.customSoundKey.slice(0, 100) : null,
        history
      };
    } catch { return { ...DEFAULTS }; }
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch { showToast('Penyimpanan lokal tidak tersedia. Perubahan mungkin tidak tersimpan.'); }
  }
  function applyTheme() {
    const dark = state.theme === 'dark' || (state.theme === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    document.documentElement.classList.toggle('accessibility-mode', state.accessibilityMode === true);
  }
  function showToast(message) {
    const el = $('toast'); el.textContent = message; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function initials(name) { return (name || 'U').trim().charAt(0).toUpperCase() || 'U'; }
  function fmtClock(seconds) {
    const s = Math.max(0, Math.floor(Number(seconds) || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
  function dateKey(date = new Date()) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }
  function sameDate(a, b) { return dateKey(new Date(a)) === dateKey(b); }
  function isWithinQuiet(date) {
    if (!state.quietStart || !state.quietEnd || state.quietStart === state.quietEnd) return false;
    const [sh, sm] = state.quietStart.split(':').map(Number), [eh, em] = state.quietEnd.split(':').map(Number);
    const now = date.getHours() * 60 + date.getMinutes(), start = sh * 60 + sm, end = eh * 60 + em;
    return start < end ? now >= start && now < end : now >= start || now < end;
  }
  function quietEndDate(from) {
    const d = new Date(from), [h, m] = state.quietEnd.split(':').map(Number);
    d.setHours(h, m, 0, 0); if (d <= from) d.setDate(d.getDate() + 1); return d;
  }
  function nextReminderDate(base = new Date()) {
    const d = new Date(base.getTime() + Number(state.interval) * 60000);
    return isWithinQuiet(d) ? quietEndDate(d) : d;
  }
  function ensureNextAt() {
    const now = Date.now();
    const next = state.nextAt ? new Date(state.nextAt).getTime() : NaN;
    const intervalMs = Number(state.interval) * 60000;
    const scheduled = nextReminderDate(new Date(now)).getTime();
    // A long delay is accepted only when it exactly matches the configured quiet-hours end.
    const legitimateQuietDelay = scheduled - now > intervalMs + 60000 && Math.abs(next - scheduled) <= 120000;
    const implausiblyFar = next - now > intervalMs + 60000 && !legitimateQuietDelay;
    if (!Number.isFinite(next) || implausiblyFar || next < now - 24 * 60 * 60 * 1000) {
      state.nextAt = nextReminderDate(new Date(now)).toISOString(); saveState();
      syncNativeReminder();
    }
  }
  function fmtReminderCountdown(seconds) {
    const s = Math.max(0, Math.floor(Number(seconds) || 0));
    if (s >= 3600) {
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    }
    return fmtClock(s);
  }

  function navigate(screen) {
    if (!screens.includes(screen)) return;
    if (screen !== 'reminder' && reminderPopupOpen) closeReminderPopup();
    if (currentScreen === 'camera' && screen !== 'camera') { exitCameraFullscreen(); stopCamera(); }
    if (currentScreen === 'profile' && screen !== 'profile') stopReminderPreview();
    currentScreen = screen;
    screens.forEach(name => $(`screen-${name}`).classList.toggle('active', name === screen));
    const mainNav = ['home', 'activities', 'history', 'wellness'].includes(screen);
    $('bottom-nav').hidden = !mainNav;
    $('topbar').style.display = 'flex';
    const pageLabels = {
      onboarding: 'ON-DEVICE · PENGATURAN AWAL', home: 'SMART MOVEMENT REMINDER',
      reminder: 'MOVEMENT REMINDER', activities: 'PILIH GERAKAN',
      instructions: 'EXERCISE GUIDE', camera: 'AI CAMERA DETECTION',
      completion: 'ACTIVITY COMPLETION', history: 'RIWAYAT & STATISTIK',
      profile: 'PROFILE & PRIVACY', wellness: 'DAILY WELLNESS'
    };
    $('topbar-subtitle').textContent = pageLabels[screen] || 'SMART MOVEMENT REMINDER';
    $('topbar-status').hidden = screen !== 'onboarding';
    $('header-profile').hidden = screen === 'onboarding';
    document.body.dataset.screen = screen;
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === screen));
    if (screen === 'home') renderHome();
    if (screen === 'history') renderHistory();
    if (screen === 'wellness') window.ITMoveWellness?.render();
    if (screen === 'profile') renderProfile();
    if (screen === 'activities') renderActivities();
    $('app-main').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getSmartPlanExercise() {
    const candidates = ['squat', 'jumping-jack', 'sit-to-stand-squat', 'chin-tucks', 'shoulder-shrugs-rolls', 'wrist-flexor-extensor-stretch'];
    const lastDone = new Map();
    for (const item of state.history) {
      if (!item || item.status !== 'Berhasil' || !item.exerciseId) continue;
      const time = new Date(item.startedAt || 0).getTime();
      if (!lastDone.has(item.exerciseId) || time > lastDone.get(item.exerciseId)) lastDone.set(item.exerciseId, time);
    }
    const now = Date.now();
    return candidates.map((id, index) => ({ id, index, age: now - (lastDone.get(id) || 0) }))
      .sort((a, b) => b.age - a.age || a.index - b.index)[0]?.id || state.exercise;
  }

  function renderHome() {
    $('home-name').textContent = state.name || 'Pengguna'; $('header-profile').textContent = initials(state.name);
    $('today-chip').textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date()).toUpperCase();
    $('home-interval').textContent = `SETIAP ${state.interval} MENIT`;
    const today = state.history.filter(x => sameDate(x.startedAt) && x.status === 'Berhasil').length;
    $('daily-count').textContent = today; $('goal-label').textContent = `Target ${state.goal} aktivitas`;
    $('daily-count').nextElementSibling.textContent = `/ ${state.goal} aktivitas`;
    const pct = Math.min(100, Math.round(today / state.goal * 100)); $('daily-percent').textContent = `${pct}%`; $('daily-progress').style.width = `${pct}%`;
    $('daily-message').textContent = today >= state.goal ? 'Target harian tercapai. Pertahankan kebiasaan baikmu!' : today === 0 ? 'Mulai dari satu gerakan kecil hari ini.' : `Bagus! ${Math.max(0, state.goal - today)} aktivitas lagi menuju target harian.`;
    const ex = getExercise(state.exercise) || EXERCISES.squat;
    $('recommended-name').textContent = ex.name; $('recommended-target').textContent = `${getTarget(state.exercise)} ${ex.unit} · ${ex.duration}`;
    const smartId = getSmartPlanExercise(); const smartEx = getExercise(smartId) || ex;
    const smartName = $('smart-plan-name'); if (smartName) smartName.textContent = smartEx.name;
    const smartDetail = $('smart-plan-detail'); if (smartDetail) smartDetail.textContent = `${getTarget(smartId)} ${smartEx.unit} · ${smartEx.duration} · dipilih dari riwayat aktivitasmu`;
    const smartButton = $('start-smart-plan'); if (smartButton) smartButton.dataset.exercise = smartId;
    const weekStart = new Date(); weekStart.setHours(0,0,0,0); weekStart.setDate(weekStart.getDate() - 6);
    const weekItems = state.history.filter(x => x.status === 'Berhasil' && new Date(x.startedAt) >= weekStart);
    const activeDays = new Set(weekItems.map(x => dateKey(new Date(x.startedAt)))).size;
    $('weekly-sessions').textContent = weekItems.length;
    $('weekly-minutes').textContent = Math.round(weekItems.reduce((sum,x) => sum + (Number(x.durationSeconds)||0),0)/60);
    $('weekly-active-days').textContent = `${activeDays}/7`;
    $('weekly-streak-label').textContent = activeDays >= 5 ? 'Konsisten!' : activeDays >= 2 ? 'Teruskan!' : 'Bangun kebiasaan';
    tickCountdown();
  }

  function tickCountdown() {
    if (!state.onboarded || !['home', 'profile', 'activities'].includes(currentScreen)) return;
    ensureNextAt();
    let remain = Math.ceil((new Date(state.nextAt).getTime() - Date.now()) / 1000);
    if (remain <= 0) {
      if (isWithinQuiet(new Date())) {
        state.nextAt = quietEndDate(new Date()).toISOString(); saveState(); syncNativeReminder(); remain = Math.ceil((new Date(state.nextAt).getTime() - Date.now()) / 1000);
      } else { triggerReminder(); return; }
    }
    // Use the absolute deadline, not decrementing a counter, so delayed browser ticks never speed time up.
    if (remain !== lastReminderDisplay) {
      $('countdown').textContent = fmtReminderCountdown(remain);
      lastReminderDisplay = remain;
    }
    const intervalSeconds = Math.max(1, Number(state.interval) * 60);
    const pct = Math.max(0, Math.min(100, 100 - remain / intervalSeconds * 100));
    $('countdown-progress').style.width = `${pct}%`;
  }

  async function syncNativeReminder() {
    const native = window.ITMoveNative;
    if (!native?.isNativePlatform) return;
    try {
      if (!state.onboarded || !state.nextAt) {
        await native.cancelReminder();
        return;
      }
      const ex = getExercise(state.exercise) || EXERCISES.squat;
      await native.scheduleReminder({
        at: state.nextAt,
        title: 'IT Move — Waktunya Bergerak!',
        body: `Yuk, lakukan ${ex.name} ${getTarget(state.exercise)} repetisi. Ambil jeda aktif sejenak.`
      });
    } catch (error) {
      console.warn('Penjadwalan notifikasi native gagal:', error);
    }
  }

  function cancelNativeReminder() {
    const native = window.ITMoveNative;
    if (native?.isNativePlatform) native.cancelReminder().catch(error => console.warn('Pembatalan pengingat native gagal:', error));
  }

  function triggerReminder({ testNotification = false } = {}) {
    state.nextAt = null; saveState(); lastReminderDisplay = null;
    // While the app is visible, the in-app reminder is enough; while hidden,
    // leave the OS-scheduled alarm intact so Android can deliver it in background.
    const nativeForeground = window.ITMoveNative?.isNativePlatform && document.visibilityState === 'visible' && !testNotification;
    if (!window.ITMoveNative?.isNativePlatform || testNotification || nativeForeground) cancelNativeReminder();
    const ex = getExercise(state.exercise) || EXERCISES.squat;
    $('reminder-exercise').textContent = ex.name; $('reminder-target').textContent = `${getTarget(state.exercise)} ${ex.unit} · ${ex.duration}`;
    playReminderSound();
    navigate('reminder');
    showReminderPopup(ex);
    // Native background reminders are already delivered by Android's scheduler.
    // Only the manual test action sends an additional immediate native notification.
    if (!window.ITMoveNative?.isNativePlatform || testNotification) {
      sendDeviceNotification(ex).catch(error => console.warn('Notifikasi perangkat:', error));
    }
  }
  function resetCountdown(minutes = null) {
    const requestedMinutes = minutes === null || minutes === undefined ? state.interval : Number(minutes);
    const safeMinutes = Number.isFinite(requestedMinutes) ? Math.min(120, Math.max(1, requestedMinutes)) : state.interval;
    state.nextAt = new Date(Date.now() + safeMinutes * 60000).toISOString(); saveState(); lastReminderDisplay = null;
    syncNativeReminder();
    if (currentScreen === 'home' || currentScreen === 'profile' || currentScreen === 'activities') tickCountdown();
  }

  function populateExerciseSelects() {
    const ids = allExerciseIds();
    const options = ids.map(id => { const ex = getExercise(id); return `<option value="${escapeHtml(id)}">${escapeHtml(ex.name)} · ${getTarget(id)} repetisi</option>`; }).join('');
    ['welcome-exercise','settings-exercise'].forEach(id => {
      const select = $(id); if (!select) return;
      const current = select.value;
      select.innerHTML = options;
      select.value = ids.includes(current) ? current : (ids.includes(state.exercise) ? state.exercise : 'squat');
    });
  }
  function renderCustomExercises() {
    const list = $('custom-exercise-list'); if (!list) return;
    if (!state.customExercises.length) { list.innerHTML = '<p class="custom-empty">Belum ada gerakan buatanmu. Buat gerakan sendiri di formulir atas.</p>'; return; }
    list.innerHTML = state.customExercises.map(ex => `<article class="custom-exercise-item"><div><strong>${escapeHtml(ex.name)}</strong><small>${getTarget(ex.id)} repetisi · gerakan manual</small></div><button type="button" class="danger-link" data-delete-custom="${escapeHtml(ex.id)}">Hapus</button></article>`).join('');
    list.querySelectorAll('[data-delete-custom]').forEach(button => button.addEventListener('click', async () => {
      const id = button.dataset.deleteCustom, ex = state.customExercises.find(x => x.id === id);
      if (!ex || !confirm(`Hapus gerakan "${ex.name}"?`)) return;
      state.customExercises = state.customExercises.filter(x => x.id !== id);
      if (state.exercise === id) state.exercise = 'squat';
      await removeAsset(ex.mediaKey); saveState(); populateExerciseSelects(); renderCustomExercises(); renderActivities(); renderProfile(); showToast('Gerakan custom dihapus.');
    }));
  }
  async function addCustomExercise(form) {
    const name = $('custom-exercise-name').value.trim();
    const target = Math.max(1, Math.min(100, Math.floor(Number($('custom-exercise-target').value) || 8)));
    const steps = $('custom-exercise-steps').value.split(/\n+/).map(x => x.trim()).filter(Boolean).slice(0, 8);
    const file = $('custom-exercise-demo').files[0];
    if (name.length < 2) { showToast('Nama gerakan minimal 2 karakter.'); return; }
    if (state.customExercises.length >= 50) { showToast('Maksimal 50 gerakan custom. Hapus salah satu untuk menambah lagi.'); return; }
    if (file && (!/^(image|video)\//.test(file.type) || file.size > 12 * 1024 * 1024)) { showToast('Contoh gerakan harus berupa gambar/video maksimal 12 MB.'); return; }
    const id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
    const mediaKey = file ? `exercise-${id}` : null;
    try {
      if (file) await saveAsset(mediaKey, file);
      state.customExercises.push({ id, name, target, unit: 'kali', duration: 'sesuai kebutuhan', icon: '✦', mode: 'manual', custom: true, mediaKey,
        steps: steps.length ? steps : ['Lakukan gerakan secara perlahan dan sesuai kemampuan.', 'Selesaikan target repetisi yang ditentukan.'] });
      saveState(); form.reset(); populateExerciseSelects(); renderCustomExercises(); renderActivities(); showToast('Gerakan custom berhasil ditambahkan.');
    } catch (error) { console.error(error); showToast('Gerakan belum tersimpan. Periksa izin penyimpanan perangkat.'); }
  }
  function loadRoutinePack() {
    try { const v=JSON.parse(localStorage.getItem(ROUTINE_PACK_KEY)||'null'); if(!v||!Array.isArray(v.items))return null; const items=v.items.filter(item=>item&&getExercise(item.id)).map(item=>({id:item.id,target:Math.max(1,Math.min(100,Math.floor(Number(item.target)||getTarget(item.id))))})); return items.length?{name:String(v.name||'Paket Aktivitas').slice(0,40),items}:null; }
    catch { return null; }
  }
  function renderRoutineBuilder() {
    const host=$('routine-exercise-picker'); if(!host) return;
    const current=new Map([...host.querySelectorAll('[data-routine-id]')].map(input=>[input.dataset.routineId,{checked:input.checked,target:Number(host.querySelector(`[data-routine-target="${CSS.escape(input.dataset.routineId)}"]`)?.value)||getTarget(input.dataset.routineId)}]));
    const saved=loadRoutinePack();
    const defaults=new Map((saved?.items||[]).map(item=>[item.id,{checked:true,target:item.target}]));
    const selected=current.size?current:defaults;
    host.innerHTML=allExerciseIds().map(id=>{const ex=getExercise(id),choice=selected.get(id);return `<div class="routine-exercise-row"><input type="checkbox" data-routine-id="${escapeHtml(id)}" aria-label="Pilih ${escapeHtml(ex.name)}" ${choice?.checked?'checked':''}><span class="routine-exercise-name"><strong>${escapeHtml(ex.name)}</strong><small>${escapeHtml(ex.duration||'')}</small></span><span class="routine-target-wrap"><input type="number" min="1" max="100" value="${choice?.target||getTarget(id)}" data-routine-target="${escapeHtml(id)}" aria-label="Target repetisi ${escapeHtml(ex.name)}"><small>repetisi</small></span></div>`}).join('');
    $('routine-pack-status').textContent=saved?`Paket tersimpan: ${saved.name} · ${saved.items.length} gerakan.`:'Belum ada paket tersimpan. Pilih minimal satu gerakan.';
  }
  function collectRoutineItems() {
    return [...document.querySelectorAll('[data-routine-id]:checked')].map(input=>{const id=input.dataset.routineId;const target=Math.max(1,Math.min(100,Math.floor(Number(document.querySelector(`[data-routine-target="${CSS.escape(id)}"]`)?.value)||getTarget(id))));return {id,target};});
  }
  function saveRoutinePack() {
    const items=collectRoutineItems(); if(!items.length){showToast('Pilih minimal satu gerakan untuk paket.');return null;}
    items.forEach(item=>setTarget(item.id,item.target));
    const pack={name:$('routine-pack-name').value.trim().slice(0,40)||'Paket Aktivitas',items,updatedAt:new Date().toISOString()};
    localStorage.setItem(ROUTINE_PACK_KEY,JSON.stringify(pack));
    $('routine-pack-status').textContent=`Paket tersimpan: ${pack.name} · ${items.length} gerakan.`; showToast('Paket gerakan berhasil disimpan.'); return pack;
  }
  function startRoutinePack() {
    const pack=saveRoutinePack(); if(!pack?.items?.length)return;
    routinePack={...pack,index:0}; startNextRoutineExercise();
  }
  function startNextRoutineExercise() {
    if(!routinePack)return;
    if(routinePack.index>=routinePack.items.length){const name=routinePack.name;routinePack=null;showToast(`Paket ${name} selesai!`);navigate('home');return;}
    const item=routinePack.items[routinePack.index++];
    setTarget(item.id,item.target); startExercise(item.id);
    showToast(`${routinePack.name}: gerakan ${routinePack.index} dari ${routinePack.items.length}.`);
  }

  function renderActivities() {
    populateExerciseSelects();
    const query = ($('exercise-search')?.value || '').trim().toLocaleLowerCase('id');
    const matches = allExerciseIds().filter(id => {
      const ex = getExercise(id);
      const haystack = [ex.name, ex.duration, ...(ex.steps || [])].join(' ').toLocaleLowerCase('id');
      return !query || haystack.includes(query);
    });
    $('exercise-list').innerHTML = matches.length ? matches.map(id => {
      const ex = getExercise(id), modeLabel = ex.custom ? 'Gerakan buatanmu' : (ex.mode === 'auto' ? 'Hitung repetisi AI' : 'AI pose + panduan repetisi');
      return `<button class="exercise-option" type="button" data-exercise="${escapeHtml(id)}">
        <span class="option-art">${ex.icon}</span>
        <span class="option-copy"><strong>${escapeHtml(ex.name)}</strong><small>${getTarget(id)} ${ex.unit} · ${escapeHtml(ex.duration)}</small><em>${modeLabel}</em></span>
        <span class="option-arrow">→</span>
      </button>`;
    }).join('') : '<div class="empty-state"><strong>Gerakan tidak ditemukan</strong><p>Coba kata kunci lain, misalnya squat, bahu, atau tangan.</p></div>';
    $('exercise-search-count').textContent = query ? `${matches.length} gerakan ditemukan` : `${matches.length} gerakan tersedia`;
    renderCustomExercises();
    renderRoutineBuilder();
    document.querySelectorAll('.exercise-option').forEach(el => {
      el.classList.toggle('preferred', el.dataset.exercise === state.exercise);
      el.addEventListener('click', () => startExercise(el.dataset.exercise));
    });
  }

  function startExercise(id) {
    const selectedExercise = getExercise(id);
    currentExercise = selectedExercise && !selectedExercise.legacy ? id : 'squat';
    reps = 0; sessionStarted = null; sessionPausedAt = null; totalPausedMs = 0; sessionFinished = false;
    renderInstructions(); navigate('instructions');
  }
  // The preview is a two-pose stickman loop. Each exercise has its own start and
  // movement pose so the guide demonstrates the selected movement before camera use.
  const makePose = (head, neck, shoulders, elbows, wrists, hip, knees, ankles) => ({ head, neck, shoulders, elbows, wrists, hip, knees, ankles });
  const POSE_STAND = makePose(
    [120, 22], [120, 42], [[102, 46], [138, 46]], [[91, 62], [149, 62]],
    [[91, 80], [149, 80]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]]
  );
  const MOVEMENT_POSES = {
    'squat': [POSE_STAND, makePose([120, 49], [120, 68], [[102, 72], [138, 72]], [[83, 79], [157, 79]], [[67, 89], [173, 89]], [120, 105], [[91, 114], [149, 114]], [[76, 147], [164, 147]])],
    'sit-to-stand-squat': [
      makePose([120, 49], [120, 68], [[102, 72], [138, 72]], [[83, 79], [157, 79]], [[67, 89], [173, 89]], [120, 105], [[91, 114], [149, 114]], [[76, 147], [164, 147]]),
      POSE_STAND
    ],
    'jumping-jack': [POSE_STAND, makePose([120, 22], [120, 42], [[102, 46], [138, 46]], [[84, 32], [156, 32]], [[62, 15], [178, 15]], [120, 86], [[91, 112], [149, 112]], [[63, 148], [177, 148]])],
    'shoulder-shrugs-rolls': [POSE_STAND, makePose([120, 22], [120, 34], [[102, 38], [138, 38]], [[91, 53], [149, 53]], [[91, 72], [149, 72]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]])],
    'neck-rolls': [POSE_STAND, makePose([134, 24], [123, 43], [[102, 46], [138, 46]], [[91, 62], [149, 62]], [[91, 80], [149, 80]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]])],
    'chin-tucks': [POSE_STAND, makePose([108, 22], [120, 42], [[102, 46], [138, 46]], [[91, 62], [149, 62]], [[91, 80], [149, 80]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]])],
    'wrist-flexor-extensor-stretch': [POSE_STAND, makePose([120, 22], [120, 42], [[102, 46], [138, 46]], [[80, 47], [160, 47]], [[58, 48], [182, 57]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]])],
    'fist-finger-spread': [
      makePose([120, 22], [120, 42], [[102, 46], [138, 46]], [[82, 48], [158, 48]], [[62, 49], [178, 49]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]]),
      makePose([120, 22], [120, 42], [[102, 46], [138, 46]], [[82, 48], [158, 48]], [[55, 43], [185, 43]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]])
    ],
    'seated-thoracic-windmills': [
      makePose([120, 34], [120, 52], [[102, 56], [138, 56]], [[95, 69], [145, 69]], [[100, 83], [140, 83]], [120, 91], [[102, 119], [138, 119]], [[100, 148], [140, 148]]),
      makePose([139, 33], [130, 52], [[111, 56], [147, 56]], [[108, 69], [155, 66]], [[119, 83], [165, 72]], [120, 91], [[102, 119], [138, 119]], [[100, 148], [140, 148]])
    ],
    'chest-upper-back-stretch': [
      makePose([120, 22], [120, 42], [[102, 46], [138, 46]], [[112, 62], [128, 62]], [[120, 78], [120, 78]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]]),
      makePose([120, 22], [120, 42], [[102, 46], [138, 46]], [[80, 34], [160, 34]], [[58, 30], [182, 30]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]])
    ],
    'half-kneeling-hip-flexor-stretch': [
      makePose([120, 22], [120, 42], [[102, 46], [138, 46]], [[91, 62], [149, 62]], [[91, 80], [149, 80]], [120, 86], [[96, 116], [146, 119]], [[76, 148], [170, 119]]),
      makePose([120, 22], [124, 42], [[106, 46], [142, 46]], [[95, 62], [153, 62]], [[95, 80], [153, 80]], [132, 86], [[103, 116], [146, 119]], [[82, 148], [170, 119]])
    ],
    'waist-stretch-side': [
      POSE_STAND,
      makePose([140, 28], [132, 46], [[112, 49], [148, 45]], [[96, 64], [165, 32]], [[86, 81], [178, 17]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]])
    ],
    'push-up': [
      makePose([205, 60], [190, 63], [[178, 65], [177, 69]], [[163, 80], [164, 86]], [[145, 98], [148, 103]], [105, 72], [[66, 79], [66, 84]], [[28, 86], [28, 91]]),
      makePose([205, 78], [190, 80], [[178, 82], [177, 86]], [[157, 100], [161, 104]], [[143, 111], [147, 114]], [105, 88], [[66, 94], [66, 98]], [[28, 100], [28, 104]])
    ],
    'sit-up': [
      makePose([39, 114], [55, 112], [[65, 109], [68, 114]], [[75, 101], [78, 108]], [[88, 112], [92, 118]], [132, 119], [[163, 101], [166, 107]], [[195, 117], [198, 122]]),
      makePose([92, 55], [101, 69], [[108, 72], [112, 77]], [[91, 86], [103, 91]], [[98, 99], [112, 103]], [132, 119], [[163, 101], [166, 107]], [[195, 117], [198, 122]])
    ]
  };

  function stickmanPoseMarkup(pose, phase) {
    const line = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
    const dot = p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.2"/>`;
    const [sl, sr] = pose.shoulders, [el, er] = pose.elbows, [wl, wr] = pose.wrists;
    const [kl, kr] = pose.knees, [al, ar] = pose.ankles;
    const joints = [pose.neck, sl, sr, el, er, wl, wr, pose.hip, kl, kr, al, ar].map(dot).join('');
    return `<g class="stickman-pose ${phase}"><circle class="stickman-head" cx="${pose.head[0]}" cy="${pose.head[1]}" r="10"/><g class="stickman-lines">${line(pose.head, pose.neck)}${line(pose.neck, pose.hip)}${line(sl, sr)}${line(pose.neck, sl)}${line(pose.neck, sr)}${line(sl, el)}${line(el, wl)}${line(sr, er)}${line(er, wr)}${line(pose.hip, kl)}${line(kl, al)}${line(pose.hip, kr)}${line(kr, ar)}</g><g class="stickman-joints">${joints}</g></g>`;
  }

  function poseFrameToStickman(frame) {
    if (!Array.isArray(frame) || frame.length < 28) return null;
    const point = index => [Math.max(4, Math.min(236, frame[index].x * 240)), Math.max(4, Math.min(160, frame[index].y * 166))];
    const mid = (a,b) => [(a[0]+b[0])/2,(a[1]+b[1])/2];
    const sl=point(11), sr=point(12), el=point(13), er=point(14), wl=point(15), wr=point(16);
    const hl=point(23), hr=point(24), kl=point(25), kr=point(26), al=point(27), ar=point(28);
    const neck=mid(sl,sr), hip=mid(hl,hr), head=[neck[0],Math.max(8,neck[1]-18)];
    return {head,neck,shoulders:[sl,sr],elbows:[el,er],wrists:[wl,wr],hip,knees:[kl,kr],ankles:[al,ar]};
  }

  function movementDemo(ex) {
    const id = currentExercise;
    const poses = MOVEMENT_POSES[id] || [POSE_STAND, makePose([120, 22], [120, 42], [[102, 46], [138, 46]], [[84, 34], [156, 34]], [[65, 21], [175, 21]], [120, 86], [[104, 116], [136, 116]], [[102, 148], [138, 148]])];
    const hints = {
      'squat': 'Berdiri tegak → tekuk lutut dan dorong pinggul ke belakang → berdiri kembali.',
      'sit-to-stand-squat': 'Dari posisi duduk → berdiri dengan terkontrol → duduk kembali.',
      'jumping-jack': 'Kaki membuka dan tangan terangkat → kembali ke posisi rapat.',
      'push-up': 'Turunkan dada dengan menekuk siku → dorong tubuh kembali ke posisi plank.',
      'sit-up': 'Angkat bahu dan dada ke arah paha → turunkan kembali secara perlahan.',
      'waist-stretch-side': 'Miringkan badan ke satu sisi → kembali ke tengah dengan panggul tetap stabil.',
      'neck-rolls': 'Gerakkan kepala dalam lingkaran kecil dan nyaman, tanpa memaksa leher.',
      'chin-tucks': 'Tarik dagu ke belakang dengan kepala tetap rata, lalu lepaskan.',
      'shoulder-shrugs-rolls': 'Angkat bahu perlahan → putar ke belakang dan turunkan.',
      'wrist-flexor-extensor-stretch': 'Luruskan lengan, lalu tekuk pergelangan dengan bantuan tangan satunya.',
      'fist-finger-spread': 'Kepalkan jari dengan lembut → buka dan rentangkan jari.',
      'seated-thoracic-windmills': 'Putar badan bagian atas perlahan ke satu sisi → kembali ke tengah.',
      'chest-upper-back-stretch': 'Buka dada dan tarik siku ke belakang → rilekskan kembali.',
      'half-kneeling-hip-flexor-stretch': 'Dari posisi setengah berlutut, geser panggul perlahan ke depan.'
    };
    const hint = hints[id] || (ex.custom && ex.poseFrames?.length >= 2 ? 'Ilustrasi stickman dibuat dari pose yang kamu peragakan di depan kamera.' : ex.custom ? 'Ikuti langkah gerakan yang kamu buat. Ilustrasi stickman ini merupakan panduan umum.' : 'Ikuti perubahan posisi stickman secara perlahan dan terkontrol.');
    const prop = id === 'sit-to-stand-squat' ? '<g class="demo-props"><path d="M158 82v48m0-27h35v27m-35-8h35m-29 8v18m23-18v18"/><path d="M158 82h35"/></g>' : '<path class="demo-floor" d="M24 151H216"/>';
    return { hint, poses, prop };
  }

  function renderStickmanDemo(ex) {
    const stage = $('instruction-art');
    const demo = movementDemo(ex);
    const frames = Array.isArray(ex.poseFrames) ? ex.poseFrames : [];
    const poses = frames.length >= 2 ? [poseFrameToStickman(frames[0]), poseFrameToStickman(frames[Math.floor((frames.length - 1) / 2)]), poseFrameToStickman(frames[frames.length - 1])].filter(Boolean) : demo.poses;
    stage.dataset.motion = currentExercise;
    stage.setAttribute('aria-label', `Animasi stickman: ${demo.hint}`);
    const poseMarkup = poses.length >= 3
      ? `${stickmanPoseMarkup(poses[0], 'pose-start')}${stickmanPoseMarkup(poses[1], 'pose-move')}${stickmanPoseMarkup(poses[2], 'pose-end')}`
      : `${stickmanPoseMarkup(poses[0], 'pose-start')}${stickmanPoseMarkup(poses[1], 'pose-move')}`;
    stage.innerHTML = `<div class="stickman-demo-top"><span>CONTOH GERAKAN</span><span class="stickman-loop"><i></i> ${frames.length >= 2 ? 'HASIL PERAGAAN' : 'ANIMASI'}</span></div><svg class="stickman-svg" viewBox="0 0 240 166" role="img" aria-hidden="true">${demo.prop}${poseMarkup}</svg><div class="stickman-demo-caption">${escapeHtml(demo.hint)}</div>`;
  }

  function renderInstructions() {
    const ex = getExercise(currentExercise) || EXERCISES.squat;
    renderStickmanDemo(ex);
    $('instructions-title').textContent = `Panduan Gerakan ${ex.name}`;
    const routineProgress=$('routine-progress'); if(routineProgress){routineProgress.hidden=!routinePack;routineProgress.textContent=routinePack?`${routinePack.name} · Gerakan ${routinePack.index} dari ${routinePack.items.length}`:'';}
    if ($('personal-rep-target')) $('personal-rep-target').value = getTarget(currentExercise);
    $('instructions-subtitle').textContent = `Target ${getTarget(currentExercise)} ${ex.unit} · ${ex.duration}`;
    $('instruction-steps').innerHTML = ex.steps.map((s, i) => `<div class="step-item"><span class="step-number">${i + 1}</span><p>${escapeHtml(s)}</p></div>`).join('');
    renderCustomDemo(ex).catch(error => console.warn('Preview gerakan custom:', error));
    $('activate-camera').textContent = ex.mode === 'auto' ? 'Aktifkan Kamera & Mulai' : 'Mulai Hitung Repetisi';
    $('instructions-mode-note').textContent = ex.mode === 'auto'
      ? 'Saat kamera dibuka, AI Holistik langsung melacak pose tubuh, wajah/arah kepala, dan detail jari kedua tangan. Hitung repetisi otomatis digunakan untuk gerakan ini.'
      : currentExercise === 'fist-finger-spread' ? 'AI Holistik menampilkan titik tiap jari dan dapat membantu menghitung pola kepal-buka. Gerakan peregangan lain tetap dicatat manual karena belum memiliki aturan hitung tervalidasi.'
      : 'Kamera AI menganalisis perubahan landmark yang relevan untuk gerakan ini. Pastikan bagian tubuh yang diminta terlihat; bila sudut kamera atau pose tidak sesuai, gunakan tombol tambah repetisi manual.';
  }
  let exercisePreviewUrl = null;
  async function renderCustomDemo(ex) {
    const container = $('custom-demo-preview');
    if (exercisePreviewUrl) { URL.revokeObjectURL(exercisePreviewUrl); exercisePreviewUrl = null; }
    container.innerHTML = ''; container.hidden = true;
    if (!ex?.custom || !ex.mediaKey) return;
    const blob = await readAsset(ex.mediaKey); if (!blob) return;
    exercisePreviewUrl = URL.createObjectURL(blob);
    const media = document.createElement(blob.type.startsWith('video/') ? 'video' : 'img');
    media.src = exercisePreviewUrl; media.alt = `Contoh gerakan ${ex.name}`;
    if (media.tagName === 'VIDEO') { media.controls = true; media.playsInline = true; }
    const label = document.createElement('small'); label.textContent = 'Contoh gerakan yang diunggah — panduan visual saja, bukan materi pelatihan AI.';
    container.append(media, label); container.hidden = false;
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }


  function cameraFullscreenActive() {
    const el = $('screen-camera');
    return document.fullscreenElement === el || document.webkitFullscreenElement === el || el.classList.contains('is-fullscreen-fallback');
  }
  function syncCameraFullscreenUI() {
    const el = $('screen-camera');
    const active = cameraFullscreenActive();
    const button = $('fullscreen-toggle');
    if (!button) return;
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', active ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh');
    button.title = active ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh';
    $('fullscreen-label').textContent = active ? 'Keluar layar penuh' : 'Layar penuh';
    document.body.classList.toggle('camera-fullscreen-fallback', el.classList.contains('is-fullscreen-fallback'));
  }
  async function enterCameraFullscreen() {
    const el = $('screen-camera');
    if (cameraFullscreenActive()) return;
    try {
      if (el.requestFullscreen) {
        try { await el.requestFullscreen({ navigationUI: 'hide' }); }
        catch (_) { await el.requestFullscreen(); }
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else {
        el.classList.add('is-fullscreen-fallback');
      }
    } catch (error) {
      // CSS full-viewport fallback supports browsers that expose but deny Fullscreen API.
      el.classList.add('is-fullscreen-fallback');
      showToast('Mode layar penuh browser tidak tersedia. Tampilan penuh alternatif diaktifkan.');
    }
    syncCameraFullscreenUI();
  }
  async function exitCameraFullscreen() {
    const el = $('screen-camera');
    const nativeFullscreen = document.fullscreenElement === el || document.webkitFullscreenElement === el;
    if (nativeFullscreen) {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch (_) { /* The browser may already have exited fullscreen. */ }
    }
    el.classList.remove('is-fullscreen-fallback');
    syncCameraFullscreenUI();
  }
  function toggleCameraFullscreen() {
    if (cameraFullscreenActive()) exitCameraFullscreen();
    else enterCameraFullscreen();
  }

  async function beginCamera() {
    stopCamera();
    cameraFacingMode = 'user';
    if ($('camera-switch')) $('camera-switch').textContent = 'Kamera belakang';
    reps = 0; sessionPausedAt = null; totalPausedMs = 0; sessionFinished = false;
    sessionStarted = Date.now(); movementCalibration = null; lastPoseLandmarks = null; lastPostureHintAt = 0; repPhase = 'start'; lastRepAt = 0; lastVideoTime = -1; lastDetectionAt = 0; lastHolisticStatus = ''; neckBaseline = null; missingBodyHandFrames = 0; fallbackLoadFailed = false;
    const ex = getExercise(currentExercise) || EXERCISES.squat;
    $('camera-title').textContent = 'Deteksi Pose Holistik';
    $('camera-exercise').textContent = ex.name;
    $('camera-preview').style.display = 'grid';
    $('ai-badge').innerHTML = '<i></i> MENYIAPKAN KAMERA';
    $('demo-control-label').textContent = 'AI HOLISTIK · TUBUH · WAJAH/LEHER · JARI TANGAN';
    $('simulate-valid').textContent = '+ Tambah repetisi manual'; $('simulate-valid').disabled = false;
    $('retry-camera').hidden = false; $('camera-video').hidden = false;
    $('camera-placeholder').hidden = false;
    $('camera-status').textContent = 'Meminta izin kamera…';
    $('camera-hint').textContent = '';
    $('rep-target').textContent = `/ ${getTarget(currentExercise)}`; renderRepCount();
    $('rep-progress-wrap').hidden = false;
    $('camera-preview').classList.remove('camera-error');
    setFeedback('success', 'Menyiapkan satu model Holistic untuk tubuh, wajah/leher, dan seluruh jari kedua tangan. Gunakan pencahayaan dari depan dan pastikan tubuh masuk bingkai.', 'Menyiapkan AI Holistik');
    navigate('camera');
    $('custom-capture-panel').hidden = !demoCaptureMode;
    $('session-bottom-dock').hidden = demoCaptureMode;
    $('calibration-panel')?.toggleAttribute('hidden', demoCaptureMode);
    await connectCamera();
  }

  async function beginDemoCapture() {
    const name = $('custom-exercise-name').value.trim();
    if (name.length < 2) { showToast('Isi nama gerakan terlebih dahulu.'); $('custom-exercise-name').focus(); return; }
    if (state.customExercises.length >= 50) { showToast('Maksimal 50 gerakan custom.'); return; }
    pendingDemoName = name;
    pendingDemoTarget = Math.max(1, Math.min(100, Math.floor(Number($('custom-exercise-target').value)||8)));
    clearInterval(demoCaptureCountdownTimer); demoCaptureCountdownTimer = null;
    demoCaptureMode = true; demoCaptureActive = false; demoCaptureFrames = []; lastDemoCaptureAt = 0; lastAcceptedDemoPose = null;
    currentExercise = 'squat';
    $('capture-frame-count').textContent = '0 pose tertangkap';
    $('capture-save').disabled = true; $('capture-record-stop').disabled = true; $('capture-record-start').disabled = false;
    $('capture-instruction').textContent = 'Pastikan seluruh tubuh terlihat. Tekan Mulai peragaan, lalu lakukan gerakan perlahan selama beberapa detik.';
    $('custom-capture-panel').hidden = false;
    $('custom-capture-status').textContent = 'Kamera dibuka untuk merekam titik pose. Video tidak disimpan.';
    await beginCamera();
  }
  function startDemoCaptureRecording() {
    if (!cameraRunning || !holisticLandmarker) { showToast('Tunggu sampai model AI dan kamera siap.'); return; }
    clearInterval(demoCaptureCountdownTimer); demoCaptureActive = false; demoCaptureFrames = []; lastAcceptedDemoPose = null;
    $('capture-record-start').disabled = true; $('capture-record-stop').disabled = true; $('capture-save').disabled = true;
    let remaining = 5;
    $('capture-instruction').textContent = 'Bersiaplah. Peragaan dimulai setelah hitung mundur selesai.';
    $('capture-frame-count').textContent = `Mulai dalam ${remaining} detik`;
    demoCaptureCountdownTimer = setInterval(() => {
      remaining -= 1;
      if (remaining > 0) { $('capture-frame-count').textContent = `Mulai dalam ${remaining} detik`; return; }
      clearInterval(demoCaptureCountdownTimer); demoCaptureCountdownTimer = null;
      demoCaptureActive = true; lastDemoCaptureAt = 0;
      $('capture-record-stop').disabled = false;
      $('capture-instruction').textContent = 'Mulai bergerak perlahan. Sistem hanya menyimpan pose dengan perubahan yang cukup jelas.';
      $('capture-frame-count').textContent = 'Merekam · 0 pose tertangkap';
    }, 1000);
  }
  function stopDemoCaptureRecording() {
    clearInterval(demoCaptureCountdownTimer); demoCaptureCountdownTimer = null; demoCaptureActive = false;
    $('capture-record-start').disabled = false; $('capture-record-stop').disabled = true;
    $('capture-save').disabled = demoCaptureFrames.length < 2;
    $('capture-instruction').textContent = demoCaptureFrames.length >= 2
      ? 'Pose berhasil ditangkap. Simpan untuk membuat langkah dan ilustrasi stickman.'
      : 'Belum cukup pose. Ulangi peragaan dengan seluruh tubuh terlihat.';
  }
  function generatedSteps(frames) {
    const first=frames[0], last=frames[Math.floor((frames.length-1)/2)] || frames[frames.length-1];
    const delta=(i,axis='y')=>Math.abs((last?.[i]?.[axis]||0)-(first?.[i]?.[axis]||0));
    const changes=[];
    if (delta(15)+delta(16)>.16) changes.push('Perhatikan perubahan posisi kedua tangan dan lengan sesuai contoh peragaan.');
    if (delta(25)+delta(26)>.12) changes.push('Ikuti perubahan posisi lutut dan kaki secara perlahan, tanpa memaksakan rentang gerak.');
    if (delta(11)+delta(12)+delta(23)+delta(24)>.16) changes.push('Jaga badan dan bahu tetap terkendali saat berpindah dari posisi awal ke posisi akhir.');
    return ['Mulai dari posisi awal yang terekam pada ilustrasi pertama.', ...(changes.length?changes:['Ikuti perpindahan posisi tubuh yang terekam pada contoh gerakan.']), 'Kembali ke posisi awal secara perlahan untuk menyelesaikan satu siklus.'];
  }
  function saveDemoCapture() {
    if (demoCaptureFrames.length < 2) { showToast('Rekam minimal dua pose terlebih dahulu.'); return; }
    const id=`custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
    const frames=demoCaptureFrames.slice(0,12);
    state.customExercises.push({ id, name: pendingDemoName, target: pendingDemoTarget, unit:'kali', duration:'sesuai kebutuhan', icon:'✦', mode:'manual', custom:true, mediaKey:null, poseFrames:frames, steps:generatedSteps(frames) });
    saveState(); demoCaptureMode=false; demoCaptureActive=false; stopCamera();
    $('custom-capture-panel').hidden=true; $('session-bottom-dock').hidden=false; $('calibration-panel')?.removeAttribute('hidden');
    $('custom-capture-status').textContent='Peragaan tersimpan. Langkah dan ilustrasi stickman dibuat dari titik pose.';
    $('custom-exercise-form').reset(); populateExerciseSelects(); renderCustomExercises(); renderActivities();
    navigate('activities'); showToast('Gerakan tersimpan dengan ilustrasi stickman hasil peragaan.');
  }
  function cancelDemoCapture() {
    clearInterval(demoCaptureCountdownTimer); demoCaptureCountdownTimer=null; demoCaptureMode=false; demoCaptureActive=false; demoCaptureFrames=[]; lastAcceptedDemoPose=null;
    stopCamera(); $('custom-capture-panel').hidden=true; $('session-bottom-dock').hidden=false; $('calibration-panel')?.removeAttribute('hidden');
    navigate('activities');
  }

  async function connectCamera() {
    const generation = ++cameraGeneration;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraUnavailable('Browser tidak mendukung akses kamera. Gunakan localhost/HTTPS dan browser terbaru.'); return;
    }
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      setCameraUnavailable('Kamera membutuhkan alamat HTTPS atau localhost. Buka aplikasi lewat http://localhost:3000.'); return;
    }
    try {
      $('camera-status').textContent = 'Menghubungkan kamera…';
      const dimensions={width:{ideal:1280},height:{ideal:720},frameRate:{ideal:24,max:30}};
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({audio:false,video:{...dimensions,facingMode:cameraFacingMode==='environment'?{exact:'environment'}:{ideal:'user'}}});
      } catch (preferredError) {
        if (!['OverconstrainedError','TypeError','NotFoundError'].includes(preferredError?.name)) throw preferredError;
        try { mediaStream = await navigator.mediaDevices.getUserMedia({audio:false,video:{...dimensions,facingMode:{ideal:cameraFacingMode}}}); }
        catch (fallbackError) {
          if (!['OverconstrainedError','TypeError','NotFoundError'].includes(fallbackError?.name)) throw fallbackError;
          mediaStream = await navigator.mediaDevices.getUserMedia({audio:false,video:true});
        }
      }
      if (generation !== cameraGeneration || currentScreen !== 'camera') { mediaStream.getTracks().forEach(t => t.stop()); return; }
      const video = $('camera-video');
      video.srcObject = mediaStream; video.muted = true; video.playsInline = true;
      await video.play();
      cameraRunning = true;
      $('camera-placeholder').hidden = true;
      $('camera-status').textContent = 'Kamera aktif. Mundur sedikit agar kepala, badan, kedua tangan, dan kaki masuk bingkai.';
      $('retry-camera').textContent = 'Matikan kamera'; $('ai-badge').innerHTML = '<i></i> KAMERA AKTIF';

      await loadHolisticModel(generation);
      if (generation !== cameraGeneration || !cameraRunning) return;
      $('ai-badge').innerHTML = '<i></i> AI HOLISTIC · LIVE';
      $('camera-status').textContent = 'Deteksi holistik aktif: kerangka tubuh, mesh wajah, leher, dan titik jari tangan.';
      cameraLoop(generation);
    } catch (error) {
      const message = error?.message && /model AI Holistik|HolisticLandmarker/i.test(error.message) ? error.message : cameraErrorMessage(error);
      if (cameraRunning && mediaStream) setCameraModelUnavailable(message); else setCameraUnavailable(message);
    }
  }

  function setCameraModelUnavailable(message) {
    $('camera-status').textContent = message;
    $('camera-hint').textContent = 'Pratinjau kamera tetap aktif. Tekan Coba Model AI Lagi untuk memuat ulang model wajah, tangan, dan pose.';
    $('camera-preview').classList.add('camera-error');
    $('ai-badge').innerHTML = '<i></i> KAMERA AKTIF · AI GAGAL';
    $('retry-camera').textContent = 'Coba Model AI Lagi';
    setFeedback('warning', message, 'Model AI belum aktif');
  }
  function cameraErrorMessage(error) {
    if (error && (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError')) return 'Izin kamera ditolak. Izinkan kamera untuk situs ini dari ikon gembok di address bar, lalu tekan Coba Kamera Lagi.';
    if (error && (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError')) return 'Kamera tidak ditemukan. Periksa apakah perangkat memiliki kamera yang terhubung.';
    if (error && (error.name === 'NotReadableError' || error.name === 'TrackStartError')) return 'Kamera sedang dipakai aplikasi lain. Tutup aplikasi kamera/meeting lain, lalu coba lagi.';
    if (error && error.name === 'OverconstrainedError') return 'Pengaturan kamera tidak didukung perangkat. Coba kamera default atau browser lain.';
    return `Kamera gagal dibuka (${error?.name || 'error'}). Kamu tetap bisa menghitung repetisi manual.`;
  }

  function setCameraUnavailable(message) {
    cameraRunning = false;
    stopPoseLoopOnly();
    if (mediaStream) { mediaStream.getTracks().forEach(track => track.stop()); mediaStream = null; }
    const failedVideo = $('camera-video'); if (failedVideo) failedVideo.srcObject = null;
    if (holisticLandmarker) { try { holisticLandmarker.close(); } catch (_) { /* already closed */ } }
    holisticLandmarker = null; closePoseHandFallbacks();
    $('camera-placeholder').hidden = false;
    $('camera-placeholder').textContent = 'KAMERA BELUM AKTIF';
    $('camera-status').textContent = message;
    $('camera-hint').textContent = 'Gunakan tombol “Tambah repetisi manual” untuk melanjutkan sesi tanpa kamera.';
    $('camera-preview').classList.add('camera-error');
    $('ai-badge').innerHTML = '<i></i> MODE MANUAL';
    $('retry-camera').textContent = 'Coba Kamera Lagi';
    setFeedback('warning', message, 'Kamera tidak tersedia');
  }

  async function loadHolisticModel(generation) {
    if (holisticLandmarker) return;
    // Reuse an in-flight initialization. A retry waits for the stale attempt
    // to close its model before starting another instance, avoiding GPU leaks.
    if (modelLoadPromise) {
      try { await modelLoadPromise; } catch (_) { /* the current generation may retry below */ }
      if (holisticLandmarker) return;
      if (generation !== cameraGeneration || !cameraRunning) return;
    }
    const loadPromise = (async () => {
      $('camera-status').textContent = 'Memuat MediaPipe Holistic: 33 titik tubuh, 478 titik wajah, dan 21 titik pada setiap tangan…';
      const version = '1.2.2';
      try {
        // Official unified Web Holistic task: face, pose, left and right hands
        // are returned in one synchronized result for each video frame.
        holisticModule = await import(/* @vite-ignore */ `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${version}/vision_bundle.mjs`);
        const { HolisticLandmarker, FilesetResolver } = holisticModule;
        if (!HolisticLandmarker || !FilesetResolver) throw new Error('HolisticLandmarker tidak tersedia pada library MediaPipe yang dimuat.');
        const vision = await FilesetResolver.forVisionTasks(`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${version}/wasm`);
      holisticVisionFileset = vision;
        const modelAssetPath = 'https://storage.googleapis.com/mediapipe-models/holistic_landmarker/holistic_landmarker/float16/1/holistic_landmarker.task';
        const options = delegate => ({
          baseOptions: { modelAssetPath, delegate }, runningMode: 'VIDEO',
          minFaceDetectionConfidence: .4, minFacePresenceConfidence: .4, minFaceSuppressionThreshold: .3,
          minPoseDetectionConfidence: .32, minPosePresenceConfidence: .32, minPoseSuppressionThreshold: .3,
          minHandLandmarksConfidence: .32, outputFaceBlendshapes: false, outputPoseSegmentationMasks: false
        });
        let created;
        try { created = await HolisticLandmarker.createFromOptions(vision, options('GPU')); }
        catch (gpuError) {
          console.warn('Holistic GPU init failed; retrying on CPU:', gpuError);
          created = await HolisticLandmarker.createFromOptions(vision, options('CPU'));
        }
        if (generation !== cameraGeneration || !cameraRunning) {
          try { created.close(); } catch (_) { /* stale model */ }
          return;
        }
        holisticLandmarker = created;
      } catch (error) {
        console.error('Holistic model initialization failed:', error);
        throw new Error('Model Holistic tubuh/wajah/tangan gagal dimuat. Periksa koneksi internet, lalu tekan Coba Kamera Lagi.');
      }
    })();
    modelLoadPromise = loadPromise;
    try { await loadPromise; }
    finally { if (modelLoadPromise === loadPromise) modelLoadPromise = null; }
  }

  async function loadPoseHandFallbacks(generation) {
    if (fallbackPoseLandmarker && fallbackHandLandmarker) return;
    if (fallbackLoadPromise) return fallbackLoadPromise;
    if (!holisticModule || !holisticVisionFileset) return;
    const loadPromise = (async () => {
      const { PoseLandmarker, HandLandmarker } = holisticModule;
      if (!PoseLandmarker || !HandLandmarker) throw new Error('Task fallback pose/tangan tidak tersedia.');
      const poseModel = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
      const handModel = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
      const makePoseOptions = delegate => ({
        baseOptions: { modelAssetPath: poseModel, delegate }, runningMode: 'VIDEO', numPoses: 1,
        minPoseDetectionConfidence: .25, minPosePresenceConfidence: .25, minTrackingConfidence: .25
      });
      const makeHandOptions = delegate => ({
        baseOptions: { modelAssetPath: handModel, delegate }, runningMode: 'VIDEO', numHands: 2,
        minHandDetectionConfidence: .25, minHandPresenceConfidence: .25, minTrackingConfidence: .25
      });
      let pose = null, hands = null;
      try {
        try {
          pose = await PoseLandmarker.createFromOptions(holisticVisionFileset, makePoseOptions('GPU'));
          hands = await HandLandmarker.createFromOptions(holisticVisionFileset, makeHandOptions('GPU'));
        } catch (gpuError) {
          try { pose?.close(); } catch (_) {}
          try { hands?.close(); } catch (_) {}
          pose = await PoseLandmarker.createFromOptions(holisticVisionFileset, makePoseOptions('CPU'));
          hands = await HandLandmarker.createFromOptions(holisticVisionFileset, makeHandOptions('CPU'));
        }
        if (generation !== cameraGeneration || !cameraRunning) {
          try { pose.close(); } catch (_) {}
          try { hands.close(); } catch (_) {}
          return;
        }
        fallbackPoseLandmarker = pose;
        fallbackHandLandmarker = hands;
        $('camera-hint').textContent = 'Mode pemulihan deteksi aktif untuk tubuh dan tangan. Jaga tubuh/telapak tetap di dalam bingkai.';
      } catch (error) {
        try { pose?.close(); } catch (_) {}
        try { hands?.close(); } catch (_) {}
        console.warn('Pose/hand fallback unavailable:', error);
        throw error;
      }
    })();
    fallbackLoadPromise = loadPromise;
    try { await loadPromise; }
    finally { if (fallbackLoadPromise === loadPromise) fallbackLoadPromise = null; }
  }

  function closePoseHandFallbacks() {
    for (const task of [fallbackPoseLandmarker, fallbackHandLandmarker]) {
      if (task) { try { task.close(); } catch (_) { /* already closed */ } }
    }
    fallbackPoseLandmarker = null;
    fallbackHandLandmarker = null;
    missingBodyHandFrames = 0;
    fallbackLoadFailed = false;
  }

  function applyFallbackHandResults(result) {
    const mapped = { left: [], right: [] };
    const hands = result?.landmarks || [];
    const handedness = result?.handedness || result?.handednesses || [];
    hands.forEach((landmarks, index) => {
      const category = handedness[index]?.[0]?.categoryName?.toLowerCase?.() || '';
      if (category.includes('left') && !mapped.left.length) mapped.left = landmarks;
      else if (category.includes('right') && !mapped.right.length) mapped.right = landmarks;
      else if (!mapped.left.length) mapped.left = landmarks;
      else if (!mapped.right.length) mapped.right = landmarks;
    });
    return mapped;
  }

  function torsoLeanMetric(pose) {
    if (!pose || pose.length < 25 || !pose[11] || !pose[12] || !pose[23] || !pose[24]) return null;
    const shoulderX = (pose[11].x + pose[12].x) / 2;
    const hipX = (pose[23].x + pose[24].x) / 2;
    const shoulderY = (pose[11].y + pose[12].y) / 2;
    const hipY = (pose[23].y + pose[24].y) / 2;
    const vertical = Math.abs(hipY - shoulderY);
    if (vertical < .08) return null;
    return (shoulderX - hipX) / vertical;
  }
  function calibrateMovement() {
    const metric = torsoLeanMetric(lastPoseLandmarks);
    if (!Number.isFinite(metric)) {
      showToast('Belum ada pose tubuh yang terbaca. Posisikan bahu dan pinggul di dalam kamera.');
      return;
    }
    movementCalibration = { torsoLean: metric, at: Date.now() }; postureWarningUntil = 0;
    const status = $('calibration-status');
    if (status) status.textContent = 'Kalibrasi tersimpan. Pertahankan gerakan terkontrol.';
    $('camera-hint').textContent = 'Posisi netral tersimpan. AI akan membandingkan kemiringan badan dengan posisi awalmu.';
    showToast('Kalibrasi posisi berhasil disimpan.');
  }
  function evaluatePostureGuidance(pose) {
    if (!movementCalibration || !['squat','sit-to-stand-squat','push-up','sit-up'].includes(currentExercise)) return;
    const metric = torsoLeanMetric(pose);
    if (!Number.isFinite(metric)) return;
    const delta = Math.abs(metric - movementCalibration.torsoLean);
    if (delta > .42 && Date.now() - lastPostureHintAt > 2400) {
      lastPostureHintAt = Date.now(); postureWarningUntil = Date.now() + 2400;
      $('camera-hint').textContent = 'Umpan balik postur: badan tampak lebih condong dari posisi kalibrasi. Kurangi rentang gerak dan jaga kontrol.';
      setFeedback('warning', 'Perubahan kemiringan badan cukup besar dibanding posisi awal. Sesuaikan gerakan dengan nyaman.', 'Periksa postur');
    }
  }

  function cameraLoop(generation) {
    if (cameraFrameId) cancelAnimationFrame(cameraFrameId);
    const video = $('camera-video'), canvas = $('pose-canvas'), ctx = canvas.getContext('2d');
    const loop = () => {
      if (generation !== cameraGeneration || !cameraRunning || currentScreen !== 'camera') { cameraFrameId = null; return; }
      if (video.readyState >= 2 && video.videoWidth > 0 && video.currentTime !== lastVideoTime && performance.now() - lastDetectionAt >= 75) {
        lastVideoTime = video.currentTime; lastDetectionAt = performance.now();
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) { canvas.width = video.videoWidth; canvas.height = video.videoHeight; }
        try {
          const timestamp = Math.max(1, Math.round(performance.now()));
          const result = holisticLandmarker.detectForVideo(video, timestamp);
          let pose = result.poseLandmarks?.[0] || [];
          const face = result.faceLandmarks?.[0] || [];
          let leftHand = result.leftHandLandmarks?.[0] || [];
          let rightHand = result.rightHandLandmarks?.[0] || [];
          const needsPoseFallback = pose.length < 25;
          const needsHandFallback = leftHand.length < 21 || rightHand.length < 21;
          if (needsPoseFallback || needsHandFallback) missingBodyHandFrames++;
          else missingBodyHandFrames = 0;
          if (missingBodyHandFrames >= 6 && !fallbackPoseLandmarker && !fallbackLoadPromise && !fallbackLoadFailed) {
            loadPoseHandFallbacks(generation).catch(error => {
              fallbackLoadFailed = true;
              if (generation === cameraGeneration && cameraRunning) {
                $('camera-hint').textContent = 'Model utama masih berjalan; pemulihan deteksi tambahan tidak tersedia pada perangkat ini.';
                console.warn(error);
              }
            });
          }
          if (fallbackPoseLandmarker && needsPoseFallback) {
            const backupPose = fallbackPoseLandmarker.detectForVideo(video, timestamp);
            if (backupPose.landmarks?.[0]?.length >= 25) pose = backupPose.landmarks[0];
          }
          if (fallbackHandLandmarker && needsHandFallback) {
            const backupHands = applyFallbackHandResults(fallbackHandLandmarker.detectForVideo(video, timestamp));
            if (leftHand.length < 21 && backupHands.left.length >= 21) leftHand = backupHands.left;
            if (rightHand.length < 21 && backupHands.right.length >= 21) rightHand = backupHands.right;
          }
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          drawHolistic(ctx, pose, face, leftHand, rightHand, canvas.width, canvas.height);
          const detected = {
            body: pose.length >= 25,
            face: face.length >= 200,
            hands: (leftHand.length >= 21 ? 1 : 0) + (rightHand.length >= 21 ? 1 : 0),
            pose, face, leftHand, rightHand
          };
          lastPoseLandmarks = pose;
          const neck = getNeckMetrics(pose, face);
          if (neck && !neckBaseline) neckBaseline = { ...neck };
          const neckDelta = neck && neckBaseline ? {
            axis: angleDelta(neck.neckAxis, neckBaseline.neckAxis),
            roll: angleDelta(neck.faceRoll, neckBaseline.faceRoll),
            yaw: neck.yawIndex - neckBaseline.yawIndex
          } : null;
          updateHolisticStatus({ ...detected, neck, neckDelta });
          if (demoCaptureMode && demoCaptureActive && pose.length >= 29 && Date.now() - lastDemoCaptureAt >= 850 && demoCaptureFrames.length < 12) {
            const candidate = pose.slice(0,33).map(p => ({ x: Number(p.x)||0, y: Number(p.y)||0, z: Number(p.z)||0, visibility: Number(p.visibility ?? p.presence)||0 }));
            const visible = [11,12,15,16,23,24,25,26,27,28].filter(i => candidate[i] && candidate[i].visibility >= .55).length;
            const displacement = lastAcceptedDemoPose ? [11,12,15,16,23,24,25,26,27,28].reduce((sum,i) => sum + Math.hypot(candidate[i].x-lastAcceptedDemoPose[i].x, candidate[i].y-lastAcceptedDemoPose[i].y),0) / 10 : 1;
            // Ignore low-confidence or near-identical frames; this prevents camera jitter from filling the sample set.
            if (visible >= 6 && (!lastAcceptedDemoPose || displacement >= .035)) {
              demoCaptureFrames.push(candidate); lastAcceptedDemoPose = candidate; lastDemoCaptureAt = Date.now();
              $('capture-frame-count').textContent = `${demoCaptureFrames.length} pose tertangkap`;
              $('capture-save').disabled = demoCaptureFrames.length < 2;
              if (demoCaptureFrames.length >= 12) stopDemoCaptureRecording();
            }
          }
          if (!demoCaptureMode) {
            evaluatePostureGuidance(pose);
            if ((detected.body || (currentExercise === 'fist-finger-spread' && detected.hands > 0)) && !sessionPausedAt && !sessionFinished) evaluateRepetition(pose, { leftHand, rightHand, face });
          }
        } catch (error) {
          console.warn('Holistic frame skipped:', error);
          $('camera-status').textContent = 'Frame AI terlewat. Sistem mencoba mendeteksi ulang pada frame berikutnya.';
        }
      }
      cameraFrameId = requestAnimationFrame(loop);
    };
    cameraFrameId = requestAnimationFrame(loop);
  }
  function drawLine(ctx, points, indexes, width, height, color, lineWidth = 2) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [a,b] of indexes) { const p = points[a], q = points[b]; if (!p || !q) continue;
      ctx.beginPath(); ctx.moveTo(p.x * width, p.y * height); ctx.lineTo(q.x * width, q.y * height); ctx.stroke(); }
    ctx.restore();
  }
  function drawDots(ctx, points, width, height, color, radius = 2.3) {
    if (!points?.length) return; ctx.save(); ctx.fillStyle = color;
    points.forEach((p, i) => { if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return;
      const r = radius; ctx.beginPath(); ctx.arc(p.x * width, p.y * height, r, 0, Math.PI * 2); ctx.fill(); }); ctx.restore();
  }
  const HAND_CONNECTIONS = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
  const FACE_OVAL = [[10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]];
  const POSE_CONNECTIONS_FALLBACK = [
    [11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],
    [12,14],[14,16],[16,18],[16,20],[16,22],[18,20],
    [11,23],[12,24],[23,24],[23,25],[25,27],[27,29],[29,31],[27,31],
    [24,26],[26,28],[28,30],[30,32],[28,32]
  ];
  function drawHolistic(ctx, pose, face, leftHand, rightHand, width, height) {
    const DrawingUtils = holisticModule?.DrawingUtils;
    const PoseClass = holisticModule?.PoseLandmarker;
    const FaceClass = holisticModule?.FaceLandmarker;
    const HandClass = holisticModule?.HandLandmarker;
    let drawing = null;
    if (DrawingUtils) { try { drawing = new DrawingUtils(ctx); } catch (_) { drawing = null; } }

    // Full skeleton: shoulders, elbows, wrists, hips, knees, ankles and feet.
    if (pose.length >= 25) {
      let rendered = false;
      if (drawing && PoseClass?.POSE_CONNECTIONS) {
        try {
          drawing.drawConnectors(pose, PoseClass.POSE_CONNECTIONS, { color: '#59e3a1', lineWidth: Math.max(2.5, width / 260) });
          drawing.drawLandmarks(pose, { color: '#ffffff', radius: Math.max(2, width / 340) });
          rendered = true;
        } catch (error) { console.debug('Pose drawing fallback:', error); }
      }
      if (!rendered) {
        drawLine(ctx, pose, POSE_CONNECTIONS_FALLBACK, width, height, '#59e3a1', Math.max(2.5, width / 260));
        drawDots(ctx, pose, width, height, '#ffffff', Math.max(2.1, width / 340));
      }
    }

    // Face tessellation shows face details; outline is the fallback if the mesh constant is absent.
    if (face.length >= 200) {
      let rendered = false;
      if (drawing && FaceClass?.FACE_LANDMARKS_TESSELATION) {
        try {
          drawing.drawConnectors(face, FaceClass.FACE_LANDMARKS_TESSELATION, { color: 'rgba(120,215,255,.30)', lineWidth: 1 });
          rendered = true;
        } catch (error) { console.debug('Face mesh drawing fallback:', error); }
      }
      if (!rendered) drawLine(ctx, face, FACE_OVAL, width, height, 'rgba(120,215,255,.92)', Math.max(1.2, width / 500));
      drawDots(ctx, [face[1],face[4],face[10],face[152],face[33],face[263],face[61],face[291]].filter(Boolean), width, height, '#ffe5a6', Math.max(2, width / 300));
    }

    // Explicitly draw all 21 landmarks and finger bones for each hand.
    const drawHand = (landmarks, color) => {
      if (landmarks.length < 21) return;
      let rendered = false;
      if (drawing && HandClass?.HAND_CONNECTIONS) {
        try {
          drawing.drawConnectors(landmarks, HandClass.HAND_CONNECTIONS, { color, lineWidth: Math.max(2.5, width / 260) });
          drawing.drawLandmarks(landmarks, { color: '#ffffff', radius: Math.max(2, width / 330) });
          rendered = true;
        } catch (error) { console.debug('Hand drawing fallback:', error); }
      }
      if (!rendered) {
        drawLine(ctx, landmarks, HAND_CONNECTIONS, width, height, color, Math.max(2.5, width / 260));
        drawDots(ctx, landmarks, width, height, '#ffffff', Math.max(2, width / 330));
      }
    };
    drawHand(leftHand, '#66d9ff');
    drawHand(rightHand, '#ffb86b');

    // Neck axis estimated from ear and shoulder midpoints in the pose landmarks.
    if (pose[7] && pose[8] && pose[11] && pose[12]) {
      const head = { x:(pose[7].x+pose[8].x)/2, y:(pose[7].y+pose[8].y)/2 };
      const shoulder = { x:(pose[11].x+pose[12].x)/2, y:(pose[11].y+pose[12].y)/2 };
      ctx.save(); ctx.strokeStyle='#ffd36e'; ctx.lineWidth=Math.max(2.5,width/220); ctx.setLineDash([6,4]);
      ctx.beginPath(); ctx.moveTo(head.x*width,head.y*height); ctx.lineTo(shoulder.x*width,shoulder.y*height); ctx.stroke(); ctx.restore();
    }
  }
  function updateHolisticStatus(info) {
    const pieces = [`Tubuh ${info.body ? 'terdeteksi' : 'belum terdeteksi'}`, `wajah/leher ${info.face ? 'terdeteksi' : 'belum terdeteksi'}`, `${info.hands}/2 tangan`];
    if (info.neck && Number.isFinite(info.neck.headTilt)) pieces.push(`arah kepala ${Math.round(info.neck.headTilt)}°`);
    if (info.neckDelta) {
      pieces.push(`deviasi leher ${info.neckDelta.axis >= 0 ? '+' : ''}${Math.round(info.neckDelta.axis)}°`);
      pieces.push(`putaran wajah ${info.neckDelta.yaw >= 0 ? '+' : ''}${Math.round(info.neckDelta.yaw)}`);
    }
    const text = pieces.join(' · ');
    $('camera-status').textContent = sessionPausedAt ? 'Sesi dijeda. Deteksi dihentikan sampai sesi dilanjutkan.' : text;
    const pose = info.pose || [];
    const lowerBodyNeeded = ['squat','sit-to-stand-squat','jumping-jack'].includes(currentExercise);
    const lowerBodyVisible = [23,24,25,26,27,28].every(i => pose[i] && (pose[i].visibility ?? 1) > .28);
    const handNeeded = currentExercise === 'fist-finger-spread';
    let framingHint = info.body ? 'Jaga jarak agar bagian tubuh yang dibutuhkan tetap terlihat.' : 'Posisikan tubuh di tengah kamera dan mundur sampai bahu serta pinggul terlihat.';
    if (lowerBodyNeeded && !lowerBodyVisible) framingHint = 'Atur kamera lebih jauh atau lebih rendah agar pinggul, lutut, dan pergelangan kaki terlihat.';
    else if (handNeeded && info.hands < 1) framingHint = 'Dekatkan telapak tangan ke kamera dan hadapkan jari ke arah kamera.';
    else if (['neck-rolls','chin-tucks'].includes(currentExercise) && !info.face) framingHint = 'Pastikan wajah dan kedua bahu terlihat jelas untuk panduan gerak leher.';
    else if (info.body && info.face && info.hands === 2) framingHint = 'Posisi kamera baik. Pose, wajah, dan kedua tangan sedang dilacak.';
    $('camera-hint').textContent = Date.now() < postureWarningUntil ? 'Postur tampak berubah dari posisi kalibrasi. Kurangi rentang gerak dan bergerak perlahan.' : framingHint;
    const badge = info.body && info.face && info.hands === 2 ? 'AI HOLISTIC · 553 LANDMARK' : 'AI HOLISTIC · MENCARI';
    if (badge !== lastHolisticStatus) { $('ai-badge').innerHTML = `<i></i> ${badge}`; lastHolisticStatus = badge; }
  }
  function angleDelta(current, baseline) {
    let delta = current - baseline;
    while (delta > 180) delta -= 360;
    while (delta < -180) delta += 360;
    return delta;
  }
  function getNeckMetrics(pose, face) {
    if (!pose || pose.length < 13 || !pose[7] || !pose[8] || !pose[11] || !pose[12]) return null;
    const ear = { x:(pose[7].x+pose[8].x)/2, y:(pose[7].y+pose[8].y)/2 };
    const shoulder = { x:(pose[11].x+pose[12].x)/2, y:(pose[11].y+pose[12].y)/2 };
    const neckAxis = Math.atan2(shoulder.x-ear.x, ear.y-shoulder.y)*180/Math.PI;
    let faceRoll = Math.atan2(pose[8].y-pose[7].y, pose[8].x-pose[7].x)*180/Math.PI;
    let yawIndex = 0;
    if (face?.length >= 455 && face[1] && face[234] && face[454] && face[33] && face[263]) {
      // Face-mesh eye line gives roll; nose position between cheek anchors gives a normalized yaw cue.
      faceRoll = Math.atan2(face[263].y-face[33].y, face[263].x-face[33].x)*180/Math.PI;
      const cheekCenter = (face[234].x + face[454].x) / 2;
      const cheekWidth = Math.max(.001, Math.abs(face[454].x-face[234].x));
      yawIndex = ((face[1].x-cheekCenter) / cheekWidth) * 100;
    }
    return { headTilt: faceRoll, faceRoll, neckAxis, yawIndex, headForward: (face?.[1]?.z ?? pose[0]?.z ?? 0) - (shoulder.z ?? 0), vertical: ear.y-shoulder.y };
  }

  function pointVisible(landmarks, indexes, threshold = .22) {
    return indexes.every(index => landmarks[index] && (landmarks[index].visibility ?? 1) >= threshold);
  }
  function jointAngle(a, b, c) {
    const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
    let degrees = Math.abs(radians * 180 / Math.PI); if (degrees > 180) degrees = 360 - degrees; return degrees;
  }
  function evaluateRepetition(lm, holistic = {}) {
    if (currentExercise === 'jumping-jack') return evaluateJumpingJack(lm);
    if (currentExercise === 'squat' || currentExercise === 'sit-to-stand-squat') return evaluateSquat(lm);
    if (currentExercise === 'fist-finger-spread') return evaluateFingerSpread(holistic.leftHand, holistic.rightHand);
    if (currentExercise === 'push-up') return evaluatePushUp(lm);
    if (currentExercise === 'sit-up') return evaluateSitUp(lm);
    if (currentExercise === 'waist-stretch-side' || currentExercise === 'seated-thoracic-windmills') return evaluateSideBend(lm);
    if (currentExercise === 'shoulder-shrugs-rolls') return evaluateShoulderShrug(lm);
    if (currentExercise === 'neck-rolls' || currentExercise === 'chin-tucks') return evaluateNeckMovement(lm, holistic.face);
    if (currentExercise === 'wrist-flexor-extensor-stretch') return evaluateWristMovement(lm);
    if (currentExercise === 'chest-upper-back-stretch') return evaluateChestMovement(lm);
    if (currentExercise === 'half-kneeling-hip-flexor-stretch') return evaluateHipFlexor(lm);
  }
  function handExtensionScore(hand) {
    if (!hand || hand.length < 21) return null;
    const wrist = hand[0], tips = [4,8,12,16,20], bases = [2,5,9,13,17];
    const distance = (a,b) => Math.hypot(a.x-b.x, a.y-b.y, (a.z||0)-(b.z||0));
    const palm = bases.reduce((sum,index)=>sum+distance(wrist,hand[index]),0)/bases.length;
    if (!palm) return null;
    return tips.reduce((sum,index)=>sum+distance(wrist,hand[index])/palm,0)/tips.length;
  }
  function evaluateFingerSpread(left, right) {
    const scores = [handExtensionScore(left), handExtensionScore(right)].filter(Number.isFinite);
    if (!scores.length) { $('camera-hint').textContent = 'Tampilkan telapak tangan menghadap kamera agar semua jari terbaca.'; return; }
    const score = scores.reduce((a,b)=>a+b,0)/scores.length;
    // Palm-relative fingertip distance provides a conservative open/closed phase cue.
    if (repPhase === 'start' && score > 1.85) repPhase = 'open';
    if (repPhase === 'open' && score < 1.45) { repPhase='closed'; $('camera-hint').textContent='Kepalan terdeteksi. Buka dan rentangkan jari kembali.'; }
    else if (repPhase === 'closed' && score > 1.85 && Date.now()-lastRepAt > 500) { repPhase='open'; lastRepAt=Date.now(); addRep('camera'); }
  }
  function cycleRep(isActive, isRest, hintActive, hintRest) {
    if (repPhase === 'start' && isRest) repPhase = 'rest';
    if ((repPhase === 'start' || repPhase === 'rest') && isActive) { repPhase='active'; $('camera-hint').textContent=hintActive; }
    else if (repPhase === 'active' && isRest && Date.now()-lastRepAt>650) { repPhase='rest'; lastRepAt=Date.now(); $('camera-hint').textContent=hintRest; addRep('camera'); }
  }
  function avgAngle(lm, triples) {
    if (!pointVisible(lm, triples.flat(), .22)) return null;
    return triples.reduce((sum,t)=>sum+jointAngle(lm[t[0]],lm[t[1]],lm[t[2]]),0)/triples.length;
  }
  function evaluatePushUp(lm) {
    const a=avgAngle(lm,[[11,13,15],[12,14,16]]);
    if (a===null) { $('camera-hint').textContent='Pastikan bahu, siku, dan pergelangan kedua tangan terlihat dari samping.'; return; }
    cycleRep(a<105,a>150,'Siku menekuk terdeteksi. Dorong tubuh kembali ke posisi plank.','Posisi plank kembali terdeteksi.');
  }
  function evaluateSitUp(lm) {
    const a=avgAngle(lm,[[11,23,25],[12,24,26]]);
    if (a===null) { $('camera-hint').textContent='Pastikan bahu, pinggul, dan lutut terlihat dari sudut samping.'; return; }
    cycleRep(a>145,a<112,'Badan terangkat terdeteksi. Turunkan kembali secara perlahan.','Posisi awal terdeteksi.');
  }
  function evaluateSideBend(lm) {
    if (!pointVisible(lm,[11,12,23,24],.3)) { $('camera-hint').textContent='Pastikan kedua bahu dan pinggul terlihat.'; return; }
    const sh=(lm[11].x+lm[12].x)/2, hp=(lm[23].x+lm[24].x)/2;
    const lean=Math.abs(sh-hp);
    cycleRep(lean>.075,lean<.035,'Miring ke samping terdeteksi. Kembali tegak lalu ganti sisi.','Kembali ke tengah terdeteksi.');
  }
  function evaluateShoulderShrug(lm) {
    if (!pointVisible(lm,[7,8,11,12],.3)) { $('camera-hint').textContent='Pastikan telinga dan kedua bahu terlihat.'; return; }
    const ear=(lm[7].y+lm[8].y)/2, shoulder=(lm[11].y+lm[12].y)/2, gap=shoulder-ear;
    cycleRep(gap<.105,gap>.16,'Bahu terangkat terdeteksi. Turunkan bahu kembali.','Bahu rileks terdeteksi.');
  }
  function evaluateNeckMovement(lm, face) {
    if (!pointVisible(lm,[7,8,11,12],.25)) { $('camera-hint').textContent='Arahkan wajah dan bahu ke kamera dengan pencahayaan cukup.'; return; }
    const ear=(lm[7].y+lm[8].y)/2, shoulder=(lm[11].y+lm[12].y)/2;
    const nose=face?.[1];
    const tilt=nose ? Math.abs(nose.x-(lm[11].x+lm[12].x)/2) : Math.abs(lm[7].x-lm[8].x);
    if (currentExercise==='chin-tucks') cycleRep(tilt<.035,tilt>.07,'Posisi dagu masuk terdeteksi. Kembali ke posisi netral.','Posisi netral terdeteksi.');
    else cycleRep(Math.abs(lm[7].y-lm[8].y)>.045,Math.abs(lm[7].y-lm[8].y)<.02,'Kemiringan kepala terdeteksi. Kembali ke tengah.','Kepala kembali netral.');
  }
  function evaluateWristMovement(lm) {
    const a=avgAngle(lm,[[13,15,19],[14,16,20]]);
    if (a===null) { $('camera-hint').textContent='Pastikan siku, pergelangan, dan tangan terlihat jelas.'; return; }
    cycleRep(a<145,a>165,'Perubahan sudut pergelangan terdeteksi. Kembali ke posisi netral.','Posisi netral pergelangan terdeteksi.');
  }
  function evaluateChestMovement(lm) {
    if (!pointVisible(lm,[11,12,13,14],.3)) { $('camera-hint').textContent='Pastikan kedua bahu dan siku terlihat.'; return; }
    const width=Math.abs(lm[11].x-lm[12].x), elbows=Math.abs(lm[13].x-lm[14].x);
    cycleRep(elbows>width*1.35,elbows<width*1.12,'Gerakan membuka dada terdeteksi. Kembali ke posisi rileks.','Posisi rileks terdeteksi.');
  }
  function evaluateHipFlexor(lm) {
    const a=avgAngle(lm,[[23,25,27],[24,26,28]]);
    if (a===null) { $('camera-hint').textContent='Pastikan pinggul, lutut, dan pergelangan kaki terlihat.'; return; }
    cycleRep(a<112,a>140,'Posisi regangan pinggul terdeteksi. Kembali ke posisi awal atau ganti kaki.','Posisi awal terdeteksi.');
  }
  function evaluateSquat(lm) {
    const ids = [LANDMARK.LEFT_HIP, LANDMARK.LEFT_KNEE, LANDMARK.LEFT_ANKLE, LANDMARK.RIGHT_HIP, LANDMARK.RIGHT_KNEE, LANDMARK.RIGHT_ANKLE];
    if (!pointVisible(lm, ids)) {
      $('camera-hint').textContent = 'Pastikan pinggul, lutut, dan pergelangan kaki kedua sisi terlihat.'; return;
    }
    const left = jointAngle(lm[LANDMARK.LEFT_HIP], lm[LANDMARK.LEFT_KNEE], lm[LANDMARK.LEFT_ANKLE]);
    const right = jointAngle(lm[LANDMARK.RIGHT_HIP], lm[LANDMARK.RIGHT_KNEE], lm[LANDMARK.RIGHT_ANKLE]);
    const avg = (left + right) / 2;
    if (repPhase === 'start') repPhase = avg > 150 ? 'up' : 'start';
    if (repPhase === 'start' && avg > 150) repPhase = 'up';
    if (repPhase === 'up' && avg < 118) {
      repPhase = 'down'; $('camera-hint').textContent = 'Posisi turun terdeteksi. Kembali berdiri untuk menyelesaikan repetisi.';
    } else if (repPhase === 'down' && avg > 153 && Date.now() - lastRepAt > 750) {
      repPhase = 'up'; lastRepAt = Date.now(); addRep('camera');
    }
  }
  function evaluateJumpingJack(lm) {
    const ids = [LANDMARK.LEFT_SHOULDER, LANDMARK.RIGHT_SHOULDER, LANDMARK.LEFT_WRIST, LANDMARK.RIGHT_WRIST, LANDMARK.LEFT_ANKLE, LANDMARK.RIGHT_ANKLE];
    if (!pointVisible(lm, ids, .42)) {
      $('camera-hint').textContent = 'Pastikan kedua tangan dan kedua kaki terlihat di kamera.'; return;
    }
    const shoulderWidth = Math.abs(lm[LANDMARK.LEFT_SHOULDER].x - lm[LANDMARK.RIGHT_SHOULDER].x);
    const ankleWidth = Math.abs(lm[LANDMARK.LEFT_ANKLE].x - lm[LANDMARK.RIGHT_ANKLE].x);
    const handsUp = lm[LANDMARK.LEFT_WRIST].y < lm[LANDMARK.LEFT_SHOULDER].y - .04 && lm[LANDMARK.RIGHT_WRIST].y < lm[LANDMARK.RIGHT_SHOULDER].y - .04;
    const open = handsUp && ankleWidth > shoulderWidth * 1.35;
    const handsDown = lm[LANDMARK.LEFT_WRIST].y > lm[LANDMARK.LEFT_SHOULDER].y + .04 && lm[LANDMARK.RIGHT_WRIST].y > lm[LANDMARK.RIGHT_SHOULDER].y + .04;
    const closed = handsDown && ankleWidth < shoulderWidth * 1.25;
    if (repPhase === 'start') repPhase = closed ? 'closed' : 'start';
    if ((repPhase === 'start' || repPhase === 'closed') && open) {
      repPhase = 'open'; $('camera-hint').textContent = 'Posisi terbuka terdeteksi. Kembali ke posisi awal.';
    } else if (repPhase === 'open' && closed && Date.now() - lastRepAt > 550) {
      repPhase = 'closed'; lastRepAt = Date.now(); addRep('camera');
    }
  }

  function renderRepCount() {
    const target = getTarget(currentExercise);
    const pct = Math.min(100, Math.round(reps / target * 100));
    $('rep-count').textContent = String(reps).padStart(2, '0');
    $('rep-progress').style.width = `${pct}%`; $('rep-percent').textContent = `${pct}%`;
  }
  function setFeedback(kind, message, title) {
    const box = $('feedback-box');
    box.classList.toggle('warning', kind === 'warning');
    $('feedback-text').textContent = message;
    box.querySelector('strong').textContent = title || (kind === 'warning' ? 'Perlu penyesuaian' : 'Siap bergerak');
    box.querySelector('.feedback-check').textContent = kind === 'warning' ? '!' : '✓';
  }
  function addRep(source = 'manual') {
    if (sessionPausedAt || sessionFinished) { showToast('Lanjutkan sesi terlebih dahulu.'); return; }
    const target = getTarget(currentExercise);
    if (reps >= target) return;
    reps++; renderRepCount();
    if (source === 'camera' && currentExercise === 'fist-finger-spread') setFeedback('success', 'Siklus kepal-buka terdeteksi dari perubahan landmark jari. Periksa hasil hitungan dan gunakan input manual bila perlu.', 'Gerak jari terdeteksi');
    else if (source === 'camera') setFeedback('success', 'Satu repetisi selesai terdeteksi dari perubahan landmark pose tubuh.', 'Repetisi terdeteksi');
    else setFeedback('success', 'Satu repetisi ditambahkan secara manual. Hitungan ini bukan hasil deteksi AI.', 'Repetisi manual');
    if (reps >= target) finishSession('Berhasil');
  }

  function activeDurationMs() {
    if (!sessionStarted) return 0;
    const now = sessionPausedAt || Date.now();
    return Math.max(0, now - sessionStarted - totalPausedMs);
  }
  function recordSession(status) {
    const ex = getExercise(currentExercise) || EXERCISES.squat;
    const elapsed = Math.max(1, Math.round(activeDurationMs() / 1000));
    const record = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`, exerciseId: currentExercise,
      exercise: ex.name, reps: Math.min(reps, getTarget(currentExercise)), target: getTarget(currentExercise), unit: 'kali', durationSeconds: elapsed,
      status, startedAt: new Date(sessionStarted || Date.now()).toISOString()
    };
    state.history.unshift(record); state.nextAt = nextReminderDate().toISOString(); saveState(); syncNativeReminder(); window.dispatchEvent(new Event('itmove:widget-sync')); return record;
  }
  function finishSession(status) {
    if (sessionFinished) return;
    sessionFinished = true;
    exitCameraFullscreen();
    const record = recordSession(status);
    stopCamera(); renderCompletion(record); navigate('completion');
  }
  function renderCompletion(record) {
    const good = record.status === 'Berhasil';
    $('completion-mark').style.background = good ? '#e3f6e9' : '#fff1df';
    $('completion-mark').querySelector('span').textContent = good ? '✓' : '↻';
    $('completion-status').textContent = good ? 'TARGET TERCAPAI' : 'BELUM MENCAPAI TARGET';
    $('completion-status').className = `tag ${good ? 'tag-green' : 'tag-orange'}`;
    $('completion-title').innerHTML = good ? 'Hebat! Aktivitas<br /><span>Selesai!</span>' : 'Belum Mencapai<br /><span>Target</span>';
    $('completion-copy').textContent = routinePack ? `${good?'Gerakan selesai.':'Gerakan dicatat.'} Paket ${routinePack.name}: ${routinePack.index} dari ${routinePack.items.length} gerakan.` : (good ? 'Kamu berhasil menyelesaikan gerakan hari ini.' : 'Kamu sudah berusaha. Tidak apa-apa, lanjutkan lagi sesuai kemampuanmu.');
    if(routinePack) $('completion-done').textContent = routinePack.index < routinePack.items.length ? 'Gerakan berikutnya →' : 'Selesaikan paket →';
    $('result-exercise').textContent = record.exercise; $('result-reps').textContent = `${record.reps} / ${record.target}`; $('result-duration').textContent = fmtClock(record.durationSeconds);
    $('completion-encouragement').textContent = good ? 'Satu langkah kecil untuk kebiasaan yang lebih sehat!' : 'Progres kecil tetap berarti. Kamu bisa mencoba lagi kapan saja.';
    $('completion-history').style.display = ''; $('completion-done').textContent = good ? 'Selesai →' : 'Kembali ke Beranda →';
  }

  function stopPoseLoopOnly() {
    if (cameraFrameId) cancelAnimationFrame(cameraFrameId); cameraFrameId = null;
    const canvas = $('pose-canvas'); if (canvas) canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  }
  function stopCamera() {
    cameraGeneration++; cameraRunning = false; stopPoseLoopOnly();
    if (mediaStream) { mediaStream.getTracks().forEach(track => track.stop()); mediaStream = null; }
    const video = $('camera-video'); if (video) video.srcObject = null;
    if (holisticLandmarker) { try { holisticLandmarker.close(); } catch (_) { /* already closed */ } }
    holisticLandmarker = null; closePoseHandFallbacks();
    if ($('retry-camera')) $('retry-camera').textContent = 'Coba Kamera Lagi';
  }

  function getFilteredHistory() {
    const now = new Date();
    return state.history.filter(item => {
      const d = new Date(item.startedAt);
      if (historyFilter === 'daily') return sameDate(d, now);
      if (historyFilter === 'weekly') { const start = new Date(now); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); return d >= start; }
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    });
  }
  function renderHistory() {
    const items = getFilteredHistory(), successful = items.filter(x => x.status === 'Berhasil');
    $('stat-activities').textContent = successful.length;
    $('stat-reps').textContent = items.reduce((a, x) => a + (x.reps || 0), 0);
    $('stat-minutes').textContent = Math.round(items.reduce((a, x) => a + (x.durationSeconds || 0), 0) / 60);
    const now = new Date(), start = new Date(now); start.setHours(0, 0, 0, 0);
    if (historyFilter === 'weekly') start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    if (historyFilter === 'monthly') start.setDate(1);
    const days = Math.floor((now - start) / 86400000) + 1, bars = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const count = state.history.filter(x => x.status === 'Berhasil' && sameDate(x.startedAt, d)).length;
      const label = historyFilter === 'daily' ? 'Hari ini' : historyFilter === 'weekly' ? new Intl.DateTimeFormat('id-ID', { weekday: 'short' }).format(d) : String(d.getDate());
      bars.push({ label, count, today: sameDate(d, now) });
    }
    const max = Math.max(1, ...bars.map(x => x.count));
    $('history-chart').innerHTML = bars.map(b => `<div class="chart-column ${b.today ? 'today' : ''}"><span class="bar-value">${b.count || ''}</span><div class="bar" style="height:${Math.max(3, b.count / max * 76)}px"></div><small>${escapeHtml(b.label)}</small></div>`).join('');
    if (!items.length) {
      $('history-list').innerHTML = '<div class="empty-state"><span>◷</span><strong>Belum ada aktivitas</strong><p>Aktivitas yang kamu selesaikan akan muncul di sini.</p></div>'; return;
    }
    $('history-list').innerHTML = items.map(item => {
      const d = new Date(item.startedAt), time = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(d);
      return `<article class="history-item"><span class="history-icon">${getExercise(item.exerciseId)?.icon || '✓'}</span><div class="history-item-copy"><strong>${escapeHtml(item.exercise)}</strong><small>${time} · ${item.reps} ${escapeHtml(item.unit || 'kali')} · ${fmtClock(item.durationSeconds)}</small></div><span class="history-status ${item.status === 'Berhasil' ? '' : 'incomplete'}">${item.status}</span></article>`;
    }).join('');
  }
  function applyNotificationPermission(permission) {
    const native = Boolean(window.ITMoveNative?.isNativePlatform);
    const status = permission === 'granted'
      ? 'Notifikasi perangkat diizinkan'
      : permission === 'denied'
        ? 'Izin ditolak. Ubah melalui pengaturan aplikasi/perangkat.'
        : permission === 'unsupported'
          ? 'Perangkat ini tidak mendukung notifikasi.'
          : 'Belum diaktifkan';
    $('notification-status').textContent = status;
    $('enable-notifications').textContent = permission === 'granted' ? 'Sudah aktif' : 'Aktifkan';
    $('enable-notifications').disabled = permission === 'granted' || permission === 'unsupported';
    $('enable-notifications').dataset.platform = native ? 'native' : 'web';
  }

  async function refreshNotificationPermission() {
    try {
      const native = window.ITMoveNative;
      const permission = native?.isNativePlatform
        ? await native.getNotificationPermission()
        : ('Notification' in window ? Notification.permission : 'unsupported');
      applyNotificationPermission(permission);
    } catch (error) {
      console.warn('Status izin notifikasi:', error);
      applyNotificationPermission('unsupported');
    }
  }

  function renderProfile() {
    $('profile-name').textContent = state.name; $('profile-avatar').textContent = initials(state.name); $('settings-name').value = state.name;
    $('settings-interval').value = String(state.interval); $('settings-snooze').value = String(state.snoozeMinutes); $('settings-theme').value = state.theme;
    if ($('settings-accessibility')) $('settings-accessibility').checked = state.accessibilityMode === true; $('settings-exercise').value = state.exercise; $('settings-goal').value = String(state.goal);
    $('quiet-start').value = state.quietStart; $('quiet-end').value = state.quietEnd;
    populateExerciseSelects(); $('settings-exercise').value = state.exercise;
    refreshNotificationPermission();
    $('reminder-sound').value = state.reminderSound || 'chime';
    $('custom-sound-status').textContent = state.customSoundKey ? 'Nada dering milikmu tersimpan di perangkat.' : 'Belum ada nada dering yang diunggah.';
  }

  async function requestNotifications() {
    const native = window.ITMoveNative;
    if (native?.isNativePlatform) {
      try {
        const permission = await native.requestNotificationPermission();
        applyNotificationPermission(permission);
        if (permission === 'granted') {
          await native.showNotification({ title: 'IT Move siap mengingatkanmu', body: 'Notifikasi perangkat sudah aktif.' });
          await syncNativeReminder();
          showToast('Notifikasi perangkat berhasil diaktifkan.');
        } else {
          showToast('Izin notifikasi belum diberikan. Kamu dapat mengubahnya di pengaturan Android.');
        }
      } catch (error) {
        console.warn('Izin notifikasi Android:', error);
        showToast('Notifikasi belum dapat diaktifkan pada perangkat ini.');
      }
      await refreshNotificationPermission();
      return;
    }

    if (!('Notification' in window)) { showToast('Browser ini belum mendukung notifikasi.'); return; }
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') { showToast('Notifikasi perangkat memerlukan HTTPS atau localhost.'); return; }
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted' && 'serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.ready;
        await registration.showNotification('IT Move siap mengingatkanmu', { body: 'Notifikasi perangkat sudah aktif.', icon: './icon.svg', tag: 'itmove-permission-test' });
      }
      applyNotificationPermission(permission);
      showToast(permission === 'granted' ? 'Notifikasi perangkat berhasil diaktifkan.' : 'Izin notifikasi belum diberikan.');
    } catch (error) { console.warn(error); showToast('Notifikasi belum dapat diaktifkan pada perangkat ini.'); }
  }

  async function sendDeviceNotification(ex) {
    const native = window.ITMoveNative;
    if (native?.isNativePlatform) {
      const permission = await native.getNotificationPermission();
      if (permission !== 'granted') return;
      await native.showNotification({
        title: 'IT Move — Waktunya Bergerak!',
        body: `Yuk, lakukan ${ex.name} ${getTarget(state.exercise)} repetisi. Ketuk untuk membuka IT Move.`
      });
      return;
    }
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const options = { body: `Yuk, lakukan ${ex.name} ${getTarget(state.exercise)} repetisi. Ketuk untuk membuka IT Move.`, icon: './icon.svg', badge: './icon.svg', tag: 'itmove-reminder', renotify: true, data: { url: './index.html' } };
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification('IT Move — Waktunya Bergerak!', options);
    } else new Notification('IT Move — Waktunya Bergerak!', options);
  }
  function showReminderPopup(ex) {
    const popup = $('reminder-popup'); if (!popup) return;
    reminderPopupOpen = true;
    $('popup-exercise').textContent = ex.name;
    $('popup-target').textContent = `${getTarget(state.exercise)} repetisi · saatnya jeda aktif`;
    popup.hidden = false; popup.setAttribute('aria-hidden','false');
    $('popup-start').focus({ preventScroll: true });
  }
  function closeReminderPopup() { const popup=$('reminder-popup'); if (!popup) return; reminderPopupOpen=false; popup.hidden=true; popup.setAttribute('aria-hidden','true'); }
  function updateSoundPreviewControls(playing) {
    const preview = $('preview-sound');
    const stop = $('stop-preview-sound');
    if (preview) preview.textContent = '▶ Coba nada';
    if (stop) stop.disabled = !playing;
  }
  function stopReminderPreview() {
    soundPlaybackGeneration++;
    if (activeSoundAudio) {
      try { activeSoundAudio.pause(); activeSoundAudio.currentTime = 0; activeSoundAudio.removeAttribute('src'); activeSoundAudio.load(); } catch (_) { /* audio already stopped */ }
      activeSoundAudio = null;
    }
    if (activeSoundObjectUrl) { try { URL.revokeObjectURL(activeSoundObjectUrl); } catch (_) {} activeSoundObjectUrl = null; }
    for (const oscillator of activeSoundOscillators) {
      try { oscillator.stop(); } catch (_) { /* oscillator already ended */ }
      try { oscillator.disconnect(); } catch (_) {}
    }
    activeSoundOscillators.clear();
    if (activeSoundContext) {
      const context = activeSoundContext; activeSoundContext = null;
      try { context.close().catch(() => {}); } catch (_) { /* context already closed */ }
    }
    updateSoundPreviewControls(false);
  }
  function finishSoundPlayback(generation) {
    if (generation !== soundPlaybackGeneration) return;
    if (activeSoundAudio) {
      const audio = activeSoundAudio; activeSoundAudio = null;
      try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch (_) { /* ended audio already released */ }
    }
    if (activeSoundObjectUrl) { try { URL.revokeObjectURL(activeSoundObjectUrl); } catch (_) {} activeSoundObjectUrl = null; }
    if (activeSoundContext) { const context = activeSoundContext; activeSoundContext = null; try { context.close().catch(() => {}); } catch (_) {} }
    activeSoundOscillators.clear();
    updateSoundPreviewControls(false);
  }
  function playTone(kind, generation) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { showToast('Browser tidak mendukung pemutaran nada ini.'); return false; }
    try {
      const ctx = new AudioCtx(); activeSoundContext = ctx;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      const patterns = {
        chime:[{f:660,t:0,d:.18},{f:880,t:.22,d:.25}],
        bell:[{f:880,t:0,d:.35},{f:660,t:.42,d:.4}],
        digital:[{f:740,t:0,d:.09},{f:990,t:.13,d:.09},{f:740,t:.27,d:.09}]
      };
      const notes = patterns[kind] || patterns.chime;
      notes.forEach(note => {
        const osc=ctx.createOscillator(), gain=ctx.createGain();
        activeSoundOscillators.add(osc);
        osc.type=kind==='bell'?'sine':'triangle'; osc.frequency.value=note.f;
        gain.gain.setValueAtTime(.0001,now+note.t);
        gain.gain.exponentialRampToValueAtTime(.13,now+note.t+.025);
        gain.gain.exponentialRampToValueAtTime(.0001,now+note.t+note.d);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.onended=()=>{ activeSoundOscillators.delete(osc); try { osc.disconnect(); gain.disconnect(); } catch (_) {} if (!activeSoundOscillators.size) finishSoundPlayback(generation); };
        osc.start(now+note.t); osc.stop(now+note.t+note.d+.03);
      });
      return true;
    } catch (error) { console.warn('Audio playback:',error); stopReminderPreview(); showToast('Nada pengingat gagal diputar.'); return false; }
  }
  async function playReminderSound() {
    stopReminderPreview();
    const generation = soundPlaybackGeneration;
    const mode = state.reminderSound || 'chime';
    if (mode === 'silent') return;
    if (mode === 'custom') {
      if (!state.customSoundKey) { showToast('Unggah nada dering milikmu terlebih dahulu.'); return; }
      try {
        const blob = await readAsset(state.customSoundKey);
        if (generation !== soundPlaybackGeneration) return;
        if (!blob) throw new Error('File audio tidak ditemukan.');
        const url = URL.createObjectURL(blob);
        const audio = new Audio();
        activeSoundObjectUrl = url; activeSoundAudio = audio;
        audio.src = url; audio.preload = 'auto'; audio.volume = .85;
        audio.addEventListener('ended', () => finishSoundPlayback(generation), { once: true });
        audio.addEventListener('error', () => { if (generation === soundPlaybackGeneration) { stopReminderPreview(); showToast('File audio tidak dapat diputar. Coba format MP3, WAV, atau OGG.'); } }, { once: true });
        await audio.play();
        if (generation === soundPlaybackGeneration) updateSoundPreviewControls(true);
      } catch (error) {
        if (generation === soundPlaybackGeneration) { console.warn('Custom sound playback:', error); stopReminderPreview(); showToast('Nada custom tidak dapat diputar pada browser ini.'); }
      }
    } else {
      if (playTone(mode, generation)) updateSoundPreviewControls(true);
    }
  }
  async function previewReminderSound() { await playReminderSound(); }

  async function uploadCustomSound(file) {
    if (!file) return;
    const audioFile = file.type.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|aac|webm|opus)$/i.test(file.name || '');
    if (!audioFile || file.size > 8 * 1024 * 1024) { showToast('Pilih file audio MP3, WAV, OGG, M4A, AAC, atau WebM maksimal 8 MB.'); $('custom-sound-file').value=''; return; }
    stopReminderPreview();
    const key=`reminder-sound-${Date.now()}`;
    try { await saveAsset(key,file); const old=state.customSoundKey; state.customSoundKey=key; state.reminderSound='custom'; saveState(); if(old) await removeAsset(old); renderProfile(); showToast('Nada dering custom tersimpan.'); }
    catch(error){console.error(error);showToast('File audio gagal disimpan.');}
  }

  function completeOnboarding(formData) {
    state.name = formData.get('name').trim() || 'Pengguna'; const chosenInterval = Number(formData.get('interval') || 60); state.interval = [15, 30, 45, 60, 90, 120].includes(chosenInterval) ? chosenInterval : 60;
    const selected = formData.get('exercise'); state.exercise = getExercise(selected) && !getExercise(selected).legacy ? selected : 'squat';
    state.onboarded = true; state.nextAt = nextReminderDate().toISOString(); saveState(); lastReminderDisplay = null;
    syncNativeReminder();
    navigate('home'); showToast('Pengaturan awal berhasil disimpan.');
  }

  // Event wiring
  $('onboarding-form').addEventListener('submit', e => { e.preventDefault(); completeOnboarding(new FormData(e.currentTarget)); });
  document.querySelectorAll('input[name="interval"]').forEach(el => el.addEventListener('change', () => {
    document.querySelectorAll('.choice').forEach(c => c.classList.toggle('selected', c.querySelector('input').checked));
  }));
  document.querySelectorAll('[data-nav]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); navigate(el.dataset.nav); }));
  $('header-profile').addEventListener('click', () => navigate('profile'));
  $('reset-countdown').addEventListener('click', () => { resetCountdown(); showToast('Hitung mundur pengingat dimulai ulang.'); });
  $('start-recommended').addEventListener('click', () => startExercise(state.exercise));
  $('start-smart-plan')?.addEventListener('click', e => startExercise(e.currentTarget.dataset.exercise || getSmartPlanExercise()));
  $('reminder-start').addEventListener('click', () => { closeReminderPopup(); startExercise(state.exercise); });
  $('reminder-snooze').addEventListener('click', () => { resetCountdown(state.snoozeMinutes); navigate('home'); showToast(`Pengingat ditunda ${state.snoozeMinutes} menit.`); });
  $('back-to-activities').addEventListener('click', () => navigate('activities'));
  $('activate-camera').addEventListener('click', beginCamera);
  $('save-personal-target').addEventListener('click', () => {
    const value = Number($('personal-rep-target').value);
    if (!Number.isInteger(value) || value < 1 || value > 100) { showToast('Target harus 1–100 repetisi.'); return; }
    const target = setTarget(currentExercise, value);
    $('instructions-subtitle').textContent = `Target ${target} kali · ${(getExercise(currentExercise)||EXERCISES.squat).duration}`;
    showToast(`Target ${target} repetisi disimpan.`);
  });
  $('fullscreen-toggle').addEventListener('click', toggleCameraFullscreen);
  $('calibrate-movement')?.addEventListener('click', calibrateMovement);
  document.addEventListener('fullscreenchange', syncCameraFullscreenUI);
  document.addEventListener('webkitfullscreenchange', syncCameraFullscreenUI);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('screen-camera').classList.contains('is-fullscreen-fallback')) exitCameraFullscreen();
  });
  $('camera-switch')?.addEventListener('click', async () => {
    if (!cameraRunning) { showToast('Aktifkan kamera terlebih dahulu.'); return; }
    cameraFacingMode = cameraFacingMode === 'user' ? 'environment' : 'user';
    $('camera-switch').textContent = cameraFacingMode === 'user' ? 'Kamera belakang' : 'Kamera depan';
    stopCamera(); $('camera-status').textContent = cameraFacingMode === 'environment' ? 'Mengganti ke kamera belakang…' : 'Mengganti ke kamera depan…';
    await connectCamera();
  });
  $('retry-camera').addEventListener('click', () => {
    if (cameraRunning && !holisticLandmarker) { stopCamera(); connectCamera(); }
    else if (cameraRunning) { stopCamera(); setCameraUnavailable('Kamera dimatikan. Repetisi manual tetap bisa digunakan.'); }
    else connectCamera();
  });
  $('simulate-valid').addEventListener('click', () => addRep('manual'));
  $('pause-session').addEventListener('click', () => {
    if (!sessionPausedAt) {
      sessionPausedAt = Date.now();
      // Release camera hardware during pause; counting and the camera stream both stop.
      stopCamera();
      $('camera-placeholder').hidden = false; $('camera-placeholder').textContent = 'KAMERA DIJEDA';
      $('camera-status').textContent = 'Kamera dimatikan selama jeda. Tekan Lanjutkan untuk menyambungkan kembali.';
      $('ai-badge').innerHTML = '<i></i> SESI DIJEDA';
      setFeedback('warning', 'Sesi dijeda. Kamera dan hitungan repetisi berhenti sampai kamu menekan Lanjutkan.', 'Aktivitas dijeda');
    } else {
      totalPausedMs += Date.now() - sessionPausedAt; sessionPausedAt = null;
      setFeedback('success', 'Sesi dilanjutkan. Teruskan gerakan dari repetisi terakhir.', 'Aktivitas dilanjutkan');
      connectCamera();
    }
    updatePauseButton();
  });
  function updatePauseButton() { $('pause-session').textContent = sessionPausedAt ? 'Lanjutkan' : 'Jeda'; }
  $('end-session').addEventListener('click', () => {
    if (confirm('Akhiri sesi sekarang? Progres akan dicatat sebagai belum mencapai target.')) finishSession('Belum tercapai');
  });
  $('completion-done').addEventListener('click', () => { if(routinePack) startNextRoutineExercise(); else navigate('home'); });
  $('completion-history').addEventListener('click', () => { historyFilter = 'daily'; setActiveFilter(); navigate('history'); });
  document.querySelectorAll('.filter-tab').forEach(el => el.addEventListener('click', () => { historyFilter = el.dataset.filter; setActiveFilter(); renderHistory(); }));
  function setActiveFilter() {
    document.querySelectorAll('.filter-tab').forEach(el => { const active = el.dataset.filter === historyFilter; el.classList.toggle('active', active); el.setAttribute('aria-selected', String(active)); });
  }
  $('settings-form').addEventListener('submit', e => {
    e.preventDefault();
    state.name = $('settings-name').value.trim() || 'Pengguna';
    const intervalValue = Number($('settings-interval').value), goalValue = Number($('settings-goal').value), exerciseValue = $('settings-exercise').value;
    state.interval = [15, 30, 45, 60, 90, 120].includes(intervalValue) ? intervalValue : 60;
    state.snoozeMinutes = [5, 10, 15, 20].includes(Number($('settings-snooze').value)) ? Number($('settings-snooze').value) : 10;
    state.theme = ['system','light','dark'].includes($('settings-theme').value) ? $('settings-theme').value : 'system';
    state.accessibilityMode = $('settings-accessibility').checked;
    state.exercise = getExercise(exerciseValue) && !getExercise(exerciseValue).legacy ? exerciseValue : 'squat';
    state.goal = Number.isFinite(goalValue) ? Math.max(1, Math.min(20, Math.floor(goalValue))) : 5;
    state.quietStart = $('quiet-start').value || DEFAULTS.quietStart; state.quietEnd = $('quiet-end').value || DEFAULTS.quietEnd;
    state.nextAt = nextReminderDate().toISOString(); saveState(); lastReminderDisplay = null;
    syncNativeReminder();
    applyTheme(); renderProfile(); renderHome(); showToast('Pengaturan berhasil disimpan.');
  });
  function exportCalendarSchedule() {
    const now=new Date();
    const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
    const escapeICS=v=>String(v).replace(/\\/g,'\\\\').replace(/,/g,'\\,').replace(/;/g,'\\;').replace(/\n/g,'\\n');
    const events=[];
    const add=(uid,summary,description,start,rule)=>events.push(['BEGIN:VEVENT',`UID:${uid}@itmove.local`,`DTSTAMP:${stamp(now)}`,`DTSTART:${stamp(start)}`,`DURATION:PT5M`,`SUMMARY:${escapeICS(summary)}`,`DESCRIPTION:${escapeICS(description)}`,rule?`RRULE:${rule}`:null,'END:VEVENT'].filter(Boolean).join('\r\n'));
    const movement=new Date(now.getTime()+Math.max(1,state.interval)*60000);
    add('movement','IT MOVE · Waktu bergerak','Pengingat untuk mengambil jeda dan melakukan gerakan.',movement,`FREQ=MINUTELY;INTERVAL=${state.interval}`);
    try {
      const wellness=JSON.parse(localStorage.getItem('itmove_wellness_v1')||'{}');
      if(wellness.waterEnabled){const d=new Date(now.getTime()+Math.max(1,Number(wellness.waterInterval)||60)*60000);add('hydration','IT MOVE · Minum air','Waktunya minum air putih.',d,`FREQ=MINUTELY;INTERVAL=${Math.max(15,Number(wellness.waterInterval)||60)}`);}
      if(wellness.eyeEnabled){const d=new Date(now.getTime()+Math.max(1,Number(wellness.eyeInterval)||20)*60000);add('eye-rest','IT MOVE · Istirahat mata','Alihkan pandangan ke objek jauh selama 20 detik.',d,`FREQ=MINUTELY;INTERVAL=${Math.max(10,Number(wellness.eyeInterval)||20)}`);}
      if(wellness.sleepBed){const [hh,mm]=String(wellness.sleepBed).split(':').map(Number);const d=new Date();d.setHours(hh||22,mm||0,0,0);if(d<=now)d.setDate(d.getDate()+1);add('sleep','IT MOVE · Rutinitas tidur','Mulai persiapan tidur sesuai jadwal.',d,'FREQ=DAILY');}
    } catch(e){console.warn('Calendar export wellness data:',e);}
    const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//IT MOVE//Wellness Schedule//ID','CALSCALE:GREGORIAN','METHOD:PUBLISH',...events,'END:VCALENDAR'].join('\r\n');
    const blob=new Blob([content],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='it-move-jadwal.ics';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
    showToast('Jadwal kalender berhasil diekspor.');
  }
  $('calendar-export').addEventListener('click', exportCalendarSchedule);
  $('exercise-search').addEventListener('input', renderActivities);
  $('routine-save')?.addEventListener('click', saveRoutinePack);
  $('routine-start')?.addEventListener('click', startRoutinePack);
  $('custom-exercise-form').addEventListener('submit', e => { e.preventDefault(); addCustomExercise(e.currentTarget); });
  $('custom-capture-start').addEventListener('click', beginDemoCapture);
  $('capture-record-start').addEventListener('click', startDemoCaptureRecording);
  $('capture-record-stop').addEventListener('click', stopDemoCaptureRecording);
  $('capture-save').addEventListener('click', saveDemoCapture);
  $('capture-cancel').addEventListener('click', cancelDemoCapture);
  $('reminder-sound').addEventListener('change', () => { stopReminderPreview(); state.reminderSound=$('reminder-sound').value; saveState(); });
  $('custom-sound-file').addEventListener('change', e => uploadCustomSound(e.target.files[0]));
  $('preview-sound').addEventListener('click', previewReminderSound);
  $('stop-preview-sound').addEventListener('click', stopReminderPreview);
  $('remove-custom-sound').addEventListener('click', async () => { stopReminderPreview(); const key=state.customSoundKey; state.customSoundKey=null; if(state.reminderSound==='custom') state.reminderSound='chime'; saveState(); await removeAsset(key); renderProfile(); showToast('Nada dering custom dihapus.'); });
  $('popup-start').addEventListener('click', () => { closeReminderPopup(); startExercise(state.exercise); });
  $('popup-snooze').addEventListener('click', () => { closeReminderPopup(); resetCountdown(state.snoozeMinutes); navigate('home'); showToast(`Pengingat ditunda ${state.snoozeMinutes} menit.`); });
  $('popup-dismiss').addEventListener('click', () => { closeReminderPopup(); resetCountdown(); navigate('home'); showToast('Pengingat berikutnya dijadwalkan ulang.'); });
  $('enable-notifications').addEventListener('click', requestNotifications);
  $('demo-reminder-now').addEventListener('click', () => { if (!state.onboarded) { showToast('Selesaikan pengaturan awal terlebih dahulu.'); return; } triggerReminder({ testNotification: true }); });
  $('delete-history').addEventListener('click', () => {
    if (confirm('Hapus seluruh riwayat aktivitas? Tindakan ini tidak dapat dibatalkan.')) { state.history = []; saveState(); renderHistory(); showToast('Riwayat aktivitas dihapus.'); }
  });
  $('reset-app').addEventListener('click', () => {
    if (confirm('Atur ulang aplikasi dan hapus seluruh data lokal?')) {
      stopCamera(); cancelNativeReminder(); localStorage.removeItem(STORE_KEY); localStorage.removeItem(ROUTINE_PACK_KEY); routinePack=null; state = { ...DEFAULTS, customExercises: [] }; applyTheme(); lastReminderDisplay = null; closeReminderPopup();
      navigate('onboarding'); $('onboarding-form').reset(); document.querySelector('input[name="interval"][value="60"]').checked = true;
      document.querySelectorAll('.choice').forEach(c => c.classList.toggle('selected', c.querySelector('input').checked));
      showToast('Aplikasi berhasil diatur ulang.');
    }
  });

  // Move the device-sized modal outside the clipped app shell.
  if ($('reminder-popup') && $('reminder-popup').parentElement !== document.body) document.body.appendChild($('reminder-popup'));
  window.addEventListener('itmove:widget-action',()=>navigate('wellness'));
  window.ITMoveWellness?.init();
  applyTheme();
  populateExerciseSelects();
  if (state.onboarded) { ensureNextAt(); syncNativeReminder(); navigate('home'); } else navigate('onboarding');
  // The display is derived from an absolute deadline every 250ms; it never decrements a stored counter.
  countdownTimer = setInterval(() => { if (state.onboarded) tickCountdown(); }, 250);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && state.onboarded) { lastReminderDisplay = null; tickCountdown(); } });
  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (state.theme === 'system') applyTheme(); });
  window.addEventListener('pagehide', () => { stopCamera(); stopReminderPreview(); });
  window.addEventListener('beforeunload', () => { stopCamera(); stopReminderPreview(); });
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.deferredInstallPrompt = e; });
  if (!window.ITMoveNative?.isNativePlatform && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
