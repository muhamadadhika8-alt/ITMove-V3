import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const androidRoot = path.join(projectRoot, 'android');
const manifestPath = path.join(androidRoot, 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(manifestPath)) {
  console.error('Proyek Android belum dibuat. Jalankan: npm run android:add');
  process.exit(1);
}

let manifest = fs.readFileSync(manifestPath, 'utf8');
const permissions = [
  '<uses-permission android:name="android.permission.CAMERA" />',
  '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
  '<uses-feature android:name="android.hardware.camera.any" android:required="false" />'
];
for (const entry of permissions) {
  const match = entry.match(/android:name="([^"]+)"/);
  const name = match?.[1];
  if (name && !manifest.includes(`android:name="${name}"`)) {
    manifest = manifest.replace(/(<manifest\b[^>]*>)/, `$1\n    ${entry}`);
  }
}
fs.writeFileSync(manifestPath, manifest);

const androidResources = path.join(projectRoot, 'resources', 'android');
const appResources = path.join(androidRoot, 'app', 'src', 'main', 'res');

function copyResource(relativeSource, relativeTarget, { required = true } = {}) {
  const source = path.join(androidResources, relativeSource);
  const target = path.join(appResources, relativeTarget);
  if (!fs.existsSync(source)) {
    const message = `Resource Android ${required ? 'wajib' : 'opsional'} tidak ditemukan: ${path.relative(projectRoot, source)}`;
    if (required) throw new Error(`${message}. Pastikan folder resources/android dari paket IT Move ikut diekstrak.`);
    console.warn(`[skip] ${message}`);
    return false;
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
  return true;
}

for (const density of ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi']) {
  copyResource(`mipmap-${density}/ic_launcher.png`, `mipmap-${density}/ic_launcher.png`);
  copyResource(`mipmap-${density}/ic_launcher_foreground.png`, `mipmap-${density}/ic_launcher_foreground.png`);
}
for (const name of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
  copyResource(`mipmap-anydpi-v26/${name}`, `mipmap-anydpi-v26/${name}`);
}
copyResource('values/ic_launcher_background.xml', 'values/ic_launcher_background.xml');
copyResource('drawable/ic_stat_itmove.xml', 'drawable/ic_stat_itmove.xml');

console.log('Konfigurasi Android IT Move diterapkan: izin kamera, izin notifikasi, launcher icon, adaptive icon, dan ikon status notifikasi.');
console.log('Buka proyek dengan: npm run android:open');
