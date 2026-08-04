@echo off
title Yeshey Ngedup - Portfolio Site
cd /d "%~dp0"
echo Starting server on http://127.0.0.1:8477/ ...
start "" http://127.0.0.1:8477/
node server.js
pause
