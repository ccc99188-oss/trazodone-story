# 美舒鬱（Trazodone）的故事：一顆藥的兩種身分

Trazodone 原本是為了治療憂鬱而生的。半個世紀後，大多數人拿到它，是為了睡覺。

**網頁版 → [https://ccc99188-oss.github.io/trazodone-story/](https://ccc99188-oss.github.io/trazodone-story/)**

## 這頁在講什麼

| 段 | 內容 |
|---|---|
| 01 | 故事年表：1966 年 Angelini 合成 AF 1161 → 1972 義大利上市 → 1981 FDA 核准 → 1987 後被 SSRI 取代 → 1990 年代變成助眠藥 |
| 02 | **劑量決定身分**：劑量—受體佔據率曲線。低劑量助眠、高劑量才抗憂鬱 |
| 03 | 它在腦中碰到什麼：5-HT₂A、H₁、α₁、SERT 四張衛教卡，各自的效果與代價 |
| 04 | 美舒鬱在台灣：規格、與 BZD／Z-drug 的比較、使用注意事項 |
| 05 | 一段個人的紀錄 |
| 06 | **怎麼看待一個問題，影響你怎麼試圖去解決它** —— 連到〈干擾睡眠的八大因素〉 |

所有插圖都是手寫的 inline SVG，沒有用繪圖函式庫。

## 檔案

```
docs/index.html        網頁（GitHub Pages 由這裡發布）
src/gen-curve.js       產生劑量—受體佔據率曲線的 SVG 片段
src/curve.svg.part     gen-curve.js 的輸出
src/part-a.html        head、hero、01、02 開頭（曲線插在這之後）
src/part-b.html        02 結尾、03
src/part-c.html        04、05、06、footer
重新產生.ps1            重新執行 gen-curve.js 並把四段接成 docs/index.html
```

要改內容，改 `src/part-*.html`；要改曲線，改 `src/gen-curve.js`。然後：

```powershell
.\重新產生.ps1
```

本機預覽：`.claude/launch.json` 的 `trazodone-story`，port 8130。

## 關於內容的可靠性

這是衛教與科普整理，**不能取代醫師的個別評估**。年份依已知資料整理，沒有逐條查證原始文獻。

第 02 段那張曲線是**示意圖**，由簡化模型（occupancy = D/(D+D50)）繪出，用來說明各受體被佔住的先後順序，**不是實測的 PET 佔據率數據**，不能用來推算個別劑量下的實際數值。

仍待查證：priapism 首次病例報告年份、Silvestrini 團隊 AF 1161 早期藥理論文的發表年份。
