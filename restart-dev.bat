@echo off
cd /d C:\Users\K_Indra\Downloads\zip
rmdir /s /q dist 2>nul
rmdir /s /q server.js 2>nul
set VITE_CONFIG_NATIVE_IGNORE_WARNING=true
npm run dev