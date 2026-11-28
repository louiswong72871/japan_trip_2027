# Design System Master File

**Project:** 2027仙台冬旅計劃
**Updated:** 2026-11-19
**Theme:** Pixel Art + RISO inks（ui-ux-pro-max 的 `pixel-art` 風格：銳利直角、有限色票、塊狀介面、約 4px 像素單位；配色不是 skill 的 NES 彩虹或青綠地產預設）
**Structure:** 左欄塊狀分頁 + 全日垂直時間軸；用色塊與間距分開區塊，不用預設描邊
**Motion:** 短、分格（`steps`）轉場；首次 intro、切日、對話框；無 pin、無 scroll-jack
**Skill note:** 使用了 ui-ux-pro-max 的 `pixel-art` 風格，以及 typography pairing「Pixel Retro」（Press Start 2P + VT323，僅限拉丁文／數字）。ui-ux-pro-max 的顏色資料庫沒有 risograph／riso 色票（搜尋為 0）；本主題的螢光粉、青綠、聯邦藍是依真實 RISO 油墨另行制定，不是資料庫配對。

---

## Global Rules

### Color Palette

淺色・冷調無塗佈紙／灰粉米紙：

| Role | Hex | CSS Variable | Notes |
|------|-----|--------------|-------|
| Background | `#F2EEF0` | `--bg` | 冷灰粉紙底。不是暖黃奶油 `#F4EBD8`，也不是舊編輯風純白 |
| Foreground | `#14151A` | `--fg` | 藍黑墨，正文 |
| Card | `#E8E6EA` | `--card` | 平面色塊，用來分開區塊，不是描邊框 |
| Muted | `#DDD8DC` | `--muted` | 側欄、輸入、交替列 |
| Muted Foreground | `#5A5560` | `--muted-fg` | ≥4.5:1 on paper / muted |
| Accent (fill) | `#FF48B0` | `--accent` / `--primary` | RISO Fluorescent Pink。淺底只作填色，不作正文 |
| On Accent | `#14151A` | `--on-accent` | 粉紅底用墨字（白字對比不足） |
| Accent Text | `#8E1854` | `--accent-text` | 連結用較深的burgundy-pink（螢光粉在紙底對比不足） |
| Teal (2nd ink) | `#00747A` | `--teal` | RISO Teal，時間軸脊線與次要填色。`--on-teal` 為紙色 |
| Federal Blue | `#2F5F8A` | `--blue` | 第三墨，少用 |
| Destructive | `#8C1D40` | `--destructive` | Burgundy，警示／危險 |
| Warning wash | `#F3D5E4` / `#8C1D40` | `--warning-bg` / `--warning-fg` | 待確認、callout |
| Success wash | `#D3E6E6` / `#0E4F54` | `--success-bg` / `--success-fg` | 已確認／已完成 |
| Ring | `#14151A` | `--ring` | 只用於 `:focus-visible`，不是預設邊框 |
| Border | `transparent` | `--border` | 元件預設不畫彩色描邊 |

深色・墨紙舞台：

| Role | Hex | Notes |
|------|-----|-------|
| Background | `#14151A` | 冷調墨紙 |
| Foreground | `#F2EEF0` | 紙色正文 |
| Card | `#1C1D24` | |
| Muted | `#191A20` | |
| Muted Foreground | `#B8B3BA` | |
| Accent | `#FF48B0` | 同一螢光粉填色 |
| On Accent | `#14151A` | |
| Accent Text | `#FF48B0` | 深底上螢光粉對比充足（≥4.5:1） |
| Teal | `#2AA0A8` | 深底上提高明度以便辨識 |
| Federal Blue | `#7EA0C4` | |
| Destructive | `#E86A9A` | |
| Ring | `#F2EEF0` | 只用於 `:focus-visible` |

**不要用** 舊主題色票：rubber-hose 暖黃奶油與賽璐璐黃 `#FAC014`、Editorial 白／黑／黃、樹冰夜燈、圍爐暖冬、ui-ux-pro-max 奶油＋陶土／海軍藍、NES 彩虹預設。選中分頁與強調色只來自粉紅／青綠／藍這些 RISO 墨。

### No default borders

「No border color apply」：卡片、按鈕、分頁、對話框、表格、callout、徽章、輸入框都**不要**預設彩色描邊、墨線框或 3px rubber-hose stroke。用平面色塊、間距與字級分開 UI。`:focus-visible` 才使用高對比 ring。像素風用直角（radius 0，或 4px 階）但不另加 border-color。也不用 skill 建議的 `box-shadow` 像素描邊，以免變相畫框。

### Typography

- **Chinese body:** Noto Sans TC（正文、分頁中文、時間軸說明、按鈕）
- **Chinese headings:** Noto Serif TC（中文標題、對話框標題、時間軸節點標題、日名膠囊）
- **Latin / pixel display:** Press Start 2P（只用於 `DAY` 標籤與較大的拉丁日期如 `1.10`）
- **Latin / pixel labels:** VT323（分頁上的 `1/10` 等拉丁數字）。字族堆疊含 Noto Sans TC。
- **不要**把中文放進 Press Start 2P、VT323 或 Geist Pixel（沒有繁體中文，會 tofu）。不確定是否含繁體 glyph 的像素字型，一律不用來排中文。
- 正文 `1.125rem`、行高約 `1.55`。像素展示字只用在標籤，不排長段行程文字。Press Start 2P 字寬很大，章節日期用較克制的字級，不要再套舊的 `text-5xl` serif 尺寸。

### Radius and pixel unit

- `--radius` / `--radius-sm`: `0`
- `--pixel-size`: `4px`（半色調點距、滑塊分格位移）
- 時間軸脊線是階狀／像素直條，節點是方塊，不是橡膠圓管。

### Signature accents

只這些位置用螢光粉或青綠作為固定狀態色，不是 hover：

- 選中分頁：螢光粉方塊滑塊跟隨目前或游標所在項目（約 0.4 秒，`steps(6)`）；文字為 `on-accent` 墨字。離開選單時滑塊回到當日。
- 時間軸：青綠像素脊線；首個／當日節點實心粉紅，其餘為 muted 方塊。
- 各日標題旁的中文日名：粉紅填色方塊、墨字、無描邊。
- 頁面背景：冷紙上粉紅／青綠的柔和 ink wash + 4–8px RISO 半色調點。減少動態時凍結。各日頂部用該日照片做橫幅，可加很淡的半色調，場景仍要可辨識；不要另加全站共用主視覺橫幅。

不要把警示 callout 做成黃框或描邊框；用淡粉紅洗色與 typography。

---

## Layout

- 每日分頁在左側固定側欄（sticky DayTabs），方塊分頁、無描邊。側欄用 muted 色塊與主欄分開，不用右邊框。主欄約 `max-w-5xl`。不要加 Lenis／smooth-scroll。各日照片做主欄全寬橫幅，日期標題疊在圖上方；用深色漸層與字影保證對比。圖下角註明 Wikimedia 作者與授權，連到原檔。1/16 只用豊島園駅，不用哈利波特官方或角色圖片。
- 單日主體是垂直時間軸：左側時刻、中間像素脊線、右側要做的事。按早上／下午／晚上分段，段與段之間用青綠分隔條，不要加行銷描述或概述。確認與紀錄放在主欄右側，大螢幕固定可見。警示、callout、必做事項必須保留。
- 不要改行程事實或時刻。不要寫門禁、信箱號碼或住宿完整街址。

---

## Motion

用 GSAP core + `@gsap/react` 的 `useGSAP`（scope ref、自動清理）。只在 client 跑。用 transform 別名（`x`, `y`, `autoAlpha`），不要動畫 layout 屬性，不要 squash-and-stretch 回彈。減少動態時 skip 或 `duration: 0`。

- **首次造訪 intro**（`sessionStorage` 旗標 `sendai-2027-intro-seen`，回訪跳過）：約 1.5–2 秒。螢光粉 wipe，以 `steps` 分格移出。不要長時間鎖捲動，不要劇場式長 loader。
- **切日／首次顯示當日**：標題與時間軸節點分格 fade／位移，短 stagger，約 280–350ms。
- **保留**：dialog 開關、備選展開收合、切日時捲回版面頂、`:focus-visible`。
- **不要**：ScrollTrigger pin、scroll-jack、Lenis、全站共用 Hero 視差。
- **不要**在一般按鈕、連結、卡片上做 hover 變色、底、亮度、位移或顏色 wipe。例外：每日分頁的滑塊可在 pointerenter 時跟隨項目。減少動態時滑塊立即到位、背景半色調不移動、intro 與 stagger 跳過。
- 選中／active／pressed／expanded／open／`aria-current` 仍可用粉紅或青綠作為狀態填色。

---

## Components

- 按鈕 `min-height: 44px`、直角、無描邊。待辦「新增」＝accent／primary（粉紅底墨字）。出發準備、改回待確認、確認備註＝secondary（muted 色塊＋墨字）。可點元素使用 `cursor-pointer`。
- 待辦顯示在對應那一日。出發準備在側欄開啟置中對話框，做成可勾選的必備清單（只存在該瀏覽器）。
- Dialog 置中、focus trap、無描邊、直角色塊。
- TextLink 用 `accent-text`，正常狀態已有底線。
- 徽章用文字＋平面色塊，無描邊。
- Alternatives 靠 `aria-expanded`；展開後才出現色塊面板。
- 表格與清單用交替填色或間距分行，不用外框線。

---

## Anti-Patterns (Do NOT Use)

- ❌ 暖黃奶油紙、`#FAC014` 黃強調、黃描邊
- ❌ 元件預設彩色 border／墨線框／像素 box-shadow 描邊
- ❌ Hover 變色／底／亮度／位移／顏色 wipe
- ❌ 用 emoji 當 icon
- ❌ 用螢光粉做淺色紙底上的正文色
- ❌ 粉紅底白字（對比不足）
- ❌ 把警示與必做事項刪成「乾淨版面」
- ❌ 改行程文案或交通事實來遷就視覺
- ❌ pin 區塊或 scroll-jack
- ❌ 用缺繁體中文的字體排中文
- ❌ 把照片像素化到無法辨識場景

---

## Pre-Delivery Checklist

- [ ] 淺＋深：正文對比 ≥4.5:1
- [ ] 44px 最小點擊高度
- [ ] sticky 分頁不遮內容
- [ ] dialog focus trap
- [ ] `prefers-reduced-motion` 跳過 intro 與 stagger，滑塊跳位，半色調不移動
- [ ] 無 hover 視覺特效（分頁滑塊跟隨除外）
- [ ] 無 emoji 當 icon
- [ ] 元件預設無彩色描邊
- [ ] 375／768／1024／1440
- [ ] 行程事實與警示仍在對應分頁
