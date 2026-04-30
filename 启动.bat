@echo off
chcp 65001 >nul 2>&1
title 分镜提示词生成器
cd /d "%~dp0"

echo.
echo  ╔══════════════════════════════════╗
echo  ║    分镜提示词生成器 - 本地服务    ║
echo  ╚══════════════════════════════════╝
echo.

:: 检测 Python
where python >nul 2>&1
if %errorlevel%==0 (
    echo  [√] 检测到 Python，正在启动服务...
    echo  [i] 地址: http://localhost:8090/index.html
    echo  [i] 按 Ctrl+C 停止服务
    echo.
    start "" "http://localhost:8090/index.html"
    python -m http.server 8090
    goto :end
)

:: 检测 Python3
where python3 >nul 2>&1
if %errorlevel%==0 (
    echo  [√] 检测到 Python3，正在启动服务...
    echo  [i] 地址: http://localhost:8090/index.html
    echo  [i] 按 Ctrl+C 停止服务
    echo.
    start "" "http://localhost:8090/index.html"
    python3 -m http.server 8090
    goto :end
)

:: 检测 Node.js
where npx >nul 2>&1
if %errorlevel%==0 (
    echo  [√] 检测到 Node.js，正在启动服务...
    echo  [i] 地址: http://localhost:8090/index.html
    echo  [i] 按 Ctrl+C 停止服务
    echo.
    start "" "http://localhost:8090/index.html"
    npx -y http-server -p 8090 -c-1
    goto :end
)

:: 都没有，直接打开文件（部分功能可能受限）
echo  [!] 未检测到 Python 或 Node.js
echo  [i] 将直接打开文件（剪贴板/目录选择功能可能受限）
echo.
start "" "%~dp0index.html"

:end
pause >nul
