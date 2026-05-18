@echo off
chcp 65001 >nul
SETLOCAL EnableDelayedExpansion

echo ==========================================
echo   Hardware Diagnostic API Key Setup
echo ==========================================
echo.
echo 提示：請至 Google AI Studio (https://aistudio.google.com/) 取得您的 Gemini API Key。
echo.

set /p "API_KEY=請貼上您的 Gemini API Key 並按 Enter: "

if "!API_KEY!"=="" (
    echo [警告] 未輸入金鑰，取消設定。
    pause
    exit /b 1
)

:: 1. 設定後端環境變數
echo.
echo [1/2] 正在配置後端 .env ...
(echo GEMINI_API_KEY="!API_KEY!") > backend\.env
echo [OK] backend\.env 已更新。

:: 2. 設定前端環境變數
echo [2/2] 正在配置前端 .env.local ...
(echo VITE_GEMINI_API_KEY="!API_KEY!") > zenith-engineering-system\.env.local
(echo GEMINI_API_KEY="!API_KEY!") >> zenith-engineering-system\.env.local
echo [OK] zenith-engineering-system\.env.local 已更新。

echo.
echo ==========================================
echo 配置完成！
echo.
echo 提示：金鑰已儲存於 .env 檔案中。
echo 警告：請勿將這些檔案上傳至公開代碼庫。
echo ==========================================
pause
