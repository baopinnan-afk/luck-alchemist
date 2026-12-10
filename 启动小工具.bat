@echo off
cd /d "%~dp0"
echo 正在启动【倒霉转运炼金术】本地服务...
start "" http://localhost:3456
node server.js
pause
