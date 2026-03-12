# E2E 測試報告 — Dropbox 檔案管理 UI

**測試日期**: 2026-03-12
**測試網址**: http://localhost:5173
**專案**: Vue 3 + Vite + TypeScript + Tailwind CSS
**測試工具**: agent-browser (Playwright)

---

## 測試總覽

| # | 測試項目 | 類型 | 結果 |
|---|---------|------|------|
| E2E-01 | 頁面基本載入 | 必要 | ✅ PASS |
| E2E-02 | Sidebar Active 切換 | 必要 | ✅ PASS |
| E2E-03 | 資料夾網格渲染 | 必要 | ✅ PASS |
| E2E-04 | Recent Files 表格渲染 | 必要 | ✅ PASS |
| E2E-05 | 頭像重疊 + "+N" 顯示 | 必要 | ✅ PASS |
| E2E-06 | 搜尋功能 | 加分 | ✅ PASS |
| E2E-07 | 排序功能 | 加分 | ✅ PASS |
| E2E-08 | 三點選單（More Menu） | 加分 | ✅ PASS |
| E2E-09 | Mobile RWD 響應式 | 必要 | ✅ PASS |

**結果：9 / 9 全部通過**

---

## E2E-01 頁面基本載入

**驗證項目：**
- Dropbox logo 顯示 ✅
- 搜尋列顯示 ✅
- 側邊欄導覽項目顯示（6 項）✅
- 資料夾網格區塊顯示（6 個卡片）✅
- Recent Files 表格標題顯示 ✅

![E2E-01 頁面載入](./screenshots/e2e-01-load.png)

---

## E2E-02 Sidebar Active 切換

**驗證項目：**
- 預設 Home 為 active（藍色文字 + 左側 Dropbox logo 指示器）✅
- 點擊 My Files → active 切換到 My Files ✅
- 點擊 Starred → active 切換 ✅
- 每次只有一個項目為 active ✅

| Home (預設) | My Files | Starred |
|------------|----------|---------|
| ![Home](./screenshots/e2e-02-home.png) | ![My Files](./screenshots/e2e-02-myfiles.png) | ![Starred](./screenshots/e2e-02-starred.png) |

---

## E2E-03 資料夾網格渲染

**驗證項目：**
- 顯示剛好 6 個資料夾卡片（3 欄 × 2 列）✅
- Documents ✅ / Music ✅ / ProjectK ✅
- Rico Media ✅ / New Dev ✅ / Files 2022 ✅
- 每張卡片有修改日期、共享頭像、Inside Files 數量 ✅

![E2E-03 資料夾網格](./screenshots/e2e-03-folders.png)

---

## E2E-04 Recent Files 表格渲染

**驗證項目：**
- Website Design.png — 2.8 MB — Dec 13, 2022 ✅
- UX-UI.zip — 242 MB — Dec 12, 2022 ✅
- Office.mp4 — 1.8 GB — Dec 12, 2022 ✅
- 每筆有對應 icon、日期、共享頭像 ✅

![E2E-04 Recent Files 表格](./screenshots/e2e-04-table.png)

---

## E2E-05 頭像重疊 + "+N" 顯示

**驗證項目：**
- 頭像重疊排列（負 margin 實現堆疊效果）✅
- Documents：4 個頭像 + `+86` badge ✅
- Music：4 個頭像 + `+85` badge ✅
- ProjectK：3 個頭像，無 badge（人數未超過上限）✅
- Rico Media `+52` / New Dev `+22` / Files 2022 `+12` ✅

> 截圖見 E2E-03，資料夾卡片中可見各 badge 數值。

---

## E2E-06 搜尋功能

**驗證項目：**
- 輸入 "Website" → 資料夾顯示「No folders match "Website"」✅
- Recent Files 只剩 Website Design.png ✅
- 清空搜尋 → 恢復預設（6 個資料夾 + 3 筆檔案）✅
- 無結果提示訊息正確顯示 ✅

| 搜尋 "Website" | 清空搜尋 |
|--------------|---------|
| ![搜尋 Website](./screenshots/e2e-06-search-website.png) | ![清空搜尋](./screenshots/e2e-06-search-clear.png) |

---

## E2E-07 排序功能

**驗證項目：**
- 點擊 Name → asc：Office.mp4 → UX-UI.zip → Website Design.png ✅
- 再點 Name → desc：Website Design.png → UX-UI.zip → Office.mp4 ✅
- 第三次點 Name → 清除排序，恢復原始順序 ✅
- File Size、Last Modified 欄位標頭可互動 ✅

| 升序 (asc) | 降序 (desc) | 清除排序 |
|-----------|------------|---------|
| ![升序](./screenshots/e2e-07-sort-name-asc.png) | ![降序](./screenshots/e2e-07-sort-name-desc.png) | ![清除](./screenshots/e2e-07-sort-name-clear.png) |

---

## E2E-08 三點選單（More Menu）

**驗證項目：**
- 點擊 `⋯` 按鈕 → 下拉選單出現 ✅
- 選單包含 5 個選項：Open / Rename / Share / Download / Delete ✅
- Delete 顯示為紅色 ✅
- 以分隔線區隔 Delete ✅
- 點擊選單外部 → 選單關閉 ✅
- 使用 `Teleport` 渲染到 body，位置正確無被截斷 ✅

| 選單開啟 | 選單關閉 |
|---------|---------|
| ![More Menu 開啟](./screenshots/e2e-08-moremenu.png) | ![More Menu 關閉](./screenshots/e2e-08-menu-closed.png) |

---

## E2E-09 Mobile RWD 響應式

**測試裝置寬度：** 375px（iPhone SE）

**驗證項目：**
- Sidebar 預設隱藏 ✅
- Header 右上角顯示漢堡選單按鈕（三橫線）✅
- 點擊漢堡 → Sidebar 從左側滑入，顯示 Dropbox logo + 6 個導覽項目 ✅
- 背景半透明遮罩正確顯示 ✅
- 資料夾改為單欄垂直排列（非桌面版 3x2 grid）✅

| Mobile 預設 | Sidebar 滑入 |
|------------|-------------|
| ![Mobile 預設](./screenshots/e2e-09-mobile.png) | ![Sidebar 開啟](./screenshots/e2e-09-sidebar-open.png) |

---

## 截圖清單

| 檔案 | 對應測試 |
|-----|---------|
| `e2e-01-load.png` | E2E-01 頁面載入 |
| `e2e-02-home.png` | E2E-02 Home active |
| `e2e-02-myfiles.png` | E2E-02 My Files active |
| `e2e-02-starred.png` | E2E-02 Starred active |
| `e2e-03-folders.png` | E2E-03 資料夾網格 |
| `e2e-04-table.png` | E2E-04 Recent Files 表格 |
| `e2e-06-search-website.png` | E2E-06 搜尋篩選中 |
| `e2e-06-search-clear.png` | E2E-06 清空搜尋 |
| `e2e-07-sort-name-asc.png` | E2E-07 Name 升序 |
| `e2e-07-sort-name-desc.png` | E2E-07 Name 降序 |
| `e2e-07-sort-name-clear.png` | E2E-07 清除排序 |
| `e2e-08-moremenu.png` | E2E-08 選單開啟 |
| `e2e-08-menu-closed.png` | E2E-08 選單關閉 |
| `e2e-09-mobile.png` | E2E-09 Mobile 預設 |
| `e2e-09-sidebar-open.png` | E2E-09 Sidebar 滑入 |
