@echo off
SETLOCAL EnableDelayedExpansion

echo ==========================================
echo   Hardware Diagnostic System Setup
echo ==========================================

:: 0. 檢查必要工具
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [錯誤] 找不到 python 指令，請先安裝 Python 並加入 PATH。
    pause
    exit /b 1
)

where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [錯誤] 找不到 npm 指令，請先安裝 Node.js 並加入 PATH。
    pause
    exit /b 1
)

:: 1. 後端環境設定
echo [1/4] 正在配置後端 Python 環境...
pushd "%~dp0backend"
if not exist "venv" (
    echo 正在建立虛擬環境...
    python -m venv venv
    echo 虛擬環境建立完成。
)

echo 正在安裝後端依賴套件...
:: 直接使用虛擬環境中的 python 執行 pip，這樣不需要 call activate
venv\Scripts\python.exe -m pip install --upgrade pip
venv\Scripts\python.exe -m pip install -r requirements.txt
if %ERRORLEVEL% NEQ 0 (
    echo [錯誤] 後端套件安裝失敗。
    popd
    pause
    exit /b %ERRORLEVEL%
)
popd

:: 2. 資料庫初始化
echo [2/4] 正在初始化資料庫...
set "PYTHONPATH=%~dp0"
"%~dp0backend\venv\Scripts\python.exe" -m backend.init_db
if %ERRORLEVEL% NEQ 0 (
    echo [錯誤] 資料庫初始化失敗。
    pause
    exit /b %ERRORLEVEL%
)

:: 3. 前端環境設定
echo [3/4] 正在配置前端 Node.js 環境...
pushd "%~dp0zenith-engineering-system"
if not exist "node_modules" (
    echo 正在安裝前端套件 (此步驟可能需要幾分鐘)...
    call npm install
)
popd

:: 4. 啟動服務
echo [4/4] 正在啟動全端服務...

:: 啟動後端 (使用新視窗)
start "Backend: FastAPI Server" cmd /k "set "PYTHONPATH=%~dp0" && cd /d "%~dp0" && backend\venv\Scripts\python.exe -m backend.main"

:: 啟動前端 (使用新視窗)
start "Frontend: Vite Dev Server" cmd /k "cd /d "%~dp0zenith-engineering-system" && npm run dev"

echo.
echo ==========================================
echo 服務啟動指令已送出！
echo.
echo 後端 API 控制台: http://localhost:8000
echo 前端開發介面: http://localhost:3000
echo.
echo 提示：請保持上述兩個新開啟的視窗不要關閉。
echo ==========================================
pause
