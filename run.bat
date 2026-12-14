@echo off
title AppCraft AI - Prompt to Android APK SaaS
echo ===================================================
echo     Launching AppCraft AI (Lovable for Android)
echo ===================================================
echo.
echo Starting Backend API Server (Port 5000)...
start "AppCraft Backend" cmd /k "cd server && node index.js"
timeout /t 2 /nobreak > nul

echo Starting Frontend Studio UI (Port 5173)...
start "AppCraft Frontend" cmd /k "cd client && npm run dev"
timeout /t 2 /nobreak > nul

echo.
echo ===================================================
echo   System running at: http://localhost:5173
echo ===================================================
start http://localhost:5173
