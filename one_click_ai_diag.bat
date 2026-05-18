@echo off
chcp 65001 >nul
SETLOCAL EnableDelayedExpansion

echo ==========================================
echo    AI 硬體診斷系統 - 一鍵啟動總控台
echo ==========================================
echo.

:: 1. 檢查 API Key
if not exist "backend\.env" (
    echo [步驟 1] 偵測到尚未配置 API 金鑰...
    call set_keys.bat
) else (
    echo [步驟 1] API 金鑰已配置。
)

:: 2. 執行系統安裝與環境建置
echo.
echo [步驟 2] 正在進行系統初始化與服務啟動...
echo (這將開啟新的視窗來運行後端與前端伺服器)
:: 我們呼叫 run_project.bat，但跳過其最後的 pause 邏輯 (如果有的話)
:: 這裡我們直接執行核心啟動邏輯
call run_project.bat

:: 3. 等待伺服器啟動完成
echo.
echo [步驟 3] 正在等待伺服器啟動 (預計 10 秒)...
timeout /t 10 /nobreak >nul

:: 4. 注入模擬數據並驗證 API
echo.
echo [步驟 4] 正在執行系統驗證與 AI 數據注入...
call verify_system.bat

echo.
echo ==========================================
echo    系統準備就緒！
echo ==========================================
echo.
echo  - 前端介面: http://localhost:3000
echo  - 後端 API : http://localhost:8000
echo  - AI 模型  : gemma-4-31b-it (已就緒)
echo.
echo  請直接切換至瀏覽器進行測試。
echo ==========================================
pause
