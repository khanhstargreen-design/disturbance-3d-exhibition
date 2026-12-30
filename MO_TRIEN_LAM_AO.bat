@echo off
title DISTURBANCE - Trien Lam Ao 3D (500 m2)
cd /d "%~dp0"
echo ============================================================
echo   DISTURBANCE - TRIEN LAM NGHE THUAT DUONG DAI AO 3D
echo   Tac gia: Nguyen Nam Tung Khanh (MSSV: 2060469 - HUCE)
echo ============================================================
echo.
echo Dang mo trinh duyet tai http://localhost:8787 ...
echo (Giu cua so nay mo trong luc dang trinh chieu!)
echo.
start "" "http://localhost:8787"
where python >nul 2>&1
if %errorlevel%==0 (
  python -m http.server 8787
) else (
  powershell -ExecutionPolicy Bypass -File "%~dp0start_server.ps1"
)
pause
