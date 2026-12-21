import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const androidRoot = path.join(projectRoot, 'android');
if (!fs.existsSync(androidRoot)) {
  console.error('Folder Android belum tersedia. Jalankan npm run android:add terlebih dahulu.');
  process.exit(1);
}
const wrapper = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
const result = spawnSync(wrapper, ['assembleDebug'], {
  cwd: androidRoot,
  stdio: 'inherit',
  shell: process.platform === 'win32'
});
if (result.error) {
  console.error(`Gradle gagal dijalankan: ${result.error.message}`);
  process.exit(1);
}
if (result.status !== 0) process.exit(result.status ?? 1);
const apkPath = path.join(androidRoot, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
if (!fs.existsSync(apkPath)) {
  console.error('Build selesai, tetapi file APK debug tidak ditemukan pada lokasi standar.');
  process.exit(1);
}
console.log(`\nAPK debug berhasil dibuat: ${apkPath}`);
