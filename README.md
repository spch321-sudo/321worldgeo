# 321世界地理

認識神所造的地球、世界各國的地理與宗教，和福音在全地的腳蹤。

- 繁體：https://spch321-sudo.github.io/321worldgeo/
- 簡體：https://spch321-sudo.github.io/321worldgeo/sc/
- English: https://spch321-sudo.github.io/321worldgeo/en/

## 內容

| 分頁 | 內容 | 來源檔 |
|---|---|---|
| 地球 | 八篇短文（經文、想一想、禱告），每天一國代禱 | `src/earth.txt` |
| 列國 | 197 個國家與地區：基本資訊、宗教比例、福音與教會、代禱 | `src/names.txt`、`src/relfix.json`、`src/church_*.txt` |
| 福音腳蹤 | 從五旬節到今天的二十站 | `src/gospel.txt` |
| 聖經地理 | 聖經地名在今天的哪一國 | `src/bible.txt` |

## 製作

```
python3 tools/data.py    # 從 CIA World Factbook、Natural Earth、mledoze/countries 整理出 src/gen/*.json（資料來源更新時才需要跑）
python3 tools/build.py   # 產生 data/、index.html、sw.js、version.json 和 sc/
```

- 繁體是唯一的來源；簡體版由 OpenCC 轉字，國名、首都另照 `src/names_sc.txt` 換成大陸通行譯名，其他用詞在 `src/words_sc.txt`。
- 不要手改 `index.html`、`data/`、`sc/`，改 `tools/index.html` 和 `src/` 以後重跑 `build.py`。
- 程式一律用 ES5。`tts321.js`、`bgm321.js`、`spk.css` 是各 321 App 共用的模組，不在這裡修改。

## 資料來源

- 各國資訊與宗教比例：CIA World Factbook 最後一版（公有領域，2026 年 2 月停止更新）。
- 地圖：Natural Earth（公有領域）。
- 語言、鄰國：mledoze/countries（ODbL）。
- 經文：和合本。

貴格會新埔教會 · 國度321空中團契

## 英文版

- 譯文在 `src/en/parts/*.txt`，與中文來源逐行對齊（`church_*.txt` 依洲分成 af1、af2、eu1、eu2、am1、am2、as1、as2、oc；另有 gospel、bible、earth）。改了中文，要同步改對應的那一行。
- 介面字串在 `src/en/ui.tsv`，語序不同的句子在 `src/en/patch.txt`，洲名與政體在 `src/en/terms.txt`。
- 經文用 World English Bible（公有領域）。

## 自動更新

- 偵測：開啟後 2.5 秒、每 30 分鐘、回到前景、恢復連線、Service Worker 有新版時，讀 `version.json`（不吃快取）。
- 套用：閒著就自動換新版；正在朗讀、播放聲音、打字時不打斷，只在下方出現「已有新版本，點這裡更新」，忙完（每 20 秒再看一次）自動換。
- 防無限重整：同一個新版本在同一個分頁最多自動重整兩次（第二次先清掉本 App 的快取），再不行只顯示更新條。
- 只刪自己前綴的快取、只註銷自己的 Service Worker（同一個網域還有其他 321 App）。
- 「我的」頁有「檢查更新」和「強制更新」。
- 發佈時 `index.html` 的 `APPVER`、`sw.js` 的 `V`／`VER`、`version.json` 三處版本要一致（`tools/build.py` 會一起寫）。
