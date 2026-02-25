@echo off
title PM2 서버 안정화 시작
echo PM2를 사용하여 서버를 무중단 상태로 실행합니다...

:: 기존 앱 종료 (이미 실행 중일 경우를 대비)
"C:\Users\i0215272\AppData\Roaming\npm\pm2.cmd" delete schedule-app 2>nul

:: 서버 실행 (자동 재시작 설정 포함)
"C:\Users\i0215272\AppData\Roaming\npm\pm2.cmd" start server.js --name schedule-app --watch

:: 리스트 출력
"C:\Users\i0215272\AppData\Roaming\npm\pm2.cmd" list

echo.
echo 서버가 무중단 모드로 구동되었습니다!
echo 컴퓨터를 껐다 켜도 자동으로 실행되게 하려면 윈도우 시작 프로그램에 이 파일을 등록하세요.
pause
