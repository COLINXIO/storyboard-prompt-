@echo off
chcp 65001 >nul 2>&1
title 停止服务

echo.
echo  正在停止 8090 端口上的服务...
echo.

for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8090 ^| findstr LISTENING') do (
    taskkill /PID %%a /F >nul 2>&1
    echo  [√] 已终止进程 PID: %%a
)

echo.
echo  服务已停止。
timeout /t 2 >nul
