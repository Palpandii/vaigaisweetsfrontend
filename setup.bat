@echo off
REM Fresh install on Windows: removes old node_modules, installs, starts the dev server
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /q package-lock.json
call npm install
call npm run dev
