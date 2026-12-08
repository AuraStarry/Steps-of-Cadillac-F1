# PROJECT.md — Steps of Cadillac F1

> 開發流程：使用 PROJECT.md 作為唯一開發狀態真相來源；每次 session 結束前都要更新。

## ⚡ 快速入口
- **階段**: Phase 1 進行中（前端骨架已啟動）
- **DOING**: 共用 Benchmark Framework 第二階段視覺增強（branding / header hierarchy / SEO polish）
- **最後更新**: 2026-12-08 Session 100（Abu Dhabi GP complete round update）

## 📋 當前 Phase TODO（按開發順序）

### Phase 0 — Discovery
1. [x] 定義專案目標（資訊站 / 內容企劃 / 工具型網站）
   - 定位：長期追蹤型 F1 資訊 / 敘事網站，以 Cadillac F1 作為主角
2. [x] 定義目標受眾與主要使用情境
   - 讀者預設為會看 F1、但未必持續追 Cadillac 的英文讀者；核心使用情境是用單一 dashboard 快速理解 Cadillac 在 `qualifying` / `race` 距離競爭帶與積分圈還有多遠
3. [x] 收斂 MVP 範圍（先做什麼、先不做什麼）
   - MVP 先做：每站 `qualifying` / `race` / `cadillac` 狀態
   - 呈現策略：首頁作為共用 benchmark surface，可在 Qualifying / Race 內容模式間切換
4. [x] 建立資訊來源清單（官方公告、F1 新聞來源）
   - 已整理 Cadillac 官方、FIA documents、OpenF1、Jolpica 與媒體補位的 source ladder，並落地 `skills/cadillac-reporter-mode/`
5. [x] 決定內容更新節奏（daily / race-week / ad-hoc）
   - 採 race-week / ad-hoc 為主：賽事週更新結果與敘事欄位，非賽事週只做必要補完與結構優化

### Phase 1 — 基礎建置
6. [x] 建立技術棧與目錄結構
   - 採用 Next.js App Router + TypeScript + pnpm
   - 建立 `src/app`、`src/components/pages`、`src/lib/qualifying` 目錄
7. [x] 初始化首頁與共用版型
   - `src/app/page.tsx` 目前僅引入 `PageQualifyingBenchmark`
   - `PageQualifyingBenchmark` 獨立為頁面級 component，方便未來 route 搬遷
8. [x] 建立內容資料模型（文章 / 時間線 / 引用來源）
   - 已完成初版 `DATA_MODEL.md`：年度/分站 JSON 結構 + TypeScript 型別草案
   - 已補充 Cadillac qualifying benchmark：score 公式、teamAverage / driver 雙視角、方案 B 清洗規則
9. [ ] 建立基本部署流程
   - 備註：本輪依 Gore 指示先啟動前端頁面，部署與 importer 稍後銜接

### Phase 2 — 功能迭代
10. [ ] 共用 Benchmark Framework（Qualifying / Race） ← DOING
   - [x] 在 `PROJECT.md` 固化本輪 spec：shared page shell、mode switch、Race Benchmark 公式、reporter-mode 雙輸出
   - [x] 更新 `skills/cadillac-reporter-mode/`：單一 research workflow 支援 `historicalContext` + `driverNotes`
   - [x] 定義 race benchmark data shape 與計算規格（最快 Cadillac classified finisher 對 P10，分母採 P10-P15）
   - [x] 抽出 shared benchmark page model / shell / chart / round-card framework
   - [x] 讓 Qualifying 頁先搬入 shared framework，確保現有功能不退化
   - [x] 建立 Race 頁資料 loader / benchmark 計算 / 英文欄位文案
   - [x] 在共用 surface 內加入 Qualifying / Race mode switch，先完成內容切換，不先做數字翻牌動畫
   - [x] 將 race driver rows 接上 `driverNotes` 呈現
   - [x] 驗證 `pnpm build` 與必要互動流程
   - [x] 補齊 round `race.entries` 原始資料（R1-R7 已補齊）
   - [ ] 第二階段視覺增強：研究數字牌翻轉 transition（可延後到主要功能完成後）
11. [ ] 時間線視圖（Cadillac F1 發展節點）
12. [ ] 資料卡片（車隊、車手、市場傳聞）
13. [ ] 搜尋 / 篩選
14. [ ] 手機版 UX 優化

## 🧭 工作規則（協作開發模式）
- 開工前先讀 `PROJECT.md`（先看快速入口 + DOING + 當前 TODO）
- 僅從最前面的未完成項目往下做，不跳號
- 若中途切換任務，需在 TODO 註記原因與中斷點
- 網站對外內容一律使用英文（標題、說明、卡片文案、敘事欄位、driver notes）
- 每次 session 結束前至少更新：
  1) 快速入口（階段 / DOING / 最後更新）
  2) TODO 勾選狀態與新拆分項
  3) Change Log

## 📝 Change Log
### 2026-12-08
- 新增完整 2026 R23 Abu Dhabi GP round JSON：依 FIA / Formula 1 official results 補入完整 22 車 qualifying、Q1/Q2/Q3 cutoffs，以及 final race classification；Hadjar 取得生涯首座 pole，Verstappen 勝出。
- 新增 qualifying-only Cadillac Key Context：Bottas 以乾淨 Q1 lap 接近 Stroll 0.041 秒；Pérez第二套胎前輪鎖死、失去 final-run confidence，兩車最終 P21/P22。此段只處理賽前因果，不混入正賽。
- 新增 Cadillac `driverNotes`：Pérez首段地板卡入 marker board，提早進站清除後落入 blue-flag traffic、P19 完賽；Bottas前段領先隊友但因 suspected hydraulic leak 在 lap 23 退賽。
- R23 JSON integrity check 與 `pnpm build` 通過。

### 2026-12-05
- 補齊 2026 R22 Qatar GP `race.entries`：依 FIA final classification / Formula 1 official result 寫入 Antonelli 勝出、Bortoleto P10 積分線、Pérez P18 / +2 laps、Bottas P19 / +3 laps，以及 Alonso、Stroll、Lindblad 的退賽分類。
- 新增 Qatar `cadillac.driverNotes`：Pérez 聚焦從 P22 執行乾淨兩停、但仍受 Lusail 高速／高退化賽道的 pace deficit 限制；Bottas 聚焦雙車五站以來首次共同完賽、off-track mistake 與後半段 blue flags／dirty air 對節奏的限制。
- 保留既有 qualifying-only `historicalContext`，未混入 Sunday race narrative；Qatar JSON integrity check 與 `pnpm build` 通過。

### 2026-11-29
- Qualifying 與 Race page model 現在都只會將實際含有對應 session `entries` 的 round 送往 cards 和 trend chart；未開賽或尚無該 session 結果的 future round 不再顯示成空白資料區塊。
- 因此 Qatar 目前僅顯示在 Qualifying，直到正賽資料寫入前不會顯示在 Race；Abu Dhabi 則在兩個 mode 都暫時隱藏。
- `pnpm build` 通過。

### 2026-11-29
- 新增 2026 R22 Qatar GP qualifying data：依 Formula 1 official results 補入完整 22 車 Q1/Q2/Q3 分類與 cutoffs；Russell 以 1:21.695 取得 pole，Bottas／Pérez分別為 P21／P22。
- 新增 qualifying-only Cadillac Key Context：聚焦 Lusail 的高負載彎與 front-left graining 如何放大 MAC-26 的 operating-window 限制；Bottas 的 FP3 front-wing comparison 與較乾淨 Q1 提供 setup 資訊，Pérez則受週末問題和 setup compromises 所限。Las Vegas 五位罰退僅作正式起跑脈絡，不混入正賽敘事。
- R22 JSON integrity check 與 `pnpm build` 通過。

### 2026-11-25
- 補齊 2026 R20 São Paulo GP `race.entries`：依 Jolpica final classification 寫入 Norris 勝出、Pérez P18／+2 laps，以及 Bottas 因 grid 上 stuck wheel nut 未能起跑的 DNS。
- 新增 São Paulo `cadillac.driverNotes`：Pérez 聚焦 early progress、repeat slow-stop 問題與 late-rain 對 one-stop 的破壞；Bottas 聚焦 grid 上無法排除的 stuck wheel nut，並維持既有 qualifying-only `historicalContext` 不變。
- 新增完整 2026 R21 Las Vegas GP round JSON：依 Jolpica / Formula 1 official results 補入 22 車 qualifying、final classification、Q1/Q2/Q3 cutoffs，以及 Cadillac Key Context 與兩位車手 race notes。Pérez在 Turn 14 與 Câmara 碰撞後退賽，未能執行的 10-second penalty 轉為 Qatar 五位罰退；Bottas P18 完賽。
- 完成 2026 年度賽程：加入 R22 Qatar GP（11/29，Lusail）與 R23 Abu Dhabi GP（12/06，Yas Marina）的空白 session placeholders；未開賽站不預寫 result 或 narrative。
- JSON integrity check 與 `pnpm build` 通過。

### 2026-11-08
- 新增 2026 R20 São Paulo Grand Prix（Interlagos）round JSON：依 FIA final qualifying classification 與 Formula 1 official result 補入完整 22 車 Q1/Q2/Q3 成績與 cutoffs；Verstappen 在 Q1 後未繼續參加因已知 back-of-grid penalty，仍保留其 Q1 分類資料。
- 新增 qualifying-only Cadillac Key Context：聚焦 Pérez 在 Mexico issue 後換上 ICE / turbo / MGU-K 的可靠度 reset，以及雨戰 Q1 末段的輪胎溫度與執行限制；Bottas P20、Pérez P21 只作佐證，並保留空白 race placeholder，避免混入 Sunday race narrative。

### 2026-11-02
- 補齊 2026 R19 Mexico City GP `race.entries`：依 FIA final classification 寫入 Verstappen 勝出、Hirakawa P10 積分線、Pérez P16 / +30.695 秒，以及 Bottas lap-42 retirement 和其餘 4 台退賽車。
- 新增 Mexico City `cadillac.driverNotes`：Pérez 聚焦首段一度升至 P13、wheel-gun fault 造成慢停，以及 sensor-related pit-lane speeding 的五秒罰時；Bottas 聚焦從後排起跑後的 early progress、Turn 1 高速撞擊與尚在調查的 apparent front-suspension failure。排位 `historicalContext` 維持不變。

### 2026-11-02
- 新增 2026 R19 Mexico City Grand Prix round JSON：依 FIA final qualifying classification 補入完整排位資料與 Q1/Q2/Q3 cutoffs，並保留 Lawson 因 technical nonconformity 被取消排位資格的獨立 `disqualified` entry；Pérez / Bottas 依最終分類為 P20 / P21，空白 race placeholder 依規則保留。
- 新增 qualifying-only Cadillac Key Context：明確記錄 Pérez 在 FP3 的 precautionary PU replacement 令他無法驗證賽車調整；Bottas 則換上第五具 ICE／turbo、第四組 ES／PU-CE／MGU-K，帶來 50-place grid penalty。因 Bottas 必從後排起跑，他在最後兩趟 Q1 以 tow 協助 Pérez，令 Pérez 略有增益、接近前車但仍不足以晉級；Bottas 的 P21 因此不是完整的自我性能嘗試。

### 2026-10-28
- 補齊 2026 R18 United States GP `race.entries`：依 Jolpica final classification 寫入 Antonelli 勝出、Gasly P10 積分線、Pérez P19 / +1 lap，以及 Bottas lap-48 retirement 和 Colapinto、Bearman 的退賽分類
- 新增 United States GP `cadillac.driverNotes`：Pérez 聚焦 Soft–Hard one-stop 與交通損失下較預期接近中場的 race pace；Bottas 聚焦 Hard 起跑的互補策略與 Turn 1 煞車時突發、造成 engine cut-outs 的疑似 power-unit issue
- 只校正 United States `cadillac.historicalContext` 的 final-grid 事實（P18/P19）；其餘 qualifying-only Key Context 維持不變，未混入 Sunday race narrative

### 2026-10-25
- 新增 2026 R18 United States Grand Prix（COTA）round JSON：依 FIA final qualifying classification 補入完整 22 車 Q1/Q2/Q3 成績與 cutoffs；Lawson 進入 Q3 但未設有效時間，保留 `no-time` 狀態
- 新增 qualifying-only Cadillac Key Context：聚焦主場週末帶來的 floor / cooling test items、COTA 顛簸下的 setup / tyre window 限制，以及 Pérez 的 KERS / final-corner traffic 損失；P21/P22 與 Colapinto、Bortoleto power-unit 罰退後上移至 P19/P20 僅作輔助背景
- 建立空白 race placeholder，維持本輪只上線排位資料；正賽分類與 driver notes 待完賽後補入

### 2026-10-12
- 補齊 2026 R17 Singapore GP `race.entries`：依 Formula 1 official result / Jolpica final classification 寫入 Verstappen 勝出、Hadjar P10 積分線、Pérez P17 / +2 laps、Bottas P19 / +3 laps，以及 Albon、Stroll、Colapinto、Bortoleto 的退賽分類
- 新增 Singapore GP `cadillac.driverNotes`：Pérez 聚焦 Soft–Medium–Soft two-stop 的策略嘗試與 race-pace deficit；Bottas 聚焦 Medium 起跑未如預期、early stint 脫離車群、limited grip / brake stress 的完整資料收集
- 維持 Singapore `cadillac.historicalContext` 不變，遵守 post-race backfill freeze rule，避免把 Sunday race narrative 混入 qualifying-only Key Context

### 2026-10-11
- 新增 2026 R17 Singapore Grand Prix（Marina Bay）round JSON：依 Jolpica final qualifying classification 補入完整 22 車 Q1/Q2/Q3 名單與 cutoffs；Hadjar 未設有效時間，保留為 Q1 `no-time`
- 新增 qualifying-only Cadillac Key Context：把本站核心解讀放在 Cadillac 預期低速街道賽較適合 MAC-26、卻被更顛簸的 Marina Bay 放大 ride-height / mechanical-balance setup window 的問題；Sprint Qualifying 的 bottoming、traffic 與 Q1 P20/P21 僅作佐證，避免把結果名次寫成主敘事
- 建立空白 race placeholder，維持本輪只上線排位資料；正賽完成後再補 classification 與 driver notes

### 2026-10-07
- 補齊 2026 R16 Bahrain Grand Prix in Malaysia `race.entries`：依 FIA final classification 寫入 Verstappen 勝出、Lindblad P10 積分線、Pérez P19 / +29.310 秒，以及 Russell、Albon、Bottas 的退賽分類
- 新增 Bahrain `cadillac.driverNotes`：Pérez 聚焦濕地以 slick 起跑後轉 intermediate、七停與 Safety Car 中和 recovery；Bottas 聚焦濕地 soft slick 無法維持、Lap 9 Turn 13 失控進 gravel 退賽
- 維持 Bahrain `cadillac.historicalContext` 不變，遵守 post-race backfill freeze rule，避免將 Sunday race narrative 混入 qualifying-only Key Context

### 2026-10-04
- 新增 2026 R16 Bahrain Grand Prix in Malaysia（Sepang）round JSON：依 FIA final qualifying classification 補入完整 22 車 Q1/Q2/Q3 名單與 cutoffs，Bottas / Pérez分別為 Q1 P21 / P22
- 新增 qualifying-only Cadillac Key Context：保留 Baku 後較穩定的運作訊號，但以 Sepang 的高速彎、高溫與粗糙路面如何放大胎溫管理及單圈 pace 限制為主軸；同時記錄 Cadillac 選擇保留 Pérez 新引擎，以及 Colapinto / Lindblad 罰退使兩車由 P21/P22 上移至 P19/P20 起跑
- 建立空白 race placeholder，維持本輪僅上線排位資料；`pnpm build` 與 R16 JSON schema checks 通過

### 2026-09-27
- 補齊 2026 R15 Azerbaijan GP `race.entries`：依官方最終分類寫入 Russell 勝出、Sainz P10 積分線、Pérez P14 / +41.400 秒，以及 Bottas P16 / lap-49 retirement 和其餘 6 台退賽車
- 新增 Azerbaijan GP `cadillac.driverNotes`：Pérez 聚焦從 P20 到 P14、首段能與更快車群抗衡但受限於直線速度；Bottas 聚焦 Turn 1 lock-up / run-wide 後的 harvesting 與後煞車感異常，最終 Turn 15 撞牆、車隊展開技術調查
- 維持 Azerbaijan GP `cadillac.historicalContext` 不變，遵守 post-race backfill freeze rule，避免把 Saturday race outcome 混入 qualifying-only Key Context

- 新增 2026 R15 Azerbaijan GP（Baku）round JSON：依 FIA / Formula 1 final qualifying classification 補入完整排位名單與 Q1/Q2/Q3 cutoffs；Antonelli 雖從 Q1 晉級，但因撞牆無法跑 Q2，保留為 Q2 `no-time` 狀態
- 新增 Cadillac qualifying-only Key Context：聚焦 Baku upgrade 與 Bottas 的 floor / suspension changes 已改善操作窗口，但雙黃旗刪除 Bottas 最快圈、失去 tow 計畫、Pérez 最後一圈中止，導致沒能把週末較佳訊號轉換為 Q2 成績；同步記錄 Pérez 妨礙 Piastri 的三位罰退及 Aston Martin power-unit penalties 對最終 P20 起跑位置的影響
- 先建立 Azerbaijan GP `race.entries` placeholder，維持本輪只上線排位資料、不混入 Saturday race outcome

### 2026-09-14
- 補齊 2026 R14 Spanish GP `race.entries`：依 Jolpica final classification 寫入 Antonelli 勝出、Hülkenberg P10 積分線、Bottas P18 / +3 laps，以及 Pérez lap-31 retirement；同時保留 Sainz、Stroll、Hamilton 的退賽分類
- 新增 Spanish GP `cadillac.driverNotes`：Pérez 聚焦從 P18 推進至 P15、與 Williams / Racing Bulls 交戰後的 water-system / Power Unit issue；Bottas 聚焦 Lap-1 Turn-1 damage、brake-temperature management 與 blue-flag traffic
- 維持 Spanish GP `cadillac.historicalContext` 不變，遵守 post-race backfill freeze rule，避免把 Sunday race outcome 混入 qualifying-only Key Context

### 2026-09-13
- 新增 2026 R14 Spanish GP（Madring）round JSON：依 FIA final qualifying classification 補入完整排位名單與 Q1/Q2/Q3 cutoffs；Bearman / Stroll 未錄得有效時間，依 FIA permission-to-start 狀態仍列入 provisional grid
- 在 Cadillac qualifying-only Key Context 註記 Bottas 的 Q1 嘗試遭 Carlos Sainz 阻擋；FIA 對 Sainz（Car 55）作出三位罰退，因此 Pérez / Bottas 分別從排位 P19 / P20 上移至 P18 / P19 發車。此處特別校正，違規者並非 Pérez
- 先建立 Spanish GP `race.entries` placeholder，維持本輪只上線排位資料、不混入 Sunday race outcome

### 2026-09-07
- 補齊 2026 R13 Italian GP `race.entries`：依 Jolpica final race results 寫入 Antonelli 勝出、Tsunoda P10 積分線、Pérez P18 / +1 lap、Bottas P19 / +2 laps，以及 Stroll / Alonso / Leclerc 退賽
- 新增 Italian GP `cadillac.driverNotes`：Pérez 聚焦 Monza 直線速度弱點限制 Fernando Alonso 戰鬥後續；Bottas 聚焦正面的 first stint、slow pit stop 與 blue-flag traffic 對第二段的破壞
- 維持 Italian GP `cadillac.historicalContext` 不變，遵守 post-race backfill freeze rule，避免把 Sunday race outcome 混入 qualifying-only Key Context
- 驗證 `pnpm build` 通過（R13 Italian GP final race classification update 後）

### 2026-09-06
- 依 Gore 指示將 benchmark trend chart 的 history controls 移到圖表下方、移除 Showing Rxx–Rxx summary、取消灰色控制列容器，改成 pill buttons 貼近圖表互動語感
- 驗證 `pnpm build` 通過（chart history controls below plot 後）
- 依 Gore 指示替 shared benchmark trend chart 加入 mobile-first 歷史區間控制：手機預設顯示最近 10 站；超過 10 站時提供 Add previous 10、Latest 10、Full history 按鈕；可見站數超過 10 時隱藏 X 軸 round / retirement labels，保留既有滑動/點擊 tooltip 細節互動
- 驗證 `pnpm build` 通過（mobile chart history window controls 後）
- 依 Gore 回饋強化 Key Context 研究指令：`historicalContext` 需優先追「相較前一站的車隊狀態異動」、官方新聞 / quote、以及正式排位賽背景；練習狀況只能作為狀態變化或排位限制的 supporting evidence，不可寫成 FP recap
- 同步更新 `ROUND_UPDATE_RULES.md` 與 `skills/cadillac-reporter-mode/SKILL.md`，新增 practice-compression quality gate
- 重寫 Italian GP `cadillac.historicalContext`：拿掉 FP1/FP2 recap 篇幅，改聚焦 Zandvoort 後 hydraulic-hit baseline、Monza 賽前狀態更乾淨、Bottas setup-detail quote、清掉 Aston Martin，以及外部罰退使 P19/P20 轉成 P16/P17 的背景解釋
- 新增 2026 R13 Italian GP round JSON：依 Jolpica qualifying endpoint 補入 Monza 完整排位名單、Q1/Q2/Q3 cutoffs，以及 qualifying-only Cadillac Key Context
- 更新 `src/data/seasons/2026/season.json`，把 Italian Grand Prix 納入 2026 賽季 round 清單
- 先建立 Italian GP `race.entries` placeholder，維持本輪只上線排位資料、不混入正賽敘事
- 驗證 `pnpm build` 通過（R13 Italian GP qualifying update 後）

### 2026-08-24
- 補齊 2026 R12 Dutch GP `race.entries`：依 Jolpica / FIA final classification 寫入 Norris 勝出、Gasly P10 積分線、Pérez P15 / +2 laps，以及 Bottas lap-61 hydraulic retirement
- 新增 Dutch GP `cadillac.driverNotes`：Pérez 聚焦 pit-lane start、overcut clear Bottas、Hard-Hard-Soft race 與 lap-56 VSC 破壞 late-window opportunity；Bottas 聚焦 first stint 仍貼近 Williams、second stint learning 與 rear-wing hydraulic issue forced retirement
- 修正 Dutch GP `cadillac.driverNotes` schema：由 plain string 改為 `{ headline, tag }`，讓 Race mode 車手敘述能正確渲染
- 維持 Dutch GP `cadillac.historicalContext` 不變，保留 Lowdon → Budkowski team-principal transition 的 qualifying-only Key Context，避免把 Sunday race outcome 混入排位解讀
- 驗證 `pnpm build` 通過（R12 Dutch GP final race classification update 後）

### 2026-08-23
- 新增 2026 R12 Dutch GP round JSON：依 Jolpica qualifying endpoint 補入 Zandvoort 完整排位名單、Q1/Q2/Q3 cutoffs，以及 qualifying-only Cadillac Key Context
- 在 Dutch GP `cadillac.historicalContext` 明確記錄 Graeme Lowdon → Marcin Budkowski 的 team-principal transition，並把本站解讀定位為 Budkowski 首個 trackside weekend 的 baseline audit
- 更新 `src/data/seasons/2026/season.json`，把 Dutch Grand Prix 納入 2026 賽季 round 清單；先保留 Dutch GP `race.entries` placeholder，避免把 Sunday race outcome 混入排位更新
- 驗證 `pnpm build` 通過（R12 Dutch GP qualifying update 後）

### 2026-07-28
- 依 Gore 回饋重寫最近兩站排位 `cadillac.historicalContext`：Belgian GP 改聚焦 Austria-era package 的完整週末 baseline + Pérez FP1 起的 deployment fault；Hungarian GP 改聚焦 Bottas setup window、Pérez FP3 disruption 與 Aston Martin upgrade 改變 Q2 target，避免只重述排位名次 / gap
- 強化 `ROUND_UPDATE_RULES.md` 與 `skills/cadillac-reporter-mode/SKILL.md`：新增 Key Context quality gate 與 report-back audit，要求每次 qualifying update 明確回報 causal angle、被降級的 raw recap、以及 evidence class，防止 Key Context 再退化成 timing-screen recap
- 補齊 2026 R11 Hungarian GP `race.entries`：依 Jolpica / final classification 寫入 Norris 勝出、Lindblad P10 積分線、Pérez lap-48 DNF 與 Bottas lap-13 DNF
- 新增 Hungarian GP `cadillac.driverNotes`：Bottas 聚焦 brake overheating / cooling upgrades still insufficient；Pérez 聚焦 pit-lane start、first-stint balance struggle 與 unresolved internal/front-end failure
- 維持 Hungarian GP `cadillac.historicalContext` 不變，避免把 Sunday race outcome 混入 qualifying-only Key Context
- 驗證 `pnpm build` 通過（R11 Hungarian GP final race classification update 後）

### 2026-07-26
- 新增 2026 R11 Hungarian GP round JSON：依 Jolpica qualifying endpoint 補入 Hungaroring 完整排位名單、Q1/Q2/Q3 cutoffs，以及 qualifying-only Cadillac context
- 更新 `src/data/seasons/2026/season.json`，把 Hungarian Grand Prix 納入 2026 賽季 round 清單
- 先建立 Hungarian GP `race` placeholder（empty `entries`），維持本輪只上線排位資料、不混入 Sunday race outcome
- 驗證 `pnpm build` 通過（R11 Hungarian GP qualifying update 後）

### 2026-07-21
- 依 Gore 回饋重做 Belgian GP `cadillac.driverNotes`：不再停在表層事故描述，改納入 Cadillac 官方 race report、F1i team quotes、Jolpica lap / pit data 與 Pirelli / Spa tire context
- Bottas note 改為 damage-limitation / lap-1 slow stop / data-gathering / tire degradation 與 reliability 的脈絡，而不是只寫 P18 完賽
- Pérez note 改為 rear inboard suspension failure + lap-12 stop / lap-13 2:40.889 failure trace / root-cause still under investigation，避免把未確認原因寫死
- 驗證 `pnpm build` 通過（R10 Belgian GP deeper race-notes research 後）

### 2026-07-20
- 補齊 2026 R10 Belgian GP `race.entries`：依 Jolpica / final classification 寫入 Antonelli 勝出、Colapinto P10 積分線、Bottas P18 / +1 lap，以及 Pérez lap-13 rear inboard suspension failure 退賽
- 新增 Belgian GP `cadillac.driverNotes`：Bottas 聚焦 Cadillac 唯一完賽與 Spa race data；Pérez 聚焦追近 Ocon 後因 rear inboard suspension failure 退賽
- 維持 Belgian GP `cadillac.historicalContext` 不變，避免把 Sunday race outcome 混入 qualifying-only Key Context
- 驗證 `pnpm build` 通過（R10 Belgian GP final race classification update 後）

### 2026-07-19
- 新增 2026 R10 Belgian GP round JSON：依 Jolpica qualifying endpoint 補入 Spa-Francorchamps 完整排位名單、Q1/Q2/Q3 cutoffs，以及 qualifying-only Cadillac context
- 更新 `src/data/seasons/2026/season.json`，把 Belgian Grand Prix 納入 2026 賽季 round 清單
- 依 Gore 指示暫時不更新 Belgian GP 正賽相關資料；本輪只處理排位賽資料與 qualifying context
- 驗證 `pnpm build` 通過（R10 Belgian GP qualifying-only update 後）

### 2026-07-06
- 調整 Race Score Trend 的雙 DNF 視覺語義：red team line 進入 / 離開 no classified finisher floor marker 的前後段改用 dashed stroke，讓 DNF 狀態轉折與正常連續 race score 區段區分更清楚
- 驗證 `pnpm build` 通過（double-DNF team-line dashed transition segments 後）
- 修正 Race Score Trend 在 Cadillac 雙 DNF / 無 classified finisher 站的 team red line：不再略過該站，而是把 red line 拉到底部 DNF X marker 的 floor 位置；同時避免在無 team score 的 floor 位置額外畫一般紅點
- 驗證 `pnpm build` 通過（double-DNF race trend team-line floor rendering 後）
- 補齊 2026 R9 British GP `race.entries`：依 Jolpica / final classification 寫入 Leclerc 勝出、Gasly P10 積分線、Perez P14 / Bottas P16，以及 Sainz 因 Safety Car infringement 被加罰一圈後的 P17 位置
- 新增 British GP `cadillac.driverNotes`：Perez 聚焦 P20 起跑、Lap 22 VSC pit window 與最終 P14；Bottas 聚焦 Cadillac Austria upgrade 首次完整 race distance 與賽後判罰後 P16
- 驗證 `pnpm build` 通過（R9 British GP final race classification update 後）

### 2026-07-05
- 新增 2026 R9 British GP round JSON：依 Jolpica qualifying endpoint 補入 Silverstone 完整排位名單、Q1/Q2/Q3 cutoffs，以及 qualifying-only Cadillac context
- 更新 `src/data/seasons/2026/season.json`，把 British Grand Prix 納入 2026 賽季 round 清單
- 先建立 British GP `race` placeholder（empty `entries`），維持本輪只上線排位資料、不混入 Sunday race outcome
- 驗證 `pnpm build` 通過（R9 British GP qualifying update 後）

### 2026-06-30
- 調整 Race Score Trend non-classified marker：當同一站 BOT / PER 雙退賽叉記號完全重疊時，底層 marker 放大 1.3 倍，讓底層顏色能從前景 marker 外緣露出、視覺上能辨識雙 DNF
- 驗證 `pnpm build` 通過（overlapping double-DNF marker scale adjustment 後）

### 2026-06-29
- 修正 Race Benchmark 首次遇到 Cadillac 雙 DNF 時的資料語義：`cadillacRaceBenchmark` 現在保留 `no-cadillac-classified` outcome，不再把雙退賽等同於缺資料
- 修正 Race Score Trend：無 classified Cadillac 但有 DNF/DNS/DSQ 事件的 round 仍會進入圖表，Austrian GP 可顯示 BOT / PER 雙叉記號與 tooltip 狀態
- 修正 Race card / chart meta 顯示：`Race Score`、`Best Cadillac Finish`、Latest 與 tooltip 在雙 DNF 時顯示 `Double DNF`，與真正 `No race data` / `N/A` 區分
- 驗證 `pnpm build` 通過（Race Benchmark double-DNF display fix 後）
- 補齊 2026 R8 Austrian GP `race.entries`：依 Jolpica race results 寫入 Russell 勝出、P10 積分線、lapped finishers，以及 Cadillac 雙退賽（Perez lap 4 / Bottas lap 2）
- 新增 Austrian GP `cadillac.driverNotes`：依 Cadillac race report 補入雙車煞車過熱退賽、Bottas 早期 brake-fire / Perez cockpit-smoke race narrative
- 維持 Austrian GP `cadillac.historicalContext` 不變，避免把 Sunday race outcome 混入 qualifying-only Key Context
- 驗證 `pnpm build` 通過（R8 Austrian GP race backfill 後）

### 2026-06-28
- 重寫 2026 R8 Austrian GP `cadillac.historicalContext`：減少單純狀態敘述，改聚焦 Cadillac major upgrade、FP1/FP2 顯現的正負訊號，並串回 P19/P20 與 Q2 差距的排位解讀
- 新增 2026 R8 Austrian GP round JSON：依 Jolpica qualifying endpoint 補入完整排位名單、Q1/Q2/Q3 cutoffs，以及 Red Bull Ring qualifying-only Cadillac context
- 更新 `src/data/seasons/2026/season.json`，把 Austrian Grand Prix 納入 2026 賽季 round 清單
- 先建立 Austrian GP `race` placeholder（empty `entries`），依 Gore 指示暫不混入正賽資料與 race narrative
- 驗證 `pnpm build` 通過（R8 Austrian GP qualifying update 後）

### 2026-06-15
- 補齊 2026 R7 Barcelona-Catalunya GP `race.entries`：依正式 race result 寫入 Hamilton 勝出、Perez P14 / +3 laps、Bottas lap 15 retired，以及 Albon NC / +11 laps
- 更新 Barcelona-Catalunya `cadillac.driverNotes`：Perez 聚焦 soft-start degradation management 與 Cadillac best official finish；Bottas 聚焦 precautionary lap-15 retirement
- 修正 `cadillacRaceBenchmark` 的 `toNumber` null / empty-string handling，避免 lapped / missing gaps 被誤轉成 `0` 秒
- 驗證 `pnpm build` 通過（R7 Barcelona-Catalunya GP race backfill 後）

### 2026-06-14
- Race Score Trend X-axis retirement count now uses a prefixed purple `-` marker on the second line
- Shortened the retirement-count legend copy to `Number cars retired & DNF` and removed the `Purple axis number` wording
- 驗證 `pnpm build` 通過（race trend retirement-count label copy refinement 後）
- Race Score Trend X-axis labels now add a muted purple second-line number showing each race’s retired / DNF car count
- Added matching legend explanation for the purple axis number in the chart color guide, tuned for the dark Cadillac theme
- 驗證 `pnpm build` 通過（race trend retirement-count axis labels 後）
- 新增 2026 R7 Barcelona-Catalunya GP round JSON：補入完整 qualifying order、Q1/Q2/Q3 cutoffs，以及 Catalunya qualifying-only Cadillac context
- 更新 `src/data/seasons/2026/season.json`，把 Barcelona Grand Prix 納入 2026 賽季 round 清單
- 先建立 Barcelona-Catalunya `race` placeholder（empty `entries`），讓本輪只上線排位資料、不混入未完賽內容
- 驗證 `pnpm build` 通過（R7 Barcelona-Catalunya GP qualifying update 後）

### 2026-06-08
- 補齊 2026 R6 Monaco GP `race.entries`：依正式 classification 寫入 78-lap finishers、Perez 因賽後 10 秒罰時掉回 P15，以及 Bottas / Verstappen 等退賽順序
- 新增 Monaco GP `cadillac.driverNotes`：Perez 的 on-road P10 因起跑 / restart grid penalties 失去首分，Bottas 則在 lap 15 因煞車溫度問題退賽
- 驗證 `pnpm build` 通過（R6 Monaco GP race backfill 後）

### 2026-06-07
- 補完 2026 R6 Monaco GP `cadillac.historicalContext`：聚焦 Canada momentum、Monaco-specific upgrades、Perez 幾乎闖進 Q2 但仍受 ride / curbing 限制的 qualifying-only 脈絡
- 維持 Monaco 站只更新排位資料與 Key Context，不混入 Sunday race 敘事，遵守 `ROUND_UPDATE_RULES.md`
- 驗證 `pnpm build` 通過（R6 Monaco GP Key Context backfill 後）

### 2026-06-06
- 修正 mobile trend stat cards 仍顯示的真正原因：`PageQualifyingBenchmark.module.scss` 的 `.chartMeta { display: grid; }` 蓋過了 JSX 的 `hidden md:grid`
- 改為由 SCSS 直接控制 `.chartMeta`：手機版預設 `display: none`，`min-width: 768px` 才切回 `display: grid`，確保 Qualifying / Race 都一致隱藏
- 驗證 `pnpm build` 通過（mobile chartMeta CSS override fix 後）
- 將 trend / season view 的 `Latest / Season High / Season Avg` 三張統計卡在手機版統一隱藏，桌機版維持顯示
- 補齊舊版 `CadillacQualifyingTrendChart` 的同樣 mobile hidden 規則，避免未來回用時出現不一致
- 驗證 `pnpm build` 通過（mobile trend stat cards hidden 後）

### 2026-06-06
- 新增 2026 R6 Monaco GP round JSON：補入完整 qualifying order、Q1/Q2/Q3 cutoffs，先將 Cadillac `historicalContext` 留空，依 Gore 指示暫不更新 Key Context / report
- 更新 `src/data/seasons/2026/season.json`，把 Monaco GP 納入 2026 賽季 round 清單
- 先建立 Monaco GP `race` placeholder（empty `entries`），讓本輪只上線排位資料
- 驗證 `pnpm build` 通過（R6 Monaco GP qualifying backfill 後）

### 2026-05-27
- 補齊 2026 R5 Canadian GP `race.entries`：依正式完賽結果寫入 68-lap classification、Perez 退賽與 Lindblad DNS
- 新增 Canadian GP `cadillac.driverNotes`：Perez 的 intermediate 起跑誤判 + lap 39 suspension failure，以及 Bottas 的 race-long oversteer / sole-finisher 敘事
- 驗證 `pnpm build` 通過（R5 Canadian GP race backfill 後）
- 修正 Race mode 對 non-classified Cadillac drivers 的顯示：Perez 在 Canadian GP 不再因為 classification position 被誤顯示成 `P17`，改依 race status 顯示 `DNF`
- 調整 `cadillacRaceBenchmark`：非 `classified` 車手不再計算 driver race score，避免 retired / DNS 被畫進 trend line 造成語義誤導
- 更新 Race trend tooltip：同時顯示 driver result label（如 `P16` / `DNF` / `DNS`），讓圖表與卡片的完賽狀態語義一致
- 驗證 `pnpm build` 通過（race DNF display + chart status fix 後）
- 調整 Race trend driver line：當 Cadillac 車手是 `DNF` / `DNS` / `DSQ` 時，不再讓視覺上看似貼著 team line，而是將該 round 的 driver trace 直接拉到圖表底部，明確表現 non-classified 結果
- 保留 race tooltip 的 result label，讓圖表底部落點仍可被解讀為 `DNF` / `DNS` / `DSQ`，而不是低 score
- 驗證 `pnpm build` 通過（race chart status-drop floor 規則後）
- 進一步強化 Race trend non-classified marker：`DNF` 改用叉記號、`DNS/DSQ` 改用空心圈，讓底部落點更像狀態事件而不是一般 score 點
- 驗證 `pnpm build` 通過（race chart status marker refinement 後）

### 2026-05-24
- 新增 2026 R5 Canadian GP round JSON：補入完整 qualifying order、Q1/Q2/Q3 cutoffs，以及 Montreal qualifying-only `cadillac.historicalContext`
- 更新 `src/data/seasons/2026/season.json`，把 Canadian GP 納入 2026 賽季 round 清單
- 先建立 Canadian GP `race` placeholder（empty `entries`），讓本輪只上線排位資料、不混入未完賽內容
- 驗證 `pnpm build` 通過（R5 Canadian GP qualifying backfill 後）

### 2026-05-04
- 補齊 2026 R4 Miami GP `race.entries`：依正式完賽結果寫入 57-lap classified order 與 4 台退賽車（Hadjar / Gasly / Lawson / Hülkenberg）
- 回退 Miami 站 `cadillac.historicalContext` 到上一版 qualifying-surface 文案，移除誤混入的主場週末正賽敘事污染
- 保留 Miami 站 `cadillac.driverNotes`：Bottas 的 drive-through 代價，以及 Perez 在 qualifying / race 都沒有把 deployment 與執行轉成 recovery 的敘事
- 新增 `ROUND_UPDATE_RULES.md`，把 `historicalContext` = qualifying-only、`driverNotes` = race-only 的更新邊界寫成專案級防呆規則
- 強化 `skills/cadillac-reporter-mode/SKILL.md`：加入 post-race backfill 的 freeze rule，預設只更新 `race.entries` / `driverNotes`，除非要修正 pre-race factual error
- 重新查外部來源後，重寫 Miami 正賽 `driverNotes`：拿掉過度延伸的 `damage limitation` / `penalty ruined better result` 說法，改為只保留 Bottas 的 degradation + drive-through 與 Perez 的 back-of-grid recovery + Alonso battle

### 2026-03-29
- 收斂 `cadillac-reporter-mode` 的搜尋與寫作邊界：Qualifying 的 `historicalContext` 明確只允許使用賽前 / 排位相關脈絡，禁止混入正賽事故、Safety Car、策略結果與完賽敘事
- 依新邊界重寫 2026 R1-R3 的 `cadillac.historicalContext`，將 Australia / China / Japan 的 Key Context 改回 qualifying-surface 視角
- 驗證 `pnpm build` 通過（qualifying Key Context boundary fix 後）
- 補齊全站品牌字樣中的 `F1`：修正 layout metadata title、page metadata title、JSON-LD `name`、social share image alt，以及首頁頂部品牌簽名 `STEPS OF CADILLAC F1`
- 驗證 `pnpm build` 通過（F1 branding backfill 後）
- 將全站 `head title` / Open Graph / Twitter / JSON-LD 名稱統一收斂為 `STEPS OF CADILLAC`，並同步調整 description / keyword 語義
- 首頁頂部新增獨立品牌簽名標籤 `STEPS OF CADILLAC`，與 Qualifying / Race mode 的內容切換層級分離，強化頁首優雅度與品牌辨識
- 補修 `layout.jsx` metadata title template / `html lang` / `body` 呈現細節，讓全站 SEO 與語意設定一致
- 驗證 `pnpm build` 通過（site title + top branding tag + SEO metadata polish）
- Race card 調整：`Best Cadillac Finish` supporting stat 改為第一張，將核心完賽名次資訊前置
- Race drivers row 調整：移除 `Pxx · +/-gap to P10` 複合顯示，改為僅顯示 finish position（`Pxx`）
- Drivers 區塊視覺調整：driver code 顏色改為與 trend chart 一致（BOT 藍 / PER 綠）
- 驗證 `pnpm build` 通過（race card order + driver row simplification + driver color alignment）
- 修正 Race Trend team line 在 `position-gap-fallback` 模式下的 best Cadillac 選取邏輯：不再沿用失真的 `gapToP10Seconds` 排序，改依 `gapToP10Positions` / finish position 決定，避免 R3 Japanese GP 錯誤跟到 Bottas
- 驗證 `pnpm build` 通過（race trend best-car fallback 修正後）
- 重構 `skills/cadillac-reporter-mode/SKILL.md`：明確要求 driverNotes 以「當次遭遇 / 策略 / neutralisation timing」為主，將積分距離與泛用 pace 描述降級為 fallback
- 依新準則重寫 2026 R1-R3 的 `cadillac.historicalContext` 與 `driverNotes`，補入 China 首圈隊友碰撞 / deployment loss、Japan hard-tyre offset 與 lap-22 Safety Car timing 等敘事
- 補齊 2026 R3 日本站 round JSON 的 `race.entries`（來源：Jolpica Ergast-compatible results），並新增 Cadillac `driverNotes`
- 驗證 `pnpm build` 通過（R3 Japanese GP race data 補齊後）
- 補齊 2026 R1-R2 round JSON 的 `race.entries`（來源：Jolpica Ergast-compatible results），R3 暫不寫入以避免賽後早期資料波動
- `race.entries` 新增欄位規格：`status`（normalized）、`officialStatus`、`finishTime`、`gapToLeaderSeconds`，供 Race Benchmark 計算與 UI 呈現
- 補上 R1-R2 `cadillac.driverNotes`（BOT / PER 英文短註），Race mode 車手列可直接顯示 driver-level narrative
- 修正 Race Benchmark 計算邏輯：當 `gapToLeaderSeconds` 在分類成績中不具單調性（典型於 lapped 顯示）時，自動改用 `position-gap-fallback`，避免出現 P10 之外卻 >1 的錯誤分數
- Race card 會依 `scaleMode` 切換顯示秒差或 position gap，確保指標語意一致
- 驗證 `pnpm build` 通過（race score fallback 修正後）
- 驗證 `pnpm build` 通過（R1-R2 driver notes 補齊後）
- 驗證 `pnpm build` 通過（R1-R2 race data 補齊後）
- 首頁升級為單一 benchmark surface：新增 `BenchmarkModeSurface`，可在 Qualifying / Race 模式間切換內容
- 完成 `src/app/page.jsx` 文案更新與 JSON-LD `inLanguage: en`，首頁 metadata 由 qualifying-only 改為 dual-mode benchmark 描述
- 驗證 `pnpm build` 通過（mode switch + dual model 串接後）
- 與 Gore 敲定 Race Benchmark 第一版產品 spec：主體改為 `Cadillac 最快的 classified finisher` 相對 `P10` 的接近程度，正規化分母採 `P10-P15`
- 敲定內容架構方向：不新增獨立 driver reporter skill，改為升級既有 `cadillac-reporter-mode`，以單一 research workflow 同時支援 team-level `historicalContext` 與 race driver-level `driverNotes`
- 敲定頁面架構方向：Qualifying / Race 不走兩張完全獨立頁，而是收斂為 shared benchmark framework + mode switch，先完成內容切換，再於後續研究數字牌翻轉 transition
- 將網站內容規則寫入專案協作規範：所有對外網站內容一律使用英文
- 新增 `src/lib/cadillacRaceBenchmark.js`，正式落地 Race Benchmark 第一版公式與 data shape（best Cadillac classified finisher vs P10，denominator = P15-P10）
- 新增 `src/lib/benchmark/` page-model 層：抽出 season round loader、qualifying page model、race page model，開始把 domain logic 與 UI shell 分離
- 新增共用 `BenchmarkDashboard` 與 `CadillacBenchmarkTrendChart`，讓 Qualifying 頁面先搬入 shared framework，保留既有卡片/趨勢圖表現
- 驗證 `pnpm build` 通過（shared framework + race benchmark module 後）
- 修正手機版 Team Score Trend 圖表互動：點擊節點後會鎖定並顯示資料卡，再次點擊同節點可關閉，桌機 hover 行為維持不變
- 驗證 `pnpm build` 通過（mobile tap tooltip fix 後）
- 依 Gore 指示將網站標題統一改為 `STEPS OF CADILLAC F1`（layout metadata + page metadata + JSON-LD）
- 新增社群分享圖：匯入 `public/social-share.jpg`，並接上 Open Graph / Twitter images metadata
- 驗證 `pnpm build` 通過（title + social share image 更新後）

### 2026-03-28
- 初始化 GitHub repo：`AuraStarry/Steps-of-Cadillac-F1`
- 建立 `PROJECT.md` 協作開發模式
- 根據 Gore 定義專案主軸：以 Cadillac F1 為主角，長期記錄其向上挑戰歷程
- 建立 `DATA_MODEL.md`，定義 year-aware 的 Next.js 用 JSON 資料結構
- 研究資料來源：初步比較 Jolpica/Ergast、OpenF1、官方/商業 API，結論先以 Jolpica/Ergast 作為主資料來源
- 驗證 Jolpica 即時性：2026-03-28 日本站（Round 3）排位賽已可於當日取得結果
- 建立 `DATA_FETCH_SKILL.md`，整理資料抓取端點、即時性判斷與 mapping 規則
- 定義 Cadillac qualifying benchmark：採 score normalization、teamAverage / driver 可切換、方案 B 清洗樣本
- 補完 2026 賽季至今（R1~R3）排位賽資料：新增 `src/data/seasons/2026/season.json` 與 `rounds/01~03` JSON
- 新增 `src/lib/cadillacQualifyingBenchmark.js`：抽離 benchmark 計算邏輯（含 `compute...` 與 `attach...`）
- 補強 `src/lib/cadillacQualifyingBenchmark.js` 註解與規格說明，降低後續維護誤改風險
- 新增 `AGENT.md`：明確規範 AI 不得任意刪除註解，除非對應程式邏輯已移除
- 初始化 Next.js + TypeScript + App Router 專案骨架（含 `package.json`、`tsconfig.json`、`next.config.ts`）
- 建立首頁架構：`src/app/page.tsx` 只做 `PageQualifyingBenchmark` 引入，便於後續改 route
- 新增 `src/components/pages/PageQualifyingBenchmark.tsx`，將排位 Benchmark 首頁內容獨立成可搬遷頁面組件
- 新增 `src/lib/qualifying/loadQualifyingBenchmarks.ts`，統一讀取 round JSON 並掛載 benchmark 計算
- 完成 `pnpm lint`、`pnpm build` 驗證（皆通過）
- 與 Gore 確認前端策略：App Router 保持、首頁 route 先不規劃搬遷、資料層先維持本地 JSON
- 導入 Tailwind CSS（主樣式）並新增 PostCSS 設定：`postcss.config.mjs`
- 精簡 `globals.css` 為全域樣式用途（含 tailwind import + reset）
- 安裝 `sass` 並新增 `PageQualifyingBenchmark.module.scss`，保留 SCSS Module 客製化能力
- 依 Gore 決策將前端程式碼改為純 JavaScript：`layout/page/component/lib` 全部從 TS/TSX 轉為 JS/JSX
- 移除 TypeScript 設定檔與相依（`tsconfig.json`、`next-env.d.ts`、`typescript` 與 `@types/*`）
- `next.config.ts` 改為 `next.config.mjs`，維持同等設定與行為
- 參照 https://www.cadillacf1team.com/ 萃取視覺邏輯並落地：
  - Typography：Heading 改為 condensed uppercase 系（`Barlow Condensed`），Body 為 `Montserrat`
  - Color System：建立黑/灰層次 + Cadillac 紅（`--cad-accent: #e61c1f`）
  - UI Grammar：卡片改為硬邊框 + 幾何斜角切邊（clip-path）+ 小方塊 section tag 語彙
  - 保留 Tailwind 為主，SCSS Module 用於品牌細節效果（accent panel / frame）
- 依 Gore 指示進一步改為 Dark-first 數據導向：
  - 背景改為更深黑階（`--cad-bg: #030303`）與 3 層面板對比（bg / panel / panel-2）
  - 文字層級分離（`text / text-strong / text-dim`）提升表格型資訊可讀性
  - accent 紅改為更克制，只保留在 score 焦點與 section marker
- 因 Vercel 阻擋「Vulnerable version of Next.js」：升級 `next` 到 `16.2.1`、`eslint-config-next` 到 `16.2.1`
- 驗證 `pnpm build` 通過（Next.js 16.2.1）
- 首頁在 round 列表上方導入 visx 折線圖：新增 team score season trend，latest round 以 Cadillac red 強調
- round 卡片列表改為最新在上，保留圖表使用時間正序呈現趨勢
- 新增首頁 chart shell / tooltip / meta cards 的品牌化 dark theme 樣式
- 安裝 `@visx/axis`、`@visx/event`、`@visx/group`、`@visx/responsive`、`@visx/scale`、`@visx/shape`、`@visx/tooltip`
- 再次驗證 `pnpm build` 通過（含 visx 導入後）
- 進一步降低 chart 背景紅色 overlay 透明度，減少對閱讀的干擾
- 將首頁 team trend 主線收細，降低圖表重量感
- 以低對比、虛線的方式加入兩位 Cadillac 車手 score traces，保留 team line 作為主視覺焦點
- tooltip 補充每站兩位車手 score，讓細節進入 hover 層而不是常駐搶畫面
- 再次驗證 `pnpm build` 通過（細化 chart 視覺後）
- 依 Gore 決策改採 helmet-inspired driver identity：BOT / PER 不直接使用原始安全帽色，而是轉為適配 Cadillac dark theme 的 muted blue / muted chartreuse
- 圖表新增簡潔 legend，讓閱讀者一眼辨識 Team / BOT / PER 三條線段的所屬與意義
- 完全移除 chart 背景的紅色漸層干擾，保留更純淨的 dark panel 閱讀體驗
- tooltip 內的 driver code 也與圖表 driver line 保持同色系映射，提升一致性
- 再次驗證 `pnpm build` 通過（legend + driver color system 調整後）
- 研究 Cadillac race-card 敘事資料來源，確認可分成 5 層 source ladder：Cadillac 官方、FIA documents、OpenF1、Jolpica、媒體補位
- 新增 `skills/cadillac-reporter-mode/SKILL.md`，定義記者模式的研究流程、證據優先級、輸出 schema 與 confidence 規則
- 新增 `skills/cadillac-reporter-mode/references/source-map.md`，整理實際可用網址、端點、用途與 sanity rules
- 使用 `quick_validate.py` 驗證新 skill 結構通過
- 依 Gore 的需求微調記者模式：從較完整事件筆記收斂為「關鍵轉折層」，預設只保留最重要的 progress / disruption，避免膨脹成大報告
- 為 skill 補上 compact output 建議格式（headline + keyTurns），方便直接嵌入 race card
- 再次收斂記者模式：每站只保留唯一一個 `keyNarrative`，不再並列 progress / disruption，避免內容發水
- 依 Gore 最新需求再縮成最小落地格式：直接寫入 round data，並接到首頁卡片顯示
- 進一步修正文案語義：將欄位改名為 `cadillac.historicalContext`，卡片標題使用 `Key Context`，並將區塊移到 Drivers 下方、標題置於灰色內容區塊外
- 再次驗證 `pnpm build` 通過（historicalContext + card layout 調整後）
- 補完 R1 澳洲與 R2 中國的 `cadillac.historicalContext`，讓首頁前 3 站卡片都已有 Key Context 文案
- 再次驗證 `pnpm build` 通過（R1-R3 historicalContext 全覆蓋後）
- 依 Gore 指示調整 research weighting：改以外部新聞 / paddock 視角作為 Key Context 主敘事，官方文案降為補充來源
- 重寫 R1-R3 的 `historicalContext`，讓卡片更接近當時外界真正關注的事情，而不是 Cadillac 自我描述
- 小幅優化 `cadillac-reporter-mode`：將 Key Context 預設字數進一步壓短，要求首稿後再壓縮一次，刪去 setup / hedging / 無效子句，讓卡片更俐落
- 依新版 skill 規則重寫 R1-R3 的 `historicalContext`，拿掉機械式的固定句首（如 `From the outside`），並統一成更短、更像專欄摘要的卡片文案
- 再次驗證 `pnpm build` 通過（R1-R3 Key Context tighten rewrite 後）
- UI 微調：`Key Context` 內容框左右 padding 改為與 Drivers 一致（`calc(var(--spacing) * 2)` 對應 `px-2`），上下 padding 維持不變
- 再次驗證 `pnpm build` 通過（Key Context spacing alignment 後）
- 補完全站 SEO 欄位：`layout metadata` 新增 `metadataBase/title template/keywords/alternates/openGraph/twitter/robots`
- 首頁補上 page-level metadata 與 JSON-LD（`WebSite` + `SportsTeam` about）
- 新增 `src/app/robots.js` 與 `src/app/sitemap.js`，確保搜尋引擎 crawl/discovery 路徑完整
- 驗證 `pnpm build` 通過（含 `/robots.txt`、`/sitemap.xml` 靜態輸出）
- 依 Gore 回饋更新 Team Score Trend 標題下方說明：改為明確解釋 `score=0` 基準與正負值意義（>0 較快、<0 較慢）
- 驗證 `pnpm build` 通過（文案更新後）
- 依 Gore 回饋將 Team Score Trend 說明收斂為單句：同時定義 benchmark 基準、0 的意義與正負值方向
- 驗證 `pnpm build` 通過（單句文案版）
- 依 Gore 回饋修正 Team Score Trend baseline 語義：改為直接點出是對 field-average baseline 的相對衡量，並收斂成「數字越大＝正面進展越多」
- 驗證 `pnpm build` 通過（baseline 語義修正版）

---

*⚠️ 此檔案是本專案開發狀態的唯一真相來源。*
