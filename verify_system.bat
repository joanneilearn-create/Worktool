@echo off
SETLOCAL EnableDelayedExpansion

echo ==========================================
echo   Hardware Diagnostic System Validator
echo ==========================================

:: 1. 檢查資料庫
echo [1/3] 檢查資料庫狀態...
if exist "diag_tool.db" (
    echo [OK] 資料庫檔案 diag_tool.db 存在。
) else (
    echo [警告] 找不到資料庫檔案。請確保執行過 run_project.bat。
)

:: 2. 注入模擬數據
echo [2/3] 正在注入模擬診斷數據...
set "PYTHONPATH=%~dp0"
"%~dp0backend\venv\Scripts\python.exe" -m backend.mock_data
if %ERRORLEVEL% NEQ 0 (
    echo [錯誤] 數據注入失敗。
) else (
    echo [OK] 模擬數據已存入資料庫。
)

:: 3. 測試後端 API
echo [3/3] 測試 API 通訊...
:: 使用 curl (Windows 10+ 內建)
curl -s -X GET "http://localhost:8000/" > nul
if %ERRORLEVEL% NEQ 0 (
    echo [警告] 無法連線至 API (http://localhost:8000)。
    echo 請確保後端服務正在運行中。
) else (
    echo [OK] 後端 API 回應正常。
)

echo.
echo ==========================================
echo 驗證完成！
echo.
echo 您現在可以開啟前端介面並查看數據了。
echo 如果您剛注入了數據，重新整理診斷頁面即可看到範例。
echo ==========================================
pause
