@echo off
setlocal
cd /d "%~dp0"
echo ========================================
echo       IT MOVE - MULTI PLATFORM v3.0.0
echo ========================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js belum terpasang. Install Node.js 22.12+ terlebih dahulu.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Menginstall dependency proyek...
  call npm install
  if errorlevel 1 goto failed
)
call npm start
if errorlevel 1 goto failed
exit /b 0
:failed
echo.
echo Proses gagal. Periksa pesan error di atas.
pause
exit /b 1
