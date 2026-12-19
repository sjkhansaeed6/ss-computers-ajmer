@echo off
title SS Computers Ajmer - Setup & Launch
echo ========================================================
echo   SS Computers Ajmer - Local Storefront & Admin Panel
echo ========================================================
cd /d C:\ss_computer
if not exist node_modules (
    echo Installing required packages...
    call npm install
)
echo Starting server on http://localhost:3000 ...
start http://localhost:3000
node server.js
pause
