@echo off
title 서버 완전 종료
echo 무중단 서버(PM2)를 종료합니다...
"C:\Users\i0215272\AppData\Roaming\npm\pm2.cmd" stop schedule-app
"C:\Users\i0215272\AppData\Roaming\npm\pm2.cmd" delete schedule-app
taskkill /f /im node.exe 2>nul
echo.
echo 서버가 완전히 종료되었습니다.
pause
