@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo  导师信息门户 - 本地开发
echo  ========================
echo.

where npm >nul 2>&1
if errorlevel 1 (
  echo [错误] 未找到 npm，请先安装 Node.js: https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo 正在安装依赖...
  call npm install
  if errorlevel 1 (
    echo [错误] npm install 失败
    pause
    exit /b 1
  )
)

echo.
echo  启动后请在浏览器打开:
echo  http://localhost:5173/cv
echo  http://localhost:5173/admin/login
echo.
echo  若 5173 被占用，终端会显示实际端口（如 5174）
echo.

call npm run dev
