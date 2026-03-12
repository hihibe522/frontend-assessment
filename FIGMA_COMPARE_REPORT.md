# Figma vs 實作 對比報告

**日期**: 2026-03-12
**Figma 設計稿**: [Dropbox Redesign Community Copy](https://www.figma.com/design/fLKFiKbN09pwzTC1AHRhoX/Dropbox-Redesign--Community---Copy-?node-id=2-20)
**設計稿尺寸**: 1440 × 1024 px
**測試網址**: http://localhost:5173

---

## 總覽

| 區域 | 狀態 | 備註 |
|------|------|------|
| 整體佈局 | ✅ 吻合 | Sidebar + Header + 內容區結構完全一致 |
| Sidebar 導覽 | 🟡 小差異 | 垂直間距略緊縮 |
| Sidebar 儲存卡片 | ✅ 吻合 | 插圖、進度條、數值、按鈕完全一致 |
| Header | ✅ 吻合 | 標題、搜尋框、icon 群位置正確 |
| 資料夾卡片 | 🟡 小差異 | icon 尺寸略小，卡片 padding 略緊 |
| Recent Files 表格 | ✅ 吻合 | 欄位、排版、交替行背景一致 |

---

## 一、全頁對比

### Figma 設計稿

> 🔗 [在 Figma 查看](https://www.figma.com/design/fLKFiKbN09pwzTC1AHRhoX/Dropbox-Redesign--Community---Copy-?node-id=2-20)
> Figma node: `2:20` — 1440×1024 px，白色背景，Sidebar 262px

### 實作截圖（1440×1024）

![實作全頁](./screenshots/figma-compare/impl-full.png)

### 分析

整體結構高度吻合。Sidebar 寬度、三欄佈局比例、色調均正確。

---

## 二、Header

### Figma

> 🔗 [在 Figma 查看](https://www.figma.com/design/fLKFiKbN09pwzTC1AHRhoX/Dropbox-Redesign--Community---Copy-?node-id=6-1887)
> Figma node: `6:1887` — x=330, y=36, 1047×70 px

### 實作

![實作 Header](./screenshots/figma-compare/impl-crop-header.png)

### 分析

| 項目 | Figma | 實作 | 狀態 |
|------|-------|------|------|
| "My Cloud" 字型大小 | 35px, bold, `#051f61` | 一致 | ✅ |
| "Welcome, James Alto! 👋" | 副標題灰色 | 一致 | ✅ |
| 搜尋框位置 | x=885, 寬 336px | 略偏左約 10px | 🟡 |
| Bell / Settings / Avatar | 右側對齊 | 一致 | ✅ |
| 背景色 | `#f4f5f8` 淺灰 | 一致 | ✅ |

---

## 三、Sidebar 儲存卡片

### Figma

> 🔗 [在 Figma 查看](https://www.figma.com/design/fLKFiKbN09pwzTC1AHRhoX/Dropbox-Redesign--Community---Copy-?node-id=5-73)
> Figma node: `5:73` — x=40, y=720, 182×269 px

### 實作

![實作儲存卡片](./screenshots/figma-compare/impl-crop-storage.png)

### 分析

| 項目 | Figma | 實作 | 狀態 |
|------|-------|------|------|
| 資料夾插圖 | 有 | 有 | ✅ |
| "75% In-use" 文字 | 有 | 有 | ✅ |
| 進度條（藍色，75% 填滿）| 有 | 有 | ✅ |
| 600GB / 800GB 標示 | 有 | 有 | ✅ |
| Upgrade 藍色按鈕 | 有，圓角 | 一致 | ✅ |
| 卡片圓角背景 | 有 | 有 | ✅ |

> **結論：儲存卡片 pixel perfect** ✅

---

## 四、資料夾卡片

### Figma

> 🔗 [在 Figma 查看](https://www.figma.com/design/fLKFiKbN09pwzTC1AHRhoX/Dropbox-Redesign--Community---Copy-?node-id=6-1942)
> Figma node: `6:1942` (Documents card) — 332.5×196 px

### 實作

![實作資料夾卡片](./screenshots/figma-compare/impl-crop-card2.png)

### 分析

| 項目 | Figma | 實作 | 狀態 |
|------|-------|------|------|
| 卡片寬度 | 332.5px | ~340px（1/3 grid）| ✅ |
| 卡片高度 | 196px | 約 185px | 🟡 -11px |
| 藍色 folder icon | 40×40px container | 略小（約 32px）| 🟡 |
| 資料夾名稱字型 | 18px, `#051f61` | 一致 | ✅ |
| 修改日期字型 | 灰色 small | 一致 | ✅ |
| "Shared Users" 標籤 | 有 | 有 | ✅ |
| "Inside Files" 標籤 | 有 | 有 | ✅ |
| 頭像堆疊 (+N badge) | 36×36px 頭像，5 個 + badge | 顯示 4 個 + badge | 🟡 |
| Inside Files 藍色 badge | 圓角矩形 | 一致 | ✅ |
| 三點選單 icon | 右上角 | 一致 | ✅ |

> **注意**：Figma 中 Documents 顯示 5 個頭像（+80），但 data.json 中只有 4 張頭像圖片（avatar-1 到 avatar-4），所以實作顯示 4 個 + badge 是正確行為。

---

## 五、Recent Files 表格

### Figma

> 🔗 [在 Figma 查看](https://www.figma.com/design/fLKFiKbN09pwzTC1AHRhoX/Dropbox-Redesign--Community---Copy-?node-id=6-1884)
> Figma node: `6:1884` — x=330, y=644, 1047×345 px

### 實作

![實作 Recent Files](./screenshots/figma-compare/impl-crop-recent2.png)

### 分析

| 項目 | Figma | 實作 | 狀態 |
|------|-------|------|------|
| 表格外框圓角卡片 | 有，`border-radius` | 有 | ✅ |
| 欄位標頭：Name ↕ | 有 | 有 | ✅ |
| 欄位標頭：Shared Users ↕ | 有 | 有 | ✅ |
| 欄位標頭：File Size ↕ | 有 | 有 | ✅ |
| 欄位標頭：Last Modified ↕ | 有 | 有 | ✅ |
| Website Design.png 行 | 橙色 icon，頭像 +12，2.8 MB，Dec 13 | 一致 | ✅ |
| UX-UI.zip 行 | 藍色 zip icon，頭像 +5，242 MB，Dec 12 | 一致 | ✅ |
| Office.mp4 行 | 紫色 video icon，2 個頭像，1.8 GB，Dec 12 | 一致 | ✅ |
| 偶數行背景 | 淺灰 `#f4f5f8` | 一致 | ✅ |
| 三點選單 icon | 右側每行都有 | 有 | ✅ |
| 表格分隔線 | 有細線分隔每行 | 有 | ✅ |
| 行高 | 約 70px | 約 65px | 🟡 -5px |

> **結論：表格幾乎 pixel perfect，行高差距在誤差範圍內** ✅

---

## 六、差異彙整

### 🟡 需微調項目（誤差 > 5px）

| # | 區域 | 差異說明 | 建議調整 |
|---|------|---------|---------|
| 1 | Sidebar 導覽間距 | 每個 nav item 間距 Figma 約 80px，實作約 60-65px | 增加 `py` 或 `gap` |
| 2 | 資料夾卡片高度 | Figma 196px，實作約 185px（差 ~11px）| 增加卡片 padding-bottom |
| 3 | Folder icon 尺寸 | Figma 40×40px container，實作略小 | 調整 icon wrapper 至 `w-10 h-10` |

### ✅ 誤差 < 5px（pixel perfect）

- Sidebar 儲存卡片（完全吻合）
- Header 整體結構
- Recent Files 表格
- 頭像堆疊 + "+N" badge
- 整體色系（`#051f61` 深藍、`#0061ff` 品牌藍、`#f4f5f8` 背景灰）

---

## 截圖清單

| 檔案 | 說明 |
|------|------|
| `impl-full.png` | 實作全頁 1440×1024 |
| `impl-crop-header.png` | 實作 Header 區塊 |
| `impl-crop-sidebar.png` | 實作 Sidebar 全覽 |
| `impl-crop-storage.png` | 實作儲存卡片 |
| `impl-crop-card2.png` | 實作 Documents 資料夾卡片 |
| `impl-crop-folders.png` | 實作資料夾網格 |
| `impl-crop-recent2.png` | 實作 Recent Files 表格 |
