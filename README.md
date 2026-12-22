# 最近公共交通工具搜尋 · Nearby Hong Kong Public Transport

**▶ 開啟 App / Open the app: https://dixonary-muse.github.io/hk-transport/**

一個香港交通 app，一開即自動定位，搜尋附近嘅巴士、專線小巴、渡輪、地鐵同輕鐵站，唔使安裝，手機瀏覽器直接開就用得。

A Hong Kong transport app that locates you on open and finds nearby bus, green minibus, ferry, MTR and Light Rail stops. No installation needed — just open it in your phone browser.

## 功能 · Features

- **自動定位**搜尋附近車站，亦可以撳「轉位置」喺地圖上面揀任何位置嚟搜尋
- 涵蓋**巴士**（九巴／龍運、城巴、新大嶼山巴士）、**專線小巴**、**渡輪**、**港鐵十條重鐵綫**同**輕鐵**
- 每張卡顯示距離、步行時間、下三班到站時間（標明實時定班次，地鐵連月台）、趕唔趕得切提示
- 卡頂有 **Google Maps 步行路線**掣，一撳即開
- 可按「最快到站」或「最快步行到站」排序，支援交通工具篩選同 300m–2km 搜尋範圍
- 到站時間每 45 秒自動更新
- **中英文介面**切換，地圖標籤跟隨所揀語言
- **字體大小**小／中／大切換，選擇會記住

- **Auto-locates** and searches nearby stops; or tap "Change place" to pick any spot on the map
- Covers **buses** (KMB/LWB, Citybus, NLB), **green minibuses**, **ferries**, all **10 MTR heavy-rail lines** and **Light Rail**
- Each card shows distance, walking time, the next 3 arrivals (labelled live or scheduled; MTR includes platform), and a "can you catch it" hint
- **Google Maps walking directions** button at the top of every card
- Sort by fastest arrival or fastest walk; filter by mode; 300m–2km search radius
- Arrival times refresh automatically every 45 seconds
- **Chinese / English** interface toggle; map labels follow the chosen language
- **Font size** small / medium / large toggle, remembered

## 限制 · Limitations

- 紅色小巴冇官方到站資料，所以唔包括在內（專線小巴先有）
- 渡輪只有新渡輪同港九小輪有實時抵達時間，其餘渡輪／街渡顯示班次時間或冇到站資料

- Red minibuses have no official ETA feed, so they are not included (green minibuses only)
- Only Sun Ferry and HKKF ferries provide live vessel arrivals; other ferries/kaito show scheduled times or no arrival data

## 技術 · Tech

檔案結構：`index.html` + `assets/style.css` + `assets/app.js` + `assets/images/`，瀏覽器會平行載入，經 GitHub Pages 發布，純瀏覽器運行。地圖程式庫喺 `assets/map/`，開地圖揀位先載入。站點目錄首次載入約 1.7MB（gzip），之後喺瀏覽器快取 24 小時。

File structure: `index.html` + `assets/style.css` + `assets/app.js` + `assets/images/`, loaded in parallel by the browser. Hosted on GitHub Pages, running entirely in the browser. The map library lives in `assets/map/` and loads only when the map picker opens. The stop catalogue is about 1.7MB gzipped on first load, then cached in the browser for 24 hours.

> Published `assets/app.js` and `assets/style.css` are minified for faster loading. 發布版 JS/CSS 已 minify，載入更快。
