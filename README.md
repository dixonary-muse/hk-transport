# 最近公共交通工具搜尋 · Nearby Hong Kong Public Transport

**▶ 開啟 App / Open the app: https://dixonary-muse.github.io/hk-transport/**

一個香港交通 app，一開即自動定位，搜尋附近嘅巴士、專線小巴、渡輪、地鐵、輕鐵同電車站，唔使安裝，手機瀏覽器直接開就用得；亦可以加到主畫面當 app 用（見下面 PWA）。

A Hong Kong transport app that locates you on open and finds nearby bus, green minibus, ferry, MTR, Light Rail and tram stops. No installation needed — just open it in your phone browser, or add it to your home screen as an app (see PWA below).

## 功能 · Features

- **自動定位**搜尋附近車站，亦可以撳「轉位置」拖動地圖，中央固定圖釘位置就係搜尋位置（撳地圖亦可跳去嗰度）
- 涵蓋**巴士**（九巴／龍運、城巴、新大嶼山巴士）、**專線小巴**、**渡輪**、**港鐵十條重鐵綫**、**輕鐵**同**電車**
- 每張卡顯示距離、步行時間、下三班到站時間（標明實時定班次，地鐵連月台）、趕唔趕得切提示
- 卡標題右邊藍色步行圖示掣，一撳即開 **Google Maps 步行路線**（旁邊係置頂／收藏圖示）；結果卡為緊湊版面，資料不減
- 撳路線行展開**全線車站**（編號列出，標明「你喺呢站」）；無到站資料嘅路線會合併成一行，撳個別路線一樣睇到全線站
- **⭐ 我的最愛**：星星收藏車站或者個別路線，置頂顯示並保持實時更新，唔喺搜尋範圍入面都會照顯示；收藏儲喺部機（localStorage）
- **📌 置頂車站**：撳車站卡上面嘅「置頂」掣，之後只要呢個站出現喺搜尋結果入面就會喺「已置頂車站」區排最前，喺「我的最愛」上面（唔受排序影響，多個置頂按置頂先後排，最新置頂排第一），再撳取消；同最愛唔同，置頂唔會令範圍外／篩選走咗嘅站出現，只改變次序；儲喺部機（localStorage）
- **出門倒數**：每條路線顯示「X 分鐘後出門」／「而家出門」（到站時間減步行時間）；可開**震動提示**，收藏路線夠鐘出門時震一下
- **車費**：顯示由本站上車嘅成人單程車費（電車劃一車費）
- **尾班車／首班車提示**：按時間表推算，尾班車會標明；服務完結會顯示「今日服務已完結，首班車 HH:MM」
- **目的地搜尋**：「想去邊？（站名）」輸入站名，只顯示經該站嘅路線，並標明仲有幾多個站
- **列表／地圖切換**：地圖顯示附近車站圖釘（按交通工具分色），撳圖釘跳返去嗰張卡；地圖標籤跟隨中英文
- **實際步行時間**：盡量用實際步行路線計算（標明「實際路線」），唔得先用直線距離估算
- 可按「最快到站」或「最快步行到站」排序，支援交通工具篩選同 300m–2km 搜尋範圍
- 到站時間每 45 秒自動更新
- **中英文介面**切換，站名、目的地、地圖標籤跟隨所揀語言
- **中英文介面**同**字體大小**小／中／大切換，選擇會記住並同其他 Dixonary GitHub 小工具共用
- **使用說明**：右上角「? 使用說明」掣開中英文說明，涵蓋所有功能同資料限制

- **Auto-locates** and searches nearby stops; or tap "Change place" and drag the map — the fixed centre pin marks the search place (tap the map to jump there)
- Covers **buses** (KMB/LWB, Citybus, NLB), **green minibuses**, **ferries**, all **10 MTR heavy-rail lines**, **Light Rail** and **trams**
- Each card shows distance, walking time, the next 3 arrivals (labelled live or scheduled; MTR includes platform), and a "can you catch it" hint
- Blue walking-icon button at the right of every card header opens **Google Maps walking directions** (pin/favourite icons beside it); compact result cards, same information
- Tap a route row to expand its **full stop list** (numbered, current stop marked "You are here"); routes with no arrival data are grouped into one row, and tapping one still shows its stops
- **⭐ Favourites**: star a stop or an individual route to pin it at the top with live ETAs, even when it is outside the search radius; stored on your device (localStorage)
- **📌 Pinned stops**: tap “Pin” on a stop card and, whenever that stop appears in the search results, it is shown in a “Pinned stops” section at the very top, above Favourites, regardless of sorting (multiple pins keep pin order, most recently pinned first); tap again to unpin. Unlike Favourites, pinning never makes an out-of-radius or filtered-out stop appear — it only reorders results; stored on your device (localStorage)
- **Leave-now countdown**: each route shows "Leave in X min" / "Leave now" (arrival minus walk time); optional **vibration alert** when a favourited route hits leave-now
- **Fares**: adult single fare boarding at this stop (flat fare for trams)
- **Last / first bus hints**: worked out from the timetable — last departures are flagged, and after service ends you see "Service ended — first bus HH:MM"
- **Destination search**: type a stop name in "Where to?" to keep only routes that pass it, with how many stops away it is
- **List / map toggle**: nearby stops as colour-coded pins; tap a pin to jump to its card; map labels follow the chosen language
- **Real walking time**: from an actual walking route where possible (labelled "real route"), falling back to a straight-line estimate
- Sort by fastest arrival or fastest walk; filter by mode; 300m–2km search radius
- Arrival times refresh automatically every 45 seconds
- **Chinese / English** interface toggle; stop names, destinations and map labels follow it
- **Chinese/English UI** and **font size** small / medium / large toggles, remembered and shared with the other Dixonary GitHub mini apps
- **Help**: the “? Help” button (top-right) opens a bilingual guide covering every feature and the data limits

## 安裝做 App（PWA）· Install as an app (PWA)

- **iPhone Safari**：開上面連結 → 分享掣 →「加入主畫面」，之後由主畫面圖示開啟，全螢幕運行
- **Android Chrome**：開連結 → 選單 →「安裝應用程式」／「加到主畫面」
- App 外殼會快取，開得更快、離線都開到介面；到站時間永遠即時上網攞，唔會用舊資料

- **iPhone Safari**: open the link → Share → "Add to Home Screen", then launch from the home-screen icon, full-screen
- **Android Chrome**: open the link → menu → "Install app" / "Add to Home screen"
- The app shell is cached for fast, offline-capable opening; arrival times are always fetched live, never served stale

## 限制 · Limitations

- 紅色小巴冇官方到站資料，所以唔包括在內（專線小巴先有）
- 渡輪只有新渡輪同港九小輪有實時抵達時間，其餘渡輪／街渡顯示班次時間或冇到站資料
- **電車冇實時到站資料**（官方冇提供），只列車站、車費同全線站名
- 車費為成人單程車費；「尾班車／首班車」按時間表推算，實際班次可能有變

- Red minibuses have no official ETA feed, so they are not included (green minibuses only)
- Only Sun Ferry and HKKF ferries provide live vessel arrivals; other ferries/kaito show scheduled times or no arrival data
- **Trams have no live arrival feed** (none is published) — stops, fare and full stop lists only
- Fares are adult single fares; last/first-bus hints come from the timetable and actual service may vary

## 資料來源 · Data sources

- 站點／路線／車費／時間表目錄：`https://data.hkbus.app/routeFareList.min.json`
- 渡輪同電車站點：運輸署 GeoJSON `JSON_FERRY.json`、`JSON_TRAM.json`（`static.data.gov.hk/td/routes-fares-geojson/`）
- 實時到站：九巴／龍運、城巴、嶼巴、專線小巴、港鐵（重鐵＋輕鐵）、新渡輪、港九小輪官方開放數據
- 實際步行路線：OSRM foot routing（`routing.openstreetmap.de`，OpenStreetMap 資料）

- Stop / route / fare / timetable catalogue: `https://data.hkbus.app/routeFareList.min.json`
- Ferry and tram stops: Transport Department GeoJSON `JSON_FERRY.json` and `JSON_TRAM.json` (`static.data.gov.hk/td/routes-fares-geojson/`)
- Live arrivals: official open data from KMB/LWB, Citybus, NLB, green minibuses, MTR (heavy rail + Light Rail), Sun Ferry and HK & Kowloon Ferry
- Real walking routes: OSRM foot routing (`routing.openstreetmap.de`, OpenStreetMap data)

## 技術 · Tech

檔案結構：`index.html` + `manifest.webmanifest` + `sw.js`（service worker）+ `assets/style.css` + `assets/app.js` + `assets/icons/`（PWA 圖示）+ `assets/images/`，瀏覽器會平行載入，經 GitHub Pages 發布，純瀏覽器運行。地圖程式庫喺 `assets/map/`，開地圖先載入。站點目錄首次載入約 1.7MB（gzip），之後喺瀏覽器快取 24 小時。`main` 分支發布 minified 版本，`source` 分支保留可讀原始碼。

File structure: `index.html` + `manifest.webmanifest` + `sw.js` (service worker) + `assets/style.css` + `assets/app.js` + `assets/icons/` (PWA icons) + `assets/images/`, loaded in parallel by the browser. Hosted on GitHub Pages, running entirely in the browser. The map library lives in `assets/map/` and loads only when a map opens. The stop catalogue is about 1.7MB gzipped on first load, then cached in the browser for 24 hours. The `main` branch publishes minified assets; the `source` branch keeps the readable source.

> Published `assets/app.js` and `assets/style.css` are minified for faster loading. 發布版 JS/CSS 已 minify，載入更快。
