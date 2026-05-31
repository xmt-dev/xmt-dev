@echo off
chcp 65001 >nul
cd /d "%~dp0preview"
echo.
echo  A4 简历预览：
echo  http://localhost:8765/cv.html
echo.
start http://localhost:8765/cv.html
D:\Python312\python.exe -m http.server 8765
