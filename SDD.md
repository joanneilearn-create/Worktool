這是一份為 **AI Coding Agent** (如 Claude Code, Cursor) 量身打造的企業級軟體設計文件 (SDD)，針對您提供的「跨平台 (AMD/Intel) 自動化硬體失效診斷系統」PRD 進行深度的技術架構規劃。

---

# [專案名稱] 跨平台 (AMD/Intel) 自動化硬體失效診斷系統 軟體設計文件 (SDD)

## 文件資訊
| 項目 | 內容 |
|------|------|
| 文件版本 | 1.0 |
| 建立日期 | 2026年5月18日 |
| 對應 PRD 版本 | 1.0 |
| 文件狀態 | 審核中 |

---

## 1. 簡介

### 1.1 文件目的
本文件定義了「自動化硬體失效診斷系統」的技術架構、資料結構與模組設計。本文件旨在提供給 AI Coding Agent 作為開發指南，確保系統實作符合企業級穩定性、安全性與高效能診斷需求。

### 1.2 專案概述
本專案為桌面應用程式，採用 Electron 框架整合 React 前端與 Node.js 後端。系統核心功能在於自動化呼叫 WinDbg 工具鏈，解析 Windows Dump 檔案，並針對 AMD MCA 與 Intel MCE 暫存器進行硬體層級的解碼，同時與 BIOS 文字日誌進行時間軸對齊分析。

### 1.3 系統範圍
- **核心功能**：Dump 自動解析、MCA/MCE 暫存器解碼、BIOS 日誌關鍵字高亮、異質日誌時間軸對齊。
- **邊界限制**：僅限 Windows 10/11 x64 系統，所有分析於本地端完成。
- **排除項目**：不包含遠端雲端分析、不包含自動修復驅動功能。

### 1.4 術語與縮寫
| 術語 | 定義 |
|------|------|
| MCA | Machine Check Architecture (AMD 處理器錯誤回報機制) |
| MCE | Machine Check Exception (Intel 處理器錯誤回報機制) |
| IPC | Inter-Process Communication (Electron 主進程與渲染進程通訊) |
| WinDbg | Windows Debugger，系統診斷核心工具 |
| TDR | Timeout Detection and Recovery (顯卡驅動逾時重設) |

---

## 2. 技術架構

### 2.1 技術選型總覽
| 層級 | 技術選擇 | 版本 | 選用理由 |
|------|----------|------|----------|
| 宿主框架 | Electron | 30.x | 結合 Web 開發效率與 Node.js 底層系統存取權限 |
| 前端框架 | React | 18.x | 組件化開發，適合複雜的分析儀表板 |
| 狀態管理 | Zustand | 最新 | 輕量化，適合桌面應用的局部狀態管理 |
| 樣式處理 | Tailwind CSS | 3.x | 快速建構標準化企業 UI |
| 後端環境 | Node.js | 20.x | 穩定長效版本，支援 `child_process` 呼叫外部工具 |
| 本地資料庫 | Better-SQLite3 | 最新 | 儲存解析模板、歷史紀錄，無需伺服器 |

### 2.2 系統架構圖
系統採用 Electron 的雙進程架構，確保解析耗時任務不阻塞 UI：

```
┌─────────────────────────────────────────────────────────────┐
│                 渲染進程 (Renderer Process - React)          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ Dashboard   │  │ Log Viewer  │  │ Register Map│          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└───────────────────────▲─────────────▼───────────────────────┘
                        │     IPC     │
┌───────────────────────▼─────────────▲───────────────────────┐
│                   主進程 (Main Process - Node.js)            │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐ │
│  │ WinDbg Wrapper │  │ Register Decoder│  │ File System    │ │
│  └───────┬────────┘  └────────────────┘  └───────┬────────┘ │
└──────────┼───────────────────────────────────────┼──────────┘
           ▼                                       ▼
┌───────────────────────┐               ┌─────────────────────┐
│   外部工具 (kd.exe)    │               │  本地日誌與 Dump 檔案 │
└───────────────────────┘               └─────────────────────┘
```

### 2.3 目錄結構
```
auto-diag-tool/
├── src/
│   ├── main/                 # Electron 主進程程式碼
│   │   ├── services/         # WinDbg, FileParser, Decoder 邏輯
│   │   ├── ipc/              # IPC 通訊定義
│   │   └── main.ts           # 程式進入點
│   ├── renderer/             # React 前端程式碼
│   │   ├── components/       # UI 元件 (Timeline, CodeViewer)
│   │   ├── hooks/            # 自定義 Hook (useDiagnostic)
│   │   ├── store/            # Zustand 狀態管理
│   │   └── App.tsx
│   ├── shared/               # 通用型別與常數定義
│   └── preload/              # 暴露給渲染進程的 API (ContextBridge)
├── resources/                # 靜態資源、解析模板 (JSON)
├── tests/                    # 單元與整合測試
├── electron-builder.json     # 打包設定
└── package.json
```

---

## 3. 資料設計

### 3.1 資料庫選型
- **選用資料庫**：SQLite (透過 `better-sqlite3`)。
- **選用理由**：單機應用首選，支援結構化查詢解析歷史與 BIOS Regex 模板。

### 3.2 實體關係圖 (ER Diagram)
```
[AnalysisTask] 1 ──── * [DiagnosticLog]
    │
    └── 1 ──── 1 [RegisterDecodeResult]
[LogTemplate] 1 ──── * [DiagnosticLog] (解析規則關聯)
```

### 3.3 資料表設計

**Table: `analysis_tasks` (分析任務紀錄)**
| 欄位名稱 | 資料型態 | 允許 NULL | 預設值 | 說明 | 約束 |
|----------|----------|-----------|--------|------|------|
| id | TEXT (UUID) | NO | - | 任務主鍵 | PRIMARY KEY |
| file_path | TEXT | NO | - | Dump 檔案路徑 | - |
| platform | TEXT | NO | - | AMD 或 Intel | - |
| bugcheck_code | TEXT | YES | - | 藍屏錯誤代碼 | - |
| created_at | DATETIME | NO | CURRENT_TIMESTAMP | 建立時間 | - |

**Table: `parsing_templates` (BIOS 解析模板)**
| 欄位名稱 | 資料型態 | 允許 NULL | 預設值 | 說明 | 約束 |
|----------|----------|-----------|--------|------|------|
| id | INTEGER | NO | AUTO | 主鍵 | PRIMARY KEY |
| version_name | TEXT | NO | - | BIOS 版本/專案代號 | UNIQUE |
| regex_pattern | TEXT | NO | - | 用於解析的正規表達式 | - |
| highlight_keys| TEXT | YES | - | JSON 陣列，存儲關鍵字 | - |

---

## 4. 模組設計

### 4.1 模組總覽
| 模組名稱 | 檔案路徑 | 職責 | 依賴模組 |
|----------|----------|------|----------|
| WinDbgService | `src/main/services/WinDbgService.ts` | 執行 kd.exe，擷取 Stack 與暫存器 | child_process |
| PlatformDecoder | `src/main/services/PlatformDecoder.ts` | AMD MCA/Intel MCE 邏輯轉譯 | 無 |
| LogCorrelation | `src/main/services/LogCorrelation.ts` | BIOS 與 OS 時間軸對齊邏輯 | fs-extra |
| IPCManager | `src/main/ipc/index.ts` | 處理前後端請求分發 | electron |

### 4.2 WinDbgService (`WinDbgService.ts`)

**職責：** 封裝對外部 `kd.exe` 的呼叫，處理符號表 (Symbols) 路徑，並結構化輸出解析結果。

**類別定義 (TypeScript)：**

```typescript
export interface AnalysisResult {
  bugCheckCode: string;
  stackTrace: string[];
  registers: Record<string, string>;
  possibleCause: string;
}

class WinDbgService {
  /**
   * 執行 Dump 分析
   * @param dumpPath Dump 檔案路徑
   * @param symbolPath 符號伺服器路徑
   */
  async analyzeDump(dumpPath: string, symbolPath: string): Promise<AnalysisResult> {
    // 1. 構建 kd.exe 指令 (例如: kd.exe -z <path> -c "!analyze -v; q")
    // 2. 使用 child_process.spawn 執行
    // 3. 透過 Regex 過濾輸出流
    // 4. 回傳結構化結果
  }
}
```

### 4.3 PlatformDecoder (`PlatformDecoder.ts`)

**職責：** 根據硬體架構將原始 16 進位暫存器值轉譯為人類可讀訊息。

**核心函數：**
| 函數名稱 | 輸入參數 | 回傳值 | 說明 |
|----------|----------|------|----------|
| decodeAMDMCA | (statusReg: string) | MCADecodedObject | 轉譯 MCA Status 欄位 (Error Code, UC, PCC 等) |
| decodeIntelMCE | (mcgStatus: string) | MCEDecodedObject | 轉譯 Intel MCE 異常類型 |

---

## 5. 介面設計

### 5.1 使用者介面 (UI) 設計

**頁面清單：**
| 頁面名稱 | 路徑 | 功能說明 | 主要元件 |
|----------|------|----------|----------|
| 分析主頁 | `/` | 載入 Dump/Log，顯示分析狀態 | FilePicker, ProgressSteppers |
| 診斷報告頁 | `/report/:id` | 顯示時間軸、暫存器、堆疊與建議 | Timeline, RegisterTable, CodeViewer |
| 設置頁 | `/settings` | 配置符號表路徑、BIOS 解析 Regex | ConfigForm |

**頁面詳細設計 - 診斷報告頁**
- **互動行為**: 
  - 使用者拖動「時間對齊滑桿」，動態調整 BIOS Log 與 OS Log 的時間偏移量。
  - 點擊「MCA 暫存器」欄位，彈出 Popover 顯示位元層級的詳細定義。

### 5.2 API 設計 (IPC)

**IPC Channel 清單：**
| 方法類型 | Channel 名稱 | 功能 | 參數 | 回傳 |
|----------|--------------|------|------|------|
| Invoke | `analysis:start` | 開始 Dump 分析 | `{ dumpPath, symbolPath }` | `AnalysisResult` |
| Invoke | `log:parse-bios` | 解析 BIOS 日誌 | `{ logPath, templateId }` | `ParsedLog[]` |
| Send | `report:export-pdf` | 匯出 PDF 報告 | `{ taskId }` | - |

---

## 6. 安全設計

### 6.1 認證機制
- **員工驗證**: 程式啟動時呼叫 `whoami` 取得 Windows 帳號，並比對本地白名單或簡單的員工 ID 欄位。

### 6.2 資料安全
- **無雲端原則**: 核心程式碼嚴禁引用任何外部網域的 API (除了符號伺服器)。
- **符號安全**: 符號伺服器連線強制要求檢查 HTTPS 憑證。

---

## 7. 錯誤處理與日誌

### 7.1 錯誤處理策略
| 錯誤類型 | 處理方式 | 用戶提示 | 日誌級別 |
|----------|----------|----------|----------|
| WinDbg 未安裝 | 檢查環境變數 | 「請安裝 Windows SDK 並設定環境變數」 | ERROR |
| 符號表載入失敗 | 進入 Offline 模式 | 「符號下載失敗，將以純十六進位模式顯示」 | WARNING |
| 暫存器無法識別 | 顯示原始數值 | 「未知的暫存器定義，請手動核對」 | INFO |

---

## 8. 測試策略

### 8.1 測試案例概要
| 測試案例 ID | 測試項目 | 預期結果 | 優先級 |
|-------------|----------|----------|--------|
| TC-001 | AMD Minidump 解析 | 成功擷取 MCA Status 並解碼出 `Memory Controller Error` | 高 |
| TC-002 | BIOS Log 時間對齊 | 調整 Offset 後，BIOS 的 `PowerLoss` 事件能與 OS Crash 對齊 | 中 |

---

## 9. 實作路徑 (Implementation Roadmap)

**此章節為 AI Coding Agent 的執行指南，請依序完成每個階段。**

### 階段 1: 環境建置與專案初始化

1. **初始化專案**：使用 `electron-vite` 或 `create-electron-app` 建立 React + TS 環境。
2. **安裝依賴**：
   ```bash
   npm install better-sqlite3 lucid-react zustand tailwindcss
   npm install -D electron-builder
   ```
3. **目錄規劃**：建立 `src/main`, `src/renderer`, `src/preload` 資料夾結構。

### 階段 2: 主進程核心模組 (WinDbg & Decoder)

1. **實作 `WinDbgService.ts`**：
   - 封裝 `child_process.exec`。
   - 處理 `_NT_SYMBOL_PATH` 解析邏輯。
2. **實作 `PlatformDecoder.ts`**：
   - 根據 AMD/Intel 技術手冊建立 MCA/MCE Bitmask 映射表。

### 階段 3: 前端診斷儀表板開發

1. **實作分析流程 UI**：
   - 檔案拖放區域。
   - 分析進度條。
2. **實作「聯動時間軸」元件**：
   - 左側 BIOS 事件，右側 OS 事件。
   - 實作中軸線對齊算法。

### 階段 4: 報告生成與數據持久化

1. **實作 SQLite 儲存**：紀錄每次分析結果，方便工程師回溯歷史案例。
2. **實作 HTML/PDF 導出**：使用 `electron` 的 `printToPDF` 功能將結果存為報告。

### 階段 5: 整合與邊界檢查

1. **整合認證邏輯**：啟動前檢查員工身份。
2. **性能優化**：針對大型 Dump (Full Dump)，確保解析過程中不阻塞 UI 渲染。

---
**核准簽署：**
*(本文件由資深架構師與技術顧問核定於 2026年5月18日)*