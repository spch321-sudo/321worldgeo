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
| 聖經地理 | 1,163 個聖經地名：搜尋、索引（注音／書卷／類別／今天的國家）、介紹、主要經文、細地圖、全部相關經文；另有二十七個重要地方 | `src/places/`、`src/bible.txt` |

## 製作

```
python3 tools/data.py    # 從 CIA World Factbook、Natural Earth、mledoze/countries 整理出 src/gen/*.json（資料來源更新時才需要跑）
python3 tools/build.py   # 產生 data/、index.html、sw.js、version.json 和 sc/
```

- 繁體是唯一的來源；簡體版由 OpenCC 轉字，國名、首都另照 `src/names_sc.txt` 換成大陸通行譯名，其他用詞在 `src/words_sc.txt`。
- 不要手改 `index.html`、`data/`、`sc/`，改 `tools/index.html` 和 `src/` 以後重跑 `build.py`。
- 程式一律用 ES5。`tts321.js`、`bgm321.js`、`spk.css` 是各 321 App 共用的模組，不在這裡修改。

## 行蹤地圖（挪亞的後代、出埃及、得地為業、耶穌的服侍、保羅三次宣教）

- 來源 `src/journeys.txt`（繁英同一行，簡體自動轉），由 `tools/journeys_build.py` 產出 `data/journeys.json`。網址 `#/j/jesus`、`#/j/j1`…`j7`、`#/j/paul`、`#/j/p1`…`p3`、`#/j/exodus`、`#/j/x1`…`x4`、`#/j/joshua`、`#/j/u1`…`u5`、`#/j/noah`、`#/j/n1`…`n5`。
- 挪亞的後代（創 10 章）用走法 `o`：每一條線都從這一段的第一站（巴別）畫出去，只表示方向。
- `u5` 是十二支派的地業：`@站序|顏色|緯度,經度;…` 是各支派的範圍，照書 13–19 章的城邑推想，照海岸線自動裁切；走法 `x` 表示不畫路線。
- 出埃及的路線採傳統說法（西奈山＝穆薩山）；`x2`、`x3` 許多站的位置沒有定論，說明裡都有註明。
- 改路線：改「中間經過的點」。`python3 tools/build.py --sea` 會列出海路壓到陸地、陸路走進海裡的路段。
- `j6`（受難週）用程式畫的耶路撒冷示意圖，城牆是大略位置。

## 聖經地名

- `src/places/names.txt`：英文識別名對應和合本地名、別名（舊譯名、今名）。`>` 併入另一處，`-` 不收。
- `src/places/intro*.txt`：介紹，每行「識別名|主要經文|中文|英文」。沒有專文的，由 `tools/places_build.py` 按經文的上下文（支派地業、曠野行程、歸回名單等）寫一兩句。
- `src/places/fix.txt`：類別、國家、確定程度的更正。
- `tools/places_data.py` 從 OpenBible.info 與 Natural Earth 產生 `src/gen/places.json`、`src/gen/holymap.json`；改了 `names.txt` 要重跑。只改介紹，跑 `build.py` 就可以。
- 需要：`pip install opencc pypinyin shapely`；經文放在 `/home/claude/cuv`（bible 倉庫的 `bible.zh.*.json` 改名為 `law.json` 等，加 `toc.json`）和 `/home/claude/web`（`bible.en.*.json`）。
- 點經文出處時，向同網域的 `/bible/` 取整批經文，所以第一次看要連網，看過的會快取。

## 資料來源

- 聖經地名的位置與出處：OpenBible.info Bible Geocoding Data（CC BY 4.0），有挑選、合併和更正。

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

## 經文地名連結（geolink/）

`tools/geolink_build.py` 產生 `geolink/geo321.zh/zs/en.json`（哪一節的哪個名字連到哪個地名頁），執行檔是 `geolink/geo321.js`。互動聖經（bible）與讀經音樂（321biblemusic）用的是複製過去的檔案：改了 `src/places/names.txt` 就重跑、重新複製，並更新那兩個 App 的版本號。地名代號（`#/p/…`）不要改，否則連結會失效。

## 聖經講義的單卷地名連結（geobook321.js）

`python3 tools/geobook_build.py <書卷序號，0 起> <講義 repo>/geobook321.js`：把 `geolink/geo321.js`、`geolink/geobook.js` 和那一卷的繁／簡／英資料合成一個檔，講義在 `</body>` 前載入即可，不必改講義原本的程式。先跑 `tools/geolink_build.py`。地名資料有更新時，要重新產生各卷的檔並升版本。腓利門書、雅各書、約翰一二三書的經文沒有地名，不產生。
