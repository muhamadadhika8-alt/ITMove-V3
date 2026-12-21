import { Capacitor, registerPlugin } from '@capacitor/core';
const ITMoveWidget = registerPlugin('ITMoveWidget');
import { LocalNotifications } from '@capacitor/local-notifications';

const isNativePlatform = Capacitor.isNativePlatform();
const REMINDER_NOTIFICATION_ID = 730001;
const TEST_NOTIFICATION_ID = 730002;
const WELLNESS_WATER_ID = 730010;
const WELLNESS_EYE_ID = 730011;

async function readPermission() {
  if (!isNativePlatform) return 'unsupported';
  const result = await LocalNotifications.checkPermissions();
  return result?.display || 'prompt';
}

async function requestPermission() {
  if (!isNativePlatform) return 'unsupported';
  let permission = await readPermission();
  if (permission !== 'granted') {
    const result = await LocalNotifications.requestPermissions();
    permission = result?.display || 'prompt';
  }
  return permission;
}

async function cancelReminder() {
  if (!isNativePlatform) return;
  try {
    await LocalNotifications.cancel({ notifications: [{ id: REMINDER_NOTIFICATION_ID }] });
  } catch (error) {
    // The notification may not exist yet; cancellation remains safe to repeat.
    if (import.meta.env.DEV) console.debug('[IT Move] Tidak ada pengingat native yang perlu dibatalkan.', error);
  }
}

async function scheduleReminder({ at, title, body }) {
  if (!isNativePlatform) return false;
  const when = new Date(at);
  if (!Number.isFinite(when.getTime())) throw new TypeError('Waktu pengingat tidak valid.');
  if (when.getTime() <= Date.now()) return false;
  if (await readPermission() !== 'granted') return false;

  await cancelReminder();
  await LocalNotifications.schedule({
    notifications: [{
      id: REMINDER_NOTIFICATION_ID,
      title: title || 'IT Move — Waktunya Bergerak!',
      body: body || 'Ambil jeda singkat dan lakukan gerakan pilihanmu.',
      schedule: { at: when },
      smallIcon: 'ic_stat_itmove',
      iconColor: '#006a43',
      extra: { source: 'itmove-reminder' }
    }]
  });
  return true;
}

async function showNotification({ title, body }) {
  if (!isNativePlatform || await readPermission() !== 'granted') return false;
  await LocalNotifications.schedule({
    notifications: [{
      id: TEST_NOTIFICATION_ID,
      title: title || 'IT Move siap mengingatkanmu',
      body: body || 'Notifikasi perangkat sudah aktif.',
      schedule: { at: new Date(Date.now() + 700) },
      smallIcon: 'ic_stat_itmove',
      iconColor: '#006a43',
      extra: { source: 'itmove-notification-test' }
    }]
  });
  return true;
}

async function scheduleWellnessReminder({ kind, at, title, body }) {
  if (!isNativePlatform) return false;
  const id = kind === 'eye' ? WELLNESS_EYE_ID : WELLNESS_WATER_ID;
  const when = new Date(at);
  if (!Number.isFinite(when.getTime()) || when.getTime() <= Date.now()) return false;
  if (await readPermission() !== 'granted') return false;
  await LocalNotifications.cancel({ notifications: [{ id }] }).catch(() => {});
  await LocalNotifications.schedule({ notifications: [{
    id, title: title || (kind === 'eye' ? 'IT Move · Istirahat mata' : 'IT Move · Hidrasi'),
    body: body || (kind === 'eye' ? 'Alihkan pandangan ke objek jauh selama 20 detik.' : 'Waktunya minum air putih.'),
    schedule: { at: when }, smallIcon: 'ic_stat_itmove', iconColor: '#006a43',
    extra: { source: 'itmove-wellness', kind }
  }] });
  return true;
}
async function cancelWellnessReminder(kind) {
  if (!isNativePlatform) return;
  const id = kind === 'eye' ? WELLNESS_EYE_ID : WELLNESS_WATER_ID;
  await LocalNotifications.cancel({ notifications: [{ id }] }).catch(() => {});
}

window.ITMoveNative = Object.freeze({
  isNativePlatform,
  platform: Capacitor.getPlatform(),
  getNotificationPermission: readPermission,
  requestNotificationPermission: requestPermission,
  scheduleReminder,
  cancelReminder,
  scheduleWellnessReminder,
  cancelWellnessReminder,
  showNotification,
  updateWidgetData: async data => { if (!isNativePlatform) return false; await ITMoveWidget.updateWidgetData(data); return true; },
  consumeWidgetWaterAdd: async () => { if (!isNativePlatform) return 0; const result=await ITMoveWidget.consumeWidgetWaterAdd(); return Number(result?.amount)||0; },
  consumeWidgetAction: async () => { if (!isNativePlatform) return ''; const result=await ITMoveWidget.consumeWidgetAction(); return String(result?.action||''); }
});
