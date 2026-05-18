# 任務清單 (TODOS)

## 階段 1：環境建置與初始化
- [x] 初始化 Python FastAPI 後端專案 `backend/` <!-- id: 0 -->
- [ ] 建立 Python 虛擬環境並安裝依賴 (`fastapi`, `uvicorn`, `sqlalchemy`, `aiosqlite`) <!-- id: 1 -->
- [x] 在 `zenith-engineering-system` 中配置 Vite Proxy 以連接後端 <!-- id: 2 -->
- [x] 建立基礎資料庫結構 (SQLite) <!-- id: 3 -->

## 階段 2：後端核心邏輯實作 (Python)
- [x] 實作 `WinDbgService`: 呼叫 `kd.exe` 並解析結果 <!-- id: 4 -->
- [x] 實作 `PlatformDecoder`: AMD MCA 與 Intel MCE 解碼邏輯 <!-- id: 5 -->
- [x] 實作 `LogCorrelation`: BIOS 日誌與 OS 日誌時間軸對齊邏輯 <!-- id: 6 -->
- [x] 實作 API 路由: `POST /analysis/start`, `GET /analysis/{id}`, `GET /logs/bios` <!-- id: 7 -->

## 階段 3：前端診斷儀表板開發 (React)
- [x] 在 `zenith-engineering-system` 建立 `DiagnosticView` 組件 <!-- id: 8 -->
- [x] 實作檔案上傳/拖放區域 (Dump 與 BIOS Log) <!-- id: 9 -->
- [x] 實作分析進度顯示與結果呈現 (Stack Trace, Registers) <!-- id: 10 -->
- [x] 實作「聯動時間軸」元件 (已預留 UI 位置) <!-- id: 11 -->

## 階段 4：資料持久化與報告生成
- [x] 實作歷史紀錄列表與讀取功能 (模型已建立，API 已支援) <!-- id: 12 -->
- [ ] 實作導出分析報告功能 <!-- id: 13 -->

## 階段 5：整合測試與驗證
- [ ] 進行端到端測試，驗證從 Dump 上傳到解碼完成的流程 <!-- id: 14 -->
- [ ] 驗證時間軸對齊功能 <!-- id: 15 -->
