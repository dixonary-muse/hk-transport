"use strict";
var APP_VERSION="v20270101a"; /* build label; keep in sync with ?v= and sw CACHE */
/* 最近公共交通工具搜尋（公開版）— fully client-side.
   Same Hong Kong open-data sources as the in-Muse version; every endpoint
   below was verified to send Access-Control-Allow-Origin: * so a public
   browser page can call them directly. No server, no saved visitor data
   (language choice in localStorage; stop catalogue cached in IndexedDB). */

var PRESETS = [
  {lat:22.2936,lng:114.1695,source:"preset",labelZh:"尖沙咀碼頭",labelEn:"Tsim Sha Tsui Ferry Pier"},
  {lat:22.2876,lng:114.1594,source:"preset",labelZh:"中環碼頭",labelEn:"Central Ferry Piers"},
  {lat:22.2802,lng:114.1848,source:"preset",labelZh:"銅鑼灣",labelEn:"Causeway Bay"},
  {lat:22.3193,lng:114.1694,source:"preset",labelZh:"旺角",labelEn:"Mong Kok"},
  {lat:22.3825,lng:114.1875,source:"preset",labelZh:"沙田",labelEn:"Sha Tin"},
  {lat:22.3726,lng:113.9670,source:"preset",labelZh:"屯門碼頭",labelEn:"Tuen Mun Ferry Pier"},
  {lat:22.2653,lng:114.0039,source:"preset",labelZh:"梅窩碼頭",labelEn:"Mui Wo Ferry Pier"},
  {lat:22.2086,lng:114.0285,source:"preset",labelZh:"長洲碼頭",labelEn:"Cheung Chau Ferry Pier"}
];
var OPERATORS = {
  kmb:{zh:"九巴／龍運",en:"KMB / LWB"}, ctb:{zh:"城巴",en:"Citybus"},
  nlb:{zh:"嶼巴",en:"NLB"}, gmb:{zh:"專線小巴",en:"Green minibus"},
  sunferry:{zh:"新渡輪",en:"Sun Ferry"}, fortuneferry:{zh:"富裕小輪",en:"Fortune Ferry"},
  hkkf:{zh:"港九小輪",en:"HK & Kowloon Ferry"}, ferrytd:{zh:"渡輪／街渡",en:"Ferry / kaito"},
  mtr:{zh:"港鐵",en:"MTR"}, lightRail:{zh:"輕鐵",en:"Light Rail"},
  tram:{zh:"香港電車",en:"HK Tramways"}
};
var MTR_LINES = {
  ISL:{zh:"港島綫",en:"Island",color:"#007dc5"}, TWL:{zh:"荃灣綫",en:"Tsuen Wan",color:"#e2231a"},
  KTL:{zh:"觀塘綫",en:"Kwun Tong",color:"#00a040"}, TKL:{zh:"將軍澳綫",en:"Tseung Kwan O",color:"#7d499d"},
  TCL:{zh:"東涌綫",en:"Tung Chung",color:"#f7943e"}, AEL:{zh:"機場快綫",en:"Airport Express",color:"#00888a"},
  DRL:{zh:"迪士尼綫",en:"Disneyland Resort",color:"#f173ac"}, EAL:{zh:"東鐵綫",en:"East Rail",color:"#53b7e8"},
  TML:{zh:"屯馬綫",en:"Tuen Ma",color:"#923011"}, SIL:{zh:"南港島綫",en:"South Island",color:"#b5bd00"}
};
var T = {
  zh:{
    locating:"定位緊…", locatingSub:"一開即刻用你目前位置搜尋附近巴士、小巴、渡輪同地鐵站。",
    deniedTitle:"攞唔到你嘅位置",
    deniedSub:"可能係定位權限未開，或者訊號唔好。你可以再試，或者揀一個地區嚟搜尋。",
    locateMe:"重新定位", locatingBtn:"定位緊…",
    errDeniedTitle:"定位權限被拒絕",
    errDeniedSub:"Safari 可能記住咗之前嘅拒絕，唔會再自動彈出詢問。請跟下面步驟開啟定位權限，返嚟再撳「重新定位」；或者直接喺地圖揀位置／揀地區搜尋。",
    errUnavailableTitle:"暫時攞唔到位置訊號",
    errUnavailableSub:"已經試過精確定位同一般定位都攞唔到，可能係室內訊號弱。行近窗口或者戶外再撳「重新定位」，或者揀地區搜尋。",
    errTimeoutTitle:"定位逾時",
    errTimeoutSub:"已經試過精確定位同一般定位都等唔到位置。行近窗口或者戶外再撳「重新定位」，或者揀地區搜尋。",
    errUnsupportedTitle:"呢個瀏覽器唔支援定位",
    errUnsupportedSub:"請改用 Safari 或者其他支援定位嘅瀏覽器開啟，或者喺地圖揀位置／揀地區搜尋。",
    errInsecureTitle:"需要安全連線先可以定位",
    errInsecureSub:"瀏覽器只會喺 HTTPS 安全連線下提供定位。請用 https:// 開頭嘅連結重新開啟，或者喺地圖揀位置／揀地區搜尋。",
    iosStepsTitle:"iPhone Safari 開啟定位步驟",
    iosSteps:[
      "開 iPhone「設定」>「私隱與保安」>「定位服務」，確保開咗；再撳「Safari 網站」，揀「使用 App 期間」，並開啟「精確位置」。",
      "返去 Safari，撳網址列左邊嘅頁面設定圖示（aA／滑桿圖示）>「網站設定」>「位置」>「允許」，然後重新載入呢頁。",
      "唔好用「私密瀏覽」分頁開呢頁，私密分頁可能會阻擋定位；改用一般分頁。"
    ],
    openNewTab:"喺新分頁開啟",
    openNewTabHint:"如果呢頁係嵌入喺其他 App 或者網站入面，定位可能被阻擋。喺新分頁開啟再撳「重新定位」試吓。",
    retryLocate:"再試定位", pickArea:"揀地區搜尋",
    mapPick:"地圖揀位置", mapOpenBtn:"開啟地圖揀位置",
    mapHint:"拖動地圖，圖釘位置就係搜尋位置，撳地圖亦可跳去嗰度。用雙指／＋－放大縮小，再撳「用呢個位置搜尋」。",
    mapLoading:"載入地圖中…",
    mapUnavailable:"地圖暫時載入唔到。你可以用「重新定位」，或者揀下面地區搜尋。",
    mapRetry:"再試載入地圖", mapConfirm:"用呢個位置搜尋",
    mapPickedNone:"拖動地圖，圖釘位置就係搜尋位置。",
    mapPicked:function(lat,lng){return "已揀位置："+lat+", "+lng;},
    mapOutside:"呢個位置唔喺香港範圍入面，請喺香港範圍內揀位置。",
    mapAria:"地圖：拖動移動中央圖釘，撳一下跳去嗰度",
    zoomIn:"放大地圖", zoomOut:"縮小地圖",
    mapFallbackAlt:"香港地圖，紅色圖釘係下面可以揀嘅預設地區",
    currentLocation:"目前位置", presetLocation:"搜尋位置（預設地區）", mapLocation:"搜尋位置（地圖揀選）",
    pickedOnMap:"地圖揀選位置",
    accuracy:function(m){return "準確度約 ±"+m+" 米";},
    relocate:"重新定位", changePlace:"轉位置", refresh:"更新到站時間", updated:"更新於",
    radius:"範圍", sortArrival:"最快到站", sortWalk:"最快步行到站",
    all:"全部", bus:"巴士", minibus:"小巴", ferry:"渡輪", mtr:"地鐵", lightRail:"輕鐵", tram:"電車",
    favourites:"我的最愛", favAdd:"加入最愛", favRemove:"取消最愛", favouriteBadge:"最愛",
    pinStop:"置頂", pinAdd:"置頂呢個站（喺搜尋結果入面排最前）", pinRemove:"取消置頂", pinnedBadge:"已置頂",
    pinnedSection:"已置頂車站",
    leaveIn:function(n){return n+" 分鐘後出門";}, leaveNow:"而家出門",
    vibrate:"出門震動提示", vibrateOn:"震動提示：開", vibrateOff:"震動提示：關",
    fare:function(x){return "$"+x;}, lastBus:"尾班車",
    serviceEnded:function(hhmm){return "今日服務已完結，首班車 "+hhmm;},
    destPlaceholder:"想去邊？（站名）", destClear:"清除目的地",
    stopsAway:function(n){return "仲有 "+n+" 個站";},
    noDestMatch:"冇路線經呢個站去到，試吓改站名或者加大搜尋範圍。",
    listView:"列表", mapView:"地圖", viewCard:"睇呢個站",
    walkReal:function(min){return "步行約 "+min+" 分鐘（實際路線）";},
    tramNoLive:"電車無實時到站資料",
    helpBtn:"使用說明", helpTitle:"使用說明", helpClose:"關閉",
    helpSections:[
      ["定位同轉位置","一開 app 會自動用你目前位置搜尋附近車站。撳「轉位置」拖動地圖，中央圖釘位置就係搜尋位置（撳地圖亦可跳去嗰度），或者揀預設地區嚟搜尋；「重新定位」會再攞過 GPS 位置。"],
      ["篩選、排序同範圍","上面嘅掣可以篩選巴士／小巴／渡輪／地鐵／電車；排序可揀「最快到站」或者「最快步行到站」；範圍可揀 300 米至 2 公里。"],
      ["車站卡","每張卡標題右邊藍色步行圖示掣開 Google Maps 步行導航去嗰個站，旁邊係置頂同收藏圖示。卡上顯示距離、步行時間，同趕唔趕得切下一班（綠色趕得切、黃色比較趕、紅色趕唔切）。到站時間標明「實時」定「班次」：實時係營辦商即時資料，班次係時間表時間。"],
      ["全線車站","撳任何路線行會展開全線車站，編號列出，你而家喺邊個站會標明「你喺呢站」；再撳收起。無到站資料嘅路線會合併成一行，撳個別路線一樣睇到全線站。"],
      ["我的最愛","撳車站或者路線旁邊嘅星星加入最愛，置頂顯示並保持實時更新，唔喺搜尋範圍入面都會照顯示。再撳星星取消。收藏儲喺部機，唔會上傳。"],
      ["置頂車站","撳車站卡上面嘅「置頂」掣，之後只要呢個站出現喺搜尋結果入面，就會喺「已置頂車站」區排喺最前，喺「我的最愛」同其他結果上面（唔受排序影響，多個置頂站按置頂先後排，最新置頂排第一）；再撳一次取消置頂，返返正常位置。同「我的最愛」唔同：置頂唔會令範圍外或者篩選走咗嘅站出現，只係改變結果次序。置頂儲喺部機。"],
      ["出門倒數同震動","每條路線顯示「X 分鐘後出門」或者「而家出門」（到站時間減步行時間）。開「震動提示」之後，收藏路線夠鐘出門時部機會震一下（頁面要開住）。"],
      ["車費同尾班車","路線旁邊嘅價錢係由本站上車嘅成人單程車費（電車劃一）。「尾班車」同「今日服務已完結，首班車…」係按時間表首／尾班車推算，實際班次可能有變。"],
      ["目的地搜尋","喺「想去邊？（站名）」輸入站名（中英文都得），只會顯示經該站嘅路線，並標明仲有幾多個站；撳 × 清除。"],
      ["地圖檢視","「列表／地圖」切換：地圖用唔同顏色圖釘顯示附近車站，撳圖釘會顯示站名，再撳「睇呢個站」跳返去嗰張卡。地圖標籤跟隨中英文。"],
      ["步行時間","標明「實際路線」嘅步行時間係按真實街道路線計算；無標明嘅係按直線距離估算，實際入站可能耐啲。"],
      ["電車","電車站會照列出車費同全線站名，但電車冇實時到站資料（官方冇提供），所以唔會有到站時間。"],
      ["語言同字體","右上角切換中文／English，站名、目的地、地圖標籤都會跟住轉。右下角小／中／大掣調整字體大小。語言同字體選擇會同其他 Dixonary GitHub 小工具共用。"],
      ["加到主畫面（PWA）","iPhone Safari：分享掣 →「加入主畫面」；Android Chrome：選單 →「安裝應用程式」。之後由主畫面圖示開啟，全螢幕運行，開得更快。"],
      ["資料限制","紅色小巴冇官方到站資料，只包括專線小巴；渡輪只有新渡輪同港九小輪有實時抵達時間，其餘顯示班次時間；電車冇實時資料。無資料嘅站照樣列出距離同步行時間。"],
      ["版本","畫面右上角細字顯示而家載入緊嘅版本（例如 v20270101a）。更新之後如果版本號冇變，即係仲係舊版，完全關閉再重新開啟。"]
    ],
    searching:"搜尋緊附近車站同到站時間…", loadingStops:"載入緊全港站點資料（第一次會耐少少）…",
    searchFailed:"搜尋失敗，請檢查網絡後再試。", retry:"再試",
    noStops:"呢個範圍入面搵唔到站，試吓加大搜尋範圍。",
    beyondPier:"範圍外最近碼頭", beyondStation:"範圍外最近車站",
    walkApprox:function(min){return "步行約 "+min+" 分鐘";},
    distance:function(d){return "距離 "+d;},
    directions:"步行路線", to:"往", arrivingHere:"船隻抵達本站", arriving:"即將到站",
    min:function(n){return n+" 分鐘";}, live:"實時", scheduled:"班次",
    noData:"暫無到站資料", details:"詳情",
    allStops:function(n){return "全線 "+n+" 個站";}, hideStops:"收起車站",
    youAreHere:"你喺呢站", tapForStops:"撳一下睇全線車站",
    catch:"趕得切", tight:"比較趕", miss:"趕唔切下一班",
    firstCatchable:function(time){return "可趕上 "+time+" 嗰班";},
    showAllRoutes:function(n){return "查看全部 "+n+" 條路線";}, showLess:"收起",
    sourceFailed:function(names){return names+" 嘅到站資料暫時攞唔到，其他結果照常顯示。";},
    staleCatalogue:"站點資料未能更新，暫用上次嘅版本。",
    counts:function(b,m,f,r,tr){return "巴士站 "+b+" · 小巴站 "+m+" · 碼頭 "+f+" · 地鐵站 "+r+(tr?" · 電車站 "+tr:"");},
    coverage:"巴士：九巴／龍運、城巴、嶼巴；小巴：專線小巴（紅色小巴無官方到站資料）；渡輪：新渡輪、港九小輪有實時船隻抵達資料，其餘以班次時間顯示，標明「班次」；地鐵同輕鐵為港鐵實時下一班車資料；電車無實時到站資料，只列車站、車費同全線站名。車費為成人單程車費（由本站上車計）。「尾班車」同「今日服務已完結」係按時間表首／尾班車推算。步行時間會盡量用實際步行路線計算（標明「實際路線」），唔得就按直線距離估算，實際入站路線可能耐啲。",
    sources:"資料來源：運輸署及各營辦商開放數據"
  },
  en:{
    locating:"Locating…", locatingSub:"Searching for nearby bus, minibus, ferry and MTR stops from your current location.",
    deniedTitle:"Couldn't get your location",
    deniedSub:"Location permission may be off, or the signal is weak. Try again, or pick an area to search.",
    locateMe:"Locate me", locatingBtn:"Locating…",
    errDeniedTitle:"Location permission denied",
    errDeniedSub:"Safari may have remembered an earlier refusal and won't ask again automatically. Follow the steps below to allow location, then tap “Locate me” — or pick a place on the map / pick an area instead.",
    errUnavailableTitle:"Location signal unavailable",
    errUnavailableSub:"Both precise and approximate locating failed, which often happens indoors. Move near a window or outdoors and tap “Locate me” again, or pick an area to search.",
    errTimeoutTitle:"Locating timed out",
    errTimeoutSub:"Both precise and approximate locating timed out. Move near a window or outdoors and tap “Locate me” again, or pick an area to search.",
    errUnsupportedTitle:"This browser doesn't support location",
    errUnsupportedSub:"Open this page in Safari or another browser with location support, or pick a place on the map / pick an area instead.",
    errInsecureTitle:"A secure connection is needed for location",
    errInsecureSub:"Browsers only provide location over HTTPS. Reopen this page from an https:// link, or pick a place on the map / pick an area instead.",
    iosStepsTitle:"Turn on location in iPhone Safari",
    iosSteps:[
      "Open iPhone Settings > Privacy & Security > Location Services and make sure it's ON. Then tap Safari Websites, choose While Using the App, and turn Precise Location ON.",
      "Back in Safari, tap the page-settings icon at the left of the address bar (the aA / sliders icon) > Website Settings > Location > Allow, then reload this page.",
      "Don't use a Private Browsing tab for this page — it can block location. Use a regular tab instead."
    ],
    openNewTab:"Open in a new tab",
    openNewTabHint:"If this page is embedded inside another app or website, location may be blocked. Open it in a new tab and tap “Locate me” there.",
    retryLocate:"Try locating again", pickArea:"Search an area",
    mapPick:"Pick on the map", mapOpenBtn:"Open the map to pick a place",
    mapHint:"Drag the map — the pin marks the search place; tap to jump there. Pinch / use + − to zoom, then tap “Search from this place”.",
    mapLoading:"Loading map…",
    mapUnavailable:"The map couldn't load right now. Use “Locate me”, or pick an area below.",
    mapRetry:"Try loading the map again", mapConfirm:"Search from this place",
    mapPickedNone:"Drag the map — the pin marks the search place.",
    mapPicked:function(lat,lng){return "Picked place: "+lat+", "+lng;},
    mapOutside:"That place is outside Hong Kong — please pick a place within Hong Kong.",
    mapAria:"Map: drag to move the centre pin, tap to jump there",
    zoomIn:"Zoom map in", zoomOut:"Zoom map out",
    mapFallbackAlt:"Map of Hong Kong; red pins mark the preset areas listed below",
    currentLocation:"Current location", presetLocation:"Search location (preset area)", mapLocation:"Search location (picked on map)",
    pickedOnMap:"Picked on map",
    accuracy:function(m){return "Accuracy ±"+m+" m";},
    relocate:"Re-locate", changePlace:"Change place", refresh:"Refresh arrival times", updated:"Updated",
    radius:"Radius", sortArrival:"Fastest arrival", sortWalk:"Fastest walk",
    all:"All", bus:"Bus", minibus:"Minibus", ferry:"Ferry", mtr:"MTR", lightRail:"Light Rail", tram:"Tram",
    favourites:"Favourites", favAdd:"Add to favourites", favRemove:"Remove from favourites", favouriteBadge:"Favourite",
    pinStop:"Pin", pinAdd:"Pin this stop (show first in search results)", pinRemove:"Unpin this stop", pinnedBadge:"Pinned",
    pinnedSection:"Pinned stops",
    leaveIn:function(n){return "Leave in "+n+" min";}, leaveNow:"Leave now",
    vibrate:"Leave-now vibration", vibrateOn:"Vibration alert: On", vibrateOff:"Vibration alert: Off",
    fare:function(x){return "$"+x;}, lastBus:"Last bus",
    serviceEnded:function(hhmm){return "Service ended — first bus "+hhmm;},
    destPlaceholder:"Where to? (stop name)", destClear:"Clear destination",
    stopsAway:function(n){return n+(n===1?" stop":" stops")+" away";},
    noDestMatch:"No route from here goes to that stop — try another name or a larger radius.",
    listView:"List", mapView:"Map", viewCard:"View this stop",
    walkReal:function(min){return "Approx. "+min+" min walk (real route)";},
    tramNoLive:"No live tram arrival data",
    helpBtn:"Help", helpTitle:"Help", helpClose:"Close",
    helpSections:[
      ["Location and changing place","The app searches around your current location when it opens. Tap “Change place” and drag the map — the centre pin marks the search place (tap to jump there) — or choose a preset area; “Re-locate” fetches a fresh GPS fix."],
      ["Filters, sorting and radius","Filter by bus / minibus / ferry / MTR / tram, sort by fastest arrival or fastest walk, and set the search radius from 300 m to 2 km."],
      ["Stop cards","The blue walking icon at the right of each card header opens Google Maps walking navigation to that stop, beside the pin and favourite icons. Cards show distance, walk time, and whether you can catch the next departure (green = can catch, amber = tight, red = miss). Arrivals are labelled “Live” (real-time operator data) or “Scheduled” (timetable)."],
      ["Full stop list","Tap any route row to expand its full numbered stop list, with your stop marked “You are here”; tap again to collapse. Routes with no arrival data are grouped into one row — tapping one still shows its stops."],
      ["Favourites","Tap the star beside a stop or route to pin it at the top with live ETAs, even outside the search radius. Tap the star again to unpin. Favourites are stored on your device only."],
      ["Pinned stops","Tap “Pin” on a stop card and, whenever that stop appears in the search results, it is shown in a “Pinned stops” section at the very top, above Favourites and all other results, regardless of sorting (multiple pinned stops keep pin order, most recently pinned first). Tap again to unpin and it returns to its normal position. Unlike Favourites, pinning never makes a stop outside the radius or filtered out appear — it only reorders results. Pins are stored on your device."],
      ["Leave-now countdown and vibration","Each route shows “Leave in X min” or “Leave now” (arrival minus walk time). With the vibration alert on, your phone buzzes when a favourited route hits leave-now (keep the page open)."],
      ["Fares and last bus","The price beside a route is the adult single fare boarding at this stop (flat fare for trams). “Last bus” and “Service ended — first bus …” come from timetable first/last departures; actual service may vary."],
      ["Destination search","Type a stop name (Chinese or English) in “Where to?” to keep only routes that pass it, with how many stops away it is. Tap × to clear."],
      ["Map view","Switch between List and Map: nearby stops appear as colour-coded pins. Tap a pin for the stop name, then “View this stop” to jump to its card. Map labels follow the chosen language."],
      ["Walk times","Walk times labelled “real route” follow actual streets; unlabelled ones are straight-line estimates, and getting to the platform may take longer."],
      ["Trams","Tram stops show fares and full stop lists, but trams have no live arrival feed, so no arrival times are shown."],
      ["Language and font size","Switch 中文 / English at the top — stop names, destinations and map labels follow. Use the S/M/L control at the bottom-right to change font size. Language and font-size choices are shared with the other Dixonary GitHub mini apps."],
      ["Add to Home Screen (PWA)","iPhone Safari: Share → “Add to Home Screen”. Android Chrome: menu → “Install app”. Then launch from the home-screen icon, full-screen and faster."],
      ["Data limits","Red minibuses have no official ETA feed (green minibuses only); only Sun Ferry and HK & Kowloon Ferry provide live vessel arrivals, other ferries show scheduled times; trams have no live data. Stops without data still show distance and walk time."],
      ["Version","The small label at the top-right shows the build currently loaded (for example v20270101a). If it does not change after an update, you are still on the old build — close the app fully and reopen it."]
    ],
    searching:"Searching nearby stops and arrival times…", loadingStops:"Loading Hong Kong stop data (first visit takes a little longer)…",
    searchFailed:"Search failed. Check your connection and try again.", retry:"Retry",
    noStops:"No stops in this radius — try a larger radius.",
    beyondPier:"Nearest pier (outside radius)", beyondStation:"Nearest station (outside radius)",
    walkApprox:function(min){return "Approx. "+min+" min walk";},
    distance:function(d){return d+" away";},
    directions:"Walking directions", to:"to", arrivingHere:"Vessel arriving here", arriving:"Arriving",
    min:function(n){return n+" min";}, live:"Live", scheduled:"Scheduled",
    noData:"No arrival data", details:"Details",
    allStops:function(n){return "All "+n+" stops";}, hideStops:"Hide stops",
    youAreHere:"You are here", tapForStops:"Tap to see all stops",
    catch:"Can catch", tight:"Tight", miss:"Miss next one",
    firstCatchable:function(time){return "First catchable "+time;},
    showAllRoutes:function(n){return "Show all "+n+" routes";}, showLess:"Show less",
    sourceFailed:function(names){return "Arrival data from "+names+" is unavailable right now; other results are shown as usual.";},
    staleCatalogue:"Stop data couldn't be refreshed; showing the last version.",
    counts:function(b,m,f,r,tr){return b+" bus stops · "+m+" minibus stops · "+f+" piers · "+r+" MTR stations"+(tr?" · "+tr+" tram stops":"");},
    coverage:"Bus: KMB/LWB, Citybus, NLB. Minibus: green minibuses (red minibuses have no official arrival feed). Ferry: Sun Ferry and HK & Kowloon Ferry provide live vessel arrivals; other sailings show scheduled departures, labelled “Scheduled”. MTR and Light Rail show live next-train times. Trams have no live arrival feed — stops, fare and full stop lists only. Fares are adult single fares from this stop. “Last bus” and “Service ended” are worked out from timetable first/last departures. Walk times use a real walking route where possible (labelled “real route”), otherwise a straight-line estimate; the actual route to the platform may take longer.",
    sources:"Data: Transport Department and operator open data"
  }
};
var MODE_COLOR = {bus:"var(--bus)",minibus:"var(--minibus)",ferry:"var(--ferry)",mtr:"var(--mtr)",tram:"var(--tram)"};

function icon(name,size){
  size = size || 16;
  var paths = {
    bus:'<rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 10h16M8 21v-4M16 21v-4"/><circle cx="8.5" cy="14" r=".6" fill="currentColor"/><circle cx="15.5" cy="14" r=".6" fill="currentColor"/>',
    minibus:'<rect x="5" y="4" width="14" height="13" rx="2"/><path d="M5 11h14M8 21v-4M16 21v-4"/>',
    ferry:'<path d="M3 17h18l-2.5 4h-13z"/><path d="M6 17v-4h12v4M9 13V9h6v4M12 9V6"/>',
    mtr:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8.5 21l2-4M15.5 21l-2-4"/><circle cx="9" cy="14" r=".6" fill="currentColor"/><circle cx="15" cy="14" r=".6" fill="currentColor"/>',
    navigation:'<polygon points="3 11 22 2 13 21 11 13 3 11" fill="currentColor" stroke="none"/>',
    locate:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7.5"/>',
    refresh:'<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 3v4h-4"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    footprints:'<ellipse cx="8" cy="7" rx="2.6" ry="3.6" transform="rotate(-12 8 7)"/><ellipse cx="16.5" cy="15" rx="2.6" ry="3.6" transform="rotate(-12 16.5 15)"/><circle cx="6.5" cy="14.5" r="1.4"/><circle cx="15" cy="21" r="1.4"/>',
    pin:'<path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    alert:'<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>',
    chevron:'<path d="m6 9 6 6 6-6"/>',
    tram:'<path d="M12 2v3M7 5h10"/><rect x="5" y="5" width="14" height="12" rx="2"/><path d="M5 11h14M8 21l1.5-4M16 21l-1.5-4"/><circle cx="9" cy="14" r=".6" fill="currentColor"/><circle cx="15" cy="14" r=".6" fill="currentColor"/>',
    star:'<polygon points="12 2.5 14.9 8.6 21.5 9.5 16.7 14.1 17.9 20.7 12 17.5 6.1 20.7 7.3 14.1 2.5 9.5 9.1 8.6" />',
    thumbtack:'<path d="M9 3h6v6l3.5 3.5a1 1 0 0 1-.7 1.5H13v6l-1 1.5L11 20v-6H6.2a1 1 0 0 1-.7-1.5L9 9z"/>',
    list:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r=".8" fill="currentColor"/><circle cx="4" cy="12" r=".8" fill="currentColor"/><circle cx="4" cy="18" r=".8" fill="currentColor"/>',
    map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>'
  };
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||"")+'</svg>';
}
function esc(s){
  return String(s==null?"":s).replace(/[&<>"']/g,function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}
function fmtDistance(m){ return m<1000 ? m+" m" : (m/1000).toFixed(1)+" km"; }
function fmtClock(iso){
  return new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Hong_Kong",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(iso));
}
function minutesUntil(iso,nowMs){ return Math.round((Date.parse(iso)-nowMs)/60000); }
/* ---------- data layer (ported from the in-Muse version's server) ---------- */
var CATALOGUE_URL = "https://data.hkbus.app/routeFareList.min.json";
var FERRY_GEOJSON_URL = "https://static.data.gov.hk/td/routes-fares-geojson/JSON_FERRY.json";
var TRAM_GEOJSON_URL = "https://static.data.gov.hk/td/routes-fares-geojson/JSON_TRAM.json";
var CATALOGUE_TTL_MS = 24*60*60*1000;
var MAX_LAND_CARDS = 30, MAX_FERRY_CARDS = 8, NEAREST_FERRY_FALLBACK = 3, MAX_TRAM_CARDS = 10;
var CO_MODE = {kmb:"bus",ctb:"bus",nlb:"bus",gmb:"minibus",sunferry:"ferry",
  fortuneferry:"ferry",hkkf:"ferry",ferrytd:"ferry",mtr:"mtr",lightRail:"mtr",tram:"tram"};

function fetchJson(url,timeoutMs){
  timeoutMs = timeoutMs || 7000;
  var ctrl = ("AbortController" in window) ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function(){ctrl.abort();},timeoutMs) : null;
  return fetch(url, ctrl ? {signal:ctrl.signal} : {}).then(function(res){
    if(timer) clearTimeout(timer);
    if(!res.ok) throw new Error("HTTP "+res.status);
    return res.text();
  }).then(function(text){
    return JSON.parse(text.replace(/^\uFEFF/,""));
  },function(err){ if(timer) clearTimeout(timer); throw err; });
}
function asRecord(v){ return (v && typeof v==="object" && !Array.isArray(v)) ? v : {}; }
function asArray(v){ return Array.isArray(v) ? v : []; }
function asString(v){ return typeof v==="string" ? v : (v==null ? "" : String(v)); }
function haversineM(lat1,lng1,lat2,lng2){
  var R=6371000, dLat=(lat2-lat1)*Math.PI/180, dLng=(lng2-lng1)*Math.PI/180;
  var a=Math.sin(dLat/2)*Math.sin(dLat/2)+
    Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)*Math.sin(dLng/2);
  return 2*R*Math.asin(Math.sqrt(a));
}
function walkMinutes(distanceM){ return Math.max(1,Math.round(distanceM*1.3/80)); }
function pool(items,limit,fn){
  var i=0, workers=[];
  function worker(){
    if(i>=items.length) return Promise.resolve();
    var item=items[i]; i+=1;
    return Promise.resolve(fn(item)).then(worker,worker);
  }
  for(var w=0;w<Math.min(limit,items.length);w++) workers.push(worker());
  return Promise.all(workers);
}
function hkParts(d){
  var fmt=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Hong_Kong",year:"numeric",month:"2-digit",
    day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",weekday:"short"});
  var parts={}, list=fmt.formatToParts(d);
  for(var i=0;i<list.length;i++) parts[list[i].type]=list[i].value;
  var wdMap={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
  return {y:Number(parts.year||1970),m:Number(parts.month||1),day:Number(parts.day||1),
    hh:Number(parts.hour||0)%24,mm:Number(parts.minute||0),weekday:wdMap[parts.weekday||"Sun"]||0};
}
function hkIso(y,m,day,minutes){
  var base=Date.UTC(y,m-1,day)+minutes*60000, d=new Date(base);
  function pad(n){return String(n).padStart(2,"0");}
  return d.getUTCFullYear()+"-"+pad(d.getUTCMonth()+1)+"-"+pad(d.getUTCDate())+
    "T"+pad(d.getUTCHours())+":"+pad(d.getUTCMinutes())+":00+08:00";
}
function nextScheduled(cat,freq,now,count){
  var out=[], offsets=[-1,0,1];
  offsets.forEach(function(offset){
    var p=hkParts(new Date(now.getTime()+offset*86400000));
    var ymd=""+p.y+String(p.m).padStart(2,"0")+String(p.day).padStart(2,"0");
    var idx = cat.holidays.indexOf(ymd)>=0 ? 0 : p.weekday;
    var times={};
    Object.keys(freq).forEach(function(dayId){
      var map=cat.serviceDayMap[dayId];
      if(!map || map[idx]!=="1") return;
      Object.keys(freq[dayId]).forEach(function(hhmm){ times[hhmm]=true; });
    });
    Object.keys(times).forEach(function(hhmm){
      var n=Number(hhmm); if(!isFinite(n)) return;
      var minutes=Math.floor(n/100)*60+(n%100);
      var iso=hkIso(p.y,p.m,p.day,minutes), t=Date.parse(iso);
      if(t>=now.getTime()-60000) out.push({t:t,iso:iso});
    });
  });
  out.sort(function(a,b){return a.t-b.t;});
  return out.slice(0,count).map(function(o){return o.iso;});
}
/* Compact timetable summary: {serviceDayId:[firstOriginMin,lastOriginMin]}.
   freq windows are {startHHMM:[endHHMM,headwaySec]}; minutes may exceed
   1440 for after-midnight last departures. */
function hhmmToMin(hhmm){
  var n=Number(hhmm); if(!isFinite(n)) return null;
  return Math.floor(n/100)*60+(n%100);
}
function freqSummaryOf(freq){
  if(!freq||typeof freq!=="object") return null;
  var summary=null;
  Object.keys(freq).forEach(function(dayId){
    var windows=asRecord(freq[dayId]), first=null, last=null;
    Object.keys(windows).forEach(function(start){
      var s=hhmmToMin(start), win=asArray(windows[start]);
      var e=win.length?hhmmToMin(win[0]):null;
      if(s!==null) first=first===null?s:Math.min(first,s);
      if(e!==null) last=last===null?e:Math.max(last,e);
    });
    if(first!==null&&last!==null){ summary=summary||{}; summary[dayId]=[first,last]; }
  });
  return summary;
}
function fmtMinOfDay(min){
  var m=((Math.round(min)%1440)+1440)%1440;
  function pad(n){return String(n).padStart(2,"0");}
  return pad(Math.floor(m/60))+":"+pad(m%60);
}
/* Today's first/last origin departures from the timetable summary, plus
   the next service day's first departure. Returns null without data. */
function serviceInfo(cat,summary,now){
  if(!summary) return null;
  function dayRange(offset){
    var p=hkParts(new Date(now.getTime()+offset*86400000));
    var ymd=""+p.y+String(p.m).padStart(2,"0")+String(p.day).padStart(2,"0");
    var idx=cat.holidays.indexOf(ymd)>=0?0:p.weekday;
    var first=null,last=null;
    Object.keys(summary).forEach(function(dayId){
      var map=cat.serviceDayMap[dayId];
      if(!map||map[idx]!=="1") return;
      first=first===null?summary[dayId][0]:Math.min(first,summary[dayId][0]);
      last=last===null?summary[dayId][1]:Math.max(last,summary[dayId][1]);
    });
    return (first===null)?null:{first:first,last:last};
  }
  var p=hkParts(now), nowMin=p.hh*60+p.mm;
  var today=dayRange(0), yesterday=dayRange(-1);
  /* After-midnight tail of yesterday's service (last departure >24:00). */
  if(yesterday&&yesterday.last>1440&&nowMin+1440<=yesterday.last){
    return {firstMin:yesterday.first-1440,lastMin:yesterday.last-1440,
      nextFirstMin:today?today.first:null,ended:false,nowMin:nowMin};
  }
  var nextFirst=null;
  for(var offset=1;offset<=7&&nextFirst===null;offset++){
    var range=dayRange(offset);
    if(range) nextFirst=range.first;
  }
  if(!today)
    return {firstMin:null,lastMin:null,nextFirstMin:nextFirst,ended:true,nowMin:nowMin};
  return {firstMin:today.first,lastMin:today.last,nextFirstMin:nextFirst,
    ended:nowMin>today.last,nowMin:nowMin};
}

function buildCatalogue(rawCat,rawFerry,rawTram){
  var root=asRecord(rawCat), routeList=asRecord(root.routeList),
      stopList=asRecord(root.stopList), stopMap=asRecord(root.stopMap);
  var serviceDayMap={};
  Object.keys(asRecord(root.serviceDayMap)).forEach(function(k){
    serviceDayMap[k]=asArray(root.serviceDayMap[k]).map(asString);
  });
  var holidays=asArray(root.holidays).map(asString);
  var canonical={};
  Object.keys(stopMap).forEach(function(canonId){
    asArray(stopMap[canonId]).forEach(function(pair){
      var p=asArray(pair).map(asString);
      if(p[0]&&p[1]) canonical[p[0]+":"+p[1]]=canonId;
    });
  });
  var cards={}, cardOrder=[];
  function ensureCard(cardId,fallbackStopId){
    if(cards[cardId]) return cards[cardId];
    var info=(asRecord(stopList[cardId]).location||asRecord(stopList[cardId]).name)
      ? asRecord(stopList[cardId]) : asRecord(stopList[fallbackStopId]);
    var loc=asRecord(info.location), name=asRecord(info.name);
    var lat=Number(loc.lat), lng=Number(loc.lng);
    if(!isFinite(lat)||!isFinite(lng)) return null;
    var card={id:cardId,zh:asString(name.zh),en:asString(name.en),lat:lat,lng:lng,coStops:[],modes:[]};
    cards[cardId]=card; cardOrder.push(card);
    return card;
  }
  var routes=[], tramStopNames={};
  Object.keys(routeList).forEach(function(key){
    var r=asRecord(routeList[key]);
    var cos=asArray(r.co).map(asString), stopsByCo=asRecord(r.stops),
        boundByCo=asRecord(r.bound), dest=asRecord(r.dest);
    cos.forEach(function(co){
      var mode=CO_MODE[co]; if(!mode) return;
      var stops=asArray(stopsByCo[co]).map(asString).filter(Boolean);
      if(stops.length===0) return;
      var route={route:asString(r.route),routeEn:asString(r.route),co:co,mode:mode,
        destZh:asString(dest.zh),destEn:asString(dest.en),bound:asString(boundByCo[co]),
        gtfsId:asString(r.gtfsId),nlbId:asString(r.nlbId),stops:stops};
      /* fares[seq-1] = adult fare boarding at that stop (strings). */
      var fares=asArray(r.fares).map(function(f){
        var n=Number(f); return isFinite(n)&&n>0?n:null;
      });
      if(fares.some(function(f){return f!==null;})) route.fares=fares;
      var summary=freqSummaryOf(r.freq);
      if(summary) route.freqSummary=summary;
      if(mode==="ferry" && r.freq && typeof r.freq==="object") route.freq=r.freq;
      routes.push(route);
      stops.forEach(function(stopId){
        var cardId=(co==="mtr"||co==="lightRail") ? co+":"+stopId
          : (canonical[co+":"+stopId]||stopId);
        var card=ensureCard(cardId,stopId); if(!card) return;
        if(!card.coStops.some(function(cs){return cs[0]===co&&cs[1]===stopId;}))
          card.coStops.push([co,stopId]);
        if(card.modes.indexOf(mode)<0) card.modes.push(mode);
      });
    });
  });
  if(rawFerry){
    var features=asArray(asRecord(rawFerry).features);
    var pierCard={};
    cardOrder.forEach(function(card){
      card.coStops.forEach(function(cs){ if(CO_MODE[cs[0]]==="ferry") pierCard[cs[1]]=card; });
    });
    var ferryDests={}, cardByCoStop={};
    cardOrder.forEach(function(card){
      card.coStops.forEach(function(cs){ cardByCoStop[cs[0]+":"+cs[1]]=card.id; });
    });
    routes.forEach(function(route){
      if(route.mode!=="ferry") return;
      route.stops.forEach(function(stopId){
        var cardId=cardByCoStop[route.co+":"+stopId]; if(!cardId) return;
        (ferryDests[cardId]=ferryDests[cardId]||[]).push(route.destZh);
      });
    });
    var seenTd={}, maxStopSeq={};
    features.forEach(function(f){
      var props=asRecord(asRecord(f).properties);
      var k=asString(props.routeId)+"|"+asString(props.routeSeq)+"|"+asString(props.specialType);
      var seq=Number(props.stopSeq);
      if(isFinite(seq)) maxStopSeq[k]=Math.max(maxStopSeq[k]||0,seq);
    });
    features.forEach(function(f){
      var feat=asRecord(f), props=asRecord(feat.properties);
      var coords=asArray(asRecord(feat.geometry).coordinates);
      var lng=Number(coords[0]), lat=Number(coords[1]), stopId=asString(props.stopId);
      if(!stopId||!isFinite(lat)||!isFinite(lng)) return;
      var dirKey=asString(props.routeId)+"|"+asString(props.routeSeq)+"|"+asString(props.specialType);
      var maxSeq=maxStopSeq[dirKey]||0;
      if(Number(props.stopSeq)>=maxSeq && maxSeq>1) return;
      var card=pierCard[stopId];
      if(!card){
        card={id:"td:"+stopId,zh:asString(props.stopNameC),en:asString(props.stopNameE),
          lat:lat,lng:lng,coStops:[],modes:["ferry"]};
        cards[card.id]=card; cardOrder.push(card); pierCard[stopId]=card;
      }
      if(!card.coStops.some(function(cs){return cs[0]==="ferrytd"&&cs[1]===stopId;}))
        card.coStops.push(["ferrytd",stopId]);
      if(card.modes.indexOf("ferry")<0) card.modes.push("ferry");
      var routeSeq=Number(props.routeSeq);
      var destZh=asString(routeSeq===1?props.locEndNameC:props.locStartNameC);
      var destEn=asString(routeSeq===1?props.locEndNameE:props.locStartNameE);
      var labelZh=asString(props.routeNameC);
      var key=card.id+"|"+labelZh+"|"+destZh;
      if(seenTd[key]) return; seenTd[key]=true;
      var existing=ferryDests[card.id]||[];
      function norm(s){return s.replace(/[\s()（）]/g,"");}
      var dup=existing.some(function(d){
        return d && (norm(d)===norm(destZh)||norm(labelZh).indexOf(norm(d))>=0||norm(destZh).indexOf(norm(d))>=0);
      });
      if(dup) return;
      routes.push({route:labelZh,routeEn:asString(props.routeNameE),co:"ferrytd",mode:"ferry",
        destZh:destZh,destEn:destEn,bound:"",gtfsId:"",nlbId:"",stops:[stopId],
        hrefZh:asString(props.hyperlinkC),hrefEn:asString(props.hyperlinkE)});
    });
  }
  if(rawTram){
    /* Tram: 6 routes x 2 directions, flat fare, NO live ETA feed. */
    function stripFareNoteZh(s){ return s.replace(/持有樂悠卡.*$/,"").trim(); }
    function stripFareNoteEn(s){ return s.replace(/\s*\$2 for JoyYou.*$/i,"").trim(); }
    var tramGroups={};
    asArray(asRecord(rawTram).features).forEach(function(f){
      var feat=asRecord(f), props=asRecord(feat.properties);
      var coords=asArray(asRecord(feat.geometry).coordinates);
      var lng=Number(coords[0]), lat=Number(coords[1]);
      var stopId=asString(props.stopId);
      if(!stopId||!isFinite(lat)||!isFinite(lng)) return;
      var key=asString(props.routeId)+"|"+asString(props.routeSeq);
      (tramGroups[key]=tramGroups[key]||[]).push({props:props,lat:lat,lng:lng,
        stopKey:"tramStop:"+stopId,seq:Number(props.stopSeq)||0});
    });
    Object.keys(tramGroups).forEach(function(key){
      var stops=tramGroups[key].sort(function(a,b){return a.seq-b.seq;});
      if(stops.length<2) return;
      var first=stops[0].props, routeSeq=Number(first.routeSeq);
      var destZh=stripFareNoteZh(asString(routeSeq===1?first.locEndNameC:first.locStartNameC));
      var destEn=stripFareNoteEn(asString(routeSeq===1?first.locEndNameE:first.locStartNameE));
      var fare=Number(first.fullFare);
      routes.push({route:asString(first.routeNameC),routeEn:asString(first.routeNameE),
        co:"tram",mode:"tram",destZh:destZh,destEn:destEn,bound:String(routeSeq),
        gtfsId:"",nlbId:"",stops:stops.map(function(s){return s.stopKey;}),
        fareFlat:isFinite(fare)&&fare>0?fare:null,
        hrefZh:asString(first.hyperlinkC),hrefEn:asString(first.hyperlinkE)});
      stops.forEach(function(s){
        tramStopNames[s.stopKey]={zh:asString(s.props.stopNameC),en:asString(s.props.stopNameE)};
        var cardId="tram:"+s.stopKey;
        var card=cards[cardId];
        if(!card){
          card={id:cardId,zh:asString(s.props.stopNameC),en:asString(s.props.stopNameE),
            lat:s.lat,lng:s.lng,coStops:[],modes:["tram"]};
          cards[cardId]=card; cardOrder.push(card);
        }
        if(!card.coStops.some(function(cs){return cs[0]==="tram"&&cs[1]===s.stopKey;}))
          card.coStops.push(["tram",s.stopKey]);
      });
    });
  }
  var byName={};
  cardOrder.forEach(function(card){
    if(card.coStops.length===0) return;
    var key=card.modes.indexOf("ferry")>=0 ? "__ferry__"
      : card.modes.indexOf("mtr")>=0 ? "__mtr__"+card.zh.replace(/[\s,，、()（）]/g,"")
      : card.zh.replace(/[\s,，、()（）]/g,"");
    (byName[key]=byName[key]||[]).push(card);
  });
  var mergedCards=[];
  Object.keys(byName).forEach(function(key){
    var clusters=[];
    var sorted=byName[key].slice().sort(function(a,b){return b.coStops.length-a.coStops.length;});
    sorted.forEach(function(card){
      var isFerry=card.modes.indexOf("ferry")>=0;
      var target=null;
      for(var i=0;i<clusters.length;i++){
        var c=clusters[i];
        if((c.modes.indexOf("ferry")>=0)===isFerry &&
           (c.modes.indexOf("mtr")>=0)===(card.modes.indexOf("mtr")>=0) &&
           haversineM(c.lat,c.lng,card.lat,card.lng)<=(isFerry?40:25)){ target=c; break; }
      }
      if(!target){
        clusters.push({id:card.id,zh:card.zh,en:card.en,lat:card.lat,lng:card.lng,
          coStops:card.coStops.slice(),modes:card.modes.slice()});
      }else{
        card.coStops.forEach(function(cs){
          if(!target.coStops.some(function(x){return x[0]===cs[0]&&x[1]===cs[1];}))
            target.coStops.push(cs);
        });
        card.modes.forEach(function(m){ if(target.modes.indexOf(m)<0) target.modes.push(m); });
      }
    });
    mergedCards=mergedCards.concat(clusters);
  });
  var stopNames={};
  Object.keys(stopList).forEach(function(stopId){
    var name=asRecord(asRecord(stopList[stopId]).name);
    if(name.zh||name.en) stopNames[stopId]={zh:asString(name.zh),en:asString(name.en)};
  });
  Object.keys(tramStopNames).forEach(function(k){ stopNames[k]=tramStopNames[k]; });
  return {fetchedAt:new Date().toISOString(),holidays:holidays,serviceDayMap:serviceDayMap,
    cards:mergedCards,routes:routes,stopNames:stopNames};
}

/* Catalogue cache in IndexedDB (24h TTL); any failure just refetches. */
function idbGet(){
  return new Promise(function(resolve){
    try{
      var req=indexedDB.open("hk-transport-public",1);
      req.onupgradeneeded=function(){ req.result.createObjectStore("kv"); };
      req.onerror=function(){ resolve(null); };
      req.onsuccess=function(){
        try{
          var tx=req.result.transaction("kv","readonly");
          var get=tx.objectStore("kv").get("catalogue-v3");
          get.onsuccess=function(){ resolve(get.result||null); };
          get.onerror=function(){ resolve(null); };
        }catch(e){ resolve(null); }
      };
    }catch(e){ resolve(null); }
  });
}
function idbPut(value){
  try{
    var req=indexedDB.open("hk-transport-public",1);
    req.onupgradeneeded=function(){ req.result.createObjectStore("kv"); };
    req.onsuccess=function(){
      try{
        var tx=req.result.transaction("kv","readwrite");
        tx.objectStore("kv").put(value,"catalogue-v3");
      }catch(e){}
    };
  }catch(e){}
}
var cataloguePromise=null, catalogueStale=false;
function loadCatalogue(){
  if(cataloguePromise) return cataloguePromise;
  cataloguePromise=idbGet().then(function(cached){
    if(cached && cached.cat && Date.now()-cached.savedAt<CATALOGUE_TTL_MS){
      return cached.cat;
    }
    return Promise.all([
      fetchJson(CATALOGUE_URL,30000),
      fetchJson(FERRY_GEOJSON_URL,20000).catch(function(){return null;}),
      fetchJson(TRAM_GEOJSON_URL,20000).catch(function(){return null;})
    ]).then(function(parts){
      var cat=buildCatalogue(parts[0],parts[1],parts[2]);
      idbPut({savedAt:Date.now(),cat:cat});
      return cat;
    }).catch(function(err){
      if(cached && cached.cat){ catalogueStale=true; return cached.cat; }
      cataloguePromise=null;
      throw err;
    });
  });
  return cataloguePromise;
}
var HKKF_ROUTE_ID={KF1:1,KF2:2,KF3:3,KF4:4};

function searchNearby(cat,lat,lng,radiusM,favCardIds){
  favCardIds=favCardIds||[];
  var now=new Date();
  var withDist=cat.cards.map(function(card){
    return {card:card,distanceM:Math.round(haversineM(lat,lng,card.lat,card.lng))};
  }).sort(function(a,b){return a.distanceM-b.distanceM;});
  var land=withDist.filter(function(c){
    return c.distanceM<=radiusM && c.card.modes.some(function(m){return m==="bus"||m==="minibus";});
  }).slice(0,MAX_LAND_CARDS);
  var ferry=withDist.filter(function(c){
    return c.distanceM<=radiusM && c.card.modes.indexOf("ferry")>=0;
  }).slice(0,MAX_FERRY_CARDS);
  if(ferry.length===0)
    ferry=withDist.filter(function(c){return c.card.modes.indexOf("ferry")>=0;})
      .slice(0,NEAREST_FERRY_FALLBACK);
  var mtrCards=withDist.filter(function(c){
    return c.distanceM<=radiusM && c.card.modes.indexOf("mtr")>=0;
  }).slice(0,6);
  if(mtrCards.length===0)
    mtrCards=withDist.filter(function(c){return c.card.modes.indexOf("mtr")>=0;}).slice(0,2);
  var tramCards=withDist.filter(function(c){
    return c.distanceM<=radiusM && c.card.modes.indexOf("tram")>=0;
  }).slice(0,MAX_TRAM_CARDS);
  var selectedMap={};
  land.concat(ferry,mtrCards,tramCards).forEach(function(c){ selectedMap[c.card.id]=c; });
  /* Favourite stops/routes are always included, even outside the radius,
     so their live ETAs show in the pinned section. */
  if(favCardIds.length){
    var byId={};
    withDist.forEach(function(c){ byId[c.card.id]=c; });
    favCardIds.forEach(function(id){
      if(byId[id]&&!selectedMap[id]) selectedMap[id]=byId[id];
    });
  }
  var selected=Object.keys(selectedMap).map(function(k){return selectedMap[k];})
    .sort(function(a,b){return a.distanceM-b.distanceM;});

  var cardByCoStop={};
  cat.cards.forEach(function(card){
    card.coStops.forEach(function(cs){ cardByCoStop[cs[0]+":"+cs[1]]=card.id; });
  });
  var serving={};
  cat.routes.forEach(function(route){
    route.stops.forEach(function(stopId,i){
      var cardId=cardByCoStop[route.co+":"+stopId];
      if(!cardId || !selectedMap[cardId]) return;
      (serving[cardId]=serving[cardId]||[]).push({route:route,seq:i+1,coStopId:stopId});
    });
  });

  var rowsByCard={};
  function rowFor(cardId,s){
    var map=rowsByCard[cardId]||(rowsByCard[cardId]={});
    var key=s.route.co+"|"+s.route.route+"|"+s.route.destZh;
    var row=map[key];
    if(!row){
      var fare=(s.route.fareFlat!=null)?s.route.fareFlat
        :(s.route.fares?s.route.fares[s.seq-1]:null);
      row={route:s.route.route,routeEn:s.route.routeEn,co:s.route.co,mode:s.route.mode,
        destZh:s.route.destZh,destEn:s.route.destEn,etas:[],noData:true,
        hrefZh:s.route.hrefZh||"",hrefEn:s.route.hrefEn||"",
        stops:s.route.stops||[],coStopId:s.coStopId,seq:s.seq,
        fare:(fare!=null&&isFinite(fare))?fare:null,
        freqSummary:s.route.freqSummary||null,
        gtfsIds:{},bounds:{},seqByGtfs:{}};
      map[key]=row;
    }
    if(s.route.gtfsId){ row.gtfsIds[s.route.gtfsId]=true; row.seqByGtfs[s.route.gtfsId]=s.seq; }
    if(s.route.bound) row.bounds[s.route.bound]=true;
    return row;
  }
  Object.keys(serving).forEach(function(cardId){
    var list=serving[cardId];
    function norm(s){return s.replace(/[\s()（）渡輪碼頭]/g,"");}
    var operatorFerry=list.filter(function(s){return s.route.mode==="ferry"&&s.route.co!=="ferrytd";});
    list.forEach(function(s){
      if(s.route.co==="ferrytd" && operatorFerry.length>0){
        var dup=operatorFerry.some(function(o){
          return norm(o.route.destZh) &&
            (norm(s.route.destZh).indexOf(norm(o.route.destZh))>=0 ||
             norm(o.route.destZh).indexOf(norm(s.route.destZh))>=0 ||
             norm(s.route.route).indexOf(norm(o.route.destZh))>=0);
        });
        if(dup) return;
      }
      if((s.route.co==="mtr"||s.route.co==="lightRail"||s.route.co==="tram") &&
         s.seq>=s.route.stops.length) return;
      rowFor(cardId,s);
    });
  });

  var failures={};
  function pushEta(row,eta){
    if(Date.parse(eta.time)<now.getTime()-120000) return;
    row.etas.push(eta); row.noData=false;
  }
  function rowsList(cardId){
    var map=rowsByCard[cardId]||{};
    return Object.keys(map).map(function(k){return map[k];});
  }

  var tasks=[], nlbCalls=0;
  selected.forEach(function(sel){
    var card=sel.card, list=serving[card.id]||[];
    var coStops={};
    card.coStops.forEach(function(cs){ (coStops[cs[0]]=coStops[cs[0]]||[]).push(cs[1]); });

    (coStops.kmb||[]).forEach(function(stopId){
      tasks.push(function(){
        return fetchJson("https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/"+stopId)
        .then(function(json){
          asArray(asRecord(json).data).forEach(function(item){
            var d=asRecord(item), eta=asString(d.eta); if(!eta) return;
            var routeNo=asString(d.route), destZh=asString(d.dest_tc);
            var map=rowsByCard[card.id]||{};
            var row=map["kmb|"+routeNo+"|"+destZh] ||
              rowsList(card.id).filter(function(r){return r.co==="kmb"&&r.route===routeNo;})[0];
            if(!row) return;
            var scheduled=/原定|Scheduled/i.test(asString(d.rmk_tc)+" "+asString(d.rmk_en));
            pushEta(row,{time:eta,kind:scheduled?"scheduled":"live",boardable:true,
              remarkZh:asString(d.rmk_tc),remarkEn:asString(d.rmk_en)});
          });
        }).catch(function(){ failures.kmb=true; });
      });
    });

    (coStops.ctb||[]).forEach(function(stopId){
      tasks.push(function(){
        return fetchJson("https://rt.data.gov.hk/v1/transport/batch/stop-eta/CTB/"+stopId)
        .then(function(json){
          asArray(asRecord(json).data).forEach(function(item){
            var d=asRecord(item), eta=asString(d.eta); if(!eta) return;
            var routeNo=asString(d.route), dir=asString(d.dir);
            var row=rowsList(card.id).filter(function(r){
                return r.co==="ctb"&&r.route===routeNo&&r.bounds[dir];})[0] ||
              rowsList(card.id).filter(function(r){return r.co==="ctb"&&r.route===routeNo;})[0];
            if(!row) return;
            var noGps=(d.noGPS===1||d.noGPS===true);
            pushEta(row,{time:eta,kind:noGps?"scheduled":"live",boardable:true,
              remarkZh:noGps?"預定班次":"",remarkEn:noGps?"Scheduled":""});
          });
        }).catch(function(){ failures.ctb=true; });
      });
    });

    (coStops.gmb||[]).forEach(function(stopId){
      tasks.push(function(){
        return fetchJson("https://data.etagmb.gov.hk/eta/stop/"+stopId)
        .then(function(json){
          asArray(asRecord(json).data).forEach(function(item){
            var d=asRecord(item), routeId=asString(d.route_id), stopSeq=Number(d.stop_seq);
            var row=rowsList(card.id).filter(function(r){
                return r.co==="gmb"&&r.seqByGtfs[routeId]===stopSeq;})[0] ||
              rowsList(card.id).filter(function(r){return r.co==="gmb"&&r.gtfsIds[routeId];})[0];
            if(!row) return;
            asArray(d.eta).forEach(function(e){
              var ed=asRecord(e), ts=asString(ed.timestamp); if(!ts) return;
              var scheduled=/未開出|Scheduled/i.test(asString(ed.remarks_tc)+" "+asString(ed.remarks_en));
              pushEta(row,{time:ts,kind:scheduled?"scheduled":"live",boardable:true,
                remarkZh:asString(ed.remarks_tc),remarkEn:asString(ed.remarks_en)});
            });
          });
        }).catch(function(){ failures.gmb=true; });
      });
    });

    list.forEach(function(s){
      if(s.route.co==="nlb" && s.route.nlbId && nlbCalls<16){
        nlbCalls+=1;
        var nlbRow=rowFor(card.id,s);
        tasks.push(function(){
          return fetchJson("https://rt.data.gov.hk/v2/transport/nlb/stop.php?action=estimatedArrivals&routeId="+
            s.route.nlbId+"&stopId="+s.coStopId+"&language=zh")
          .then(function(json){
            asArray(asRecord(json).estimatedArrivals).forEach(function(item){
              var d=asRecord(item);
              var t=asString(d.estimatedArrivalTime).replace(" ","T"); if(!t) return;
              var noGps=Number(d.noGPS)===1;
              pushEta(nlbRow,{time:t+"+08:00",kind:noGps?"scheduled":"live",boardable:true,
                remarkZh:noGps?"預定班次":"",remarkEn:noGps?"Scheduled":""});
            });
          }).catch(function(){ failures.nlb=true; });
        });
      }
      if(s.route.mode==="ferry" && s.route.co!=="ferrytd"){
        var row=rowFor(card.id,s);
        if(s.seq===1 && s.route.freq){
          nextScheduled(cat,s.route.freq,now,3).forEach(function(iso){
            pushEta(row,{time:iso,kind:"scheduled",boardable:true,
              remarkZh:"班次時間",remarkEn:"Scheduled departure"});
          });
        }
        var isDest=(s.seq===s.route.stops.length && s.route.stops.length>1);
        if(isDest && s.route.co==="sunferry"){
          var code=s.route.route;
          tasks.push(function(){
            return fetchJson("https://www.sunferry.com.hk/eta/?route="+encodeURIComponent(code),9000)
            .then(function(json){
              asArray(asRecord(json).data).forEach(function(item){
                var d=asRecord(item), eta=asString(d.eta);
                var m=/^(\d{1,2}):(\d{2})$/.exec(eta); if(!m) return;
                var p=hkParts(now);
                var iso=hkIso(p.y,p.m,p.day,Number(m[1])*60+Number(m[2]));
                if(Date.parse(iso)<now.getTime()-3600000){
                  var t2=hkParts(new Date(now.getTime()+86400000));
                  iso=hkIso(t2.y,t2.m,t2.day,Number(m[1])*60+Number(m[2]));
                }
                pushEta(row,{time:iso,kind:"live",boardable:false,
                  remarkZh:"船隻預計抵達",remarkEn:"Vessel arriving"});
              });
            }).catch(function(){ failures.sunferry=true; });
          });
        }
        if(isDest && s.route.co==="hkkf"){
          var routeId=HKKF_ROUTE_ID[s.route.route];
          var outbound=!/中環|坪洲/.test(s.route.destZh) ||
            (s.route.route==="KF4" && /喜靈洲/.test(s.route.destZh));
          if(routeId){
            tasks.push(function(){
              return fetchJson("https://www.hkkfeta.com/opendata/eta/"+routeId+"/"+
                (outbound?"outbound":"inbound"),9000)
              .then(function(json){
                asArray(asRecord(json).data).forEach(function(item){
                  var d=asRecord(item), eta=asString(d.ETA); if(!eta) return;
                  pushEta(row,{time:eta,kind:"live",boardable:false,
                    remarkZh:"船隻預計抵達",remarkEn:"Vessel arriving"});
                });
              }).catch(function(){ failures.hkkf=true; });
            });
          }
        }
      }
    });
  });

  var stationNames={};
  cat.cards.forEach(function(card){
    card.coStops.forEach(function(cs){
      if(cs[0]==="mtr") stationNames[cs[1]]={zh:card.zh,en:card.en};
    });
  });
  selected.forEach(function(sel){
    var card=sel.card, list=serving[card.id]||[];
    if(!rowsByCard[card.id]) return;
    var lines={};
    list.forEach(function(s){
      if(s.route.co==="mtr" && !lines[s.route.route]) lines[s.route.route]=s;
    });
    Object.keys(lines).forEach(function(line){
      var sample=lines[line], sta=sample.coStopId;
      tasks.push(function(){
        return fetchJson("https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line="+
          line+"&sta="+sta+"&lang=TC")
        .then(function(json){
          var root=asRecord(json);
          var data=asRecord(asRecord(root.data)[line+"-"+sta]);
          var delayed=asString(root.isdelay)==="Y";
          ["UP","DOWN"].forEach(function(dir){
            asArray(data[dir]).forEach(function(item){
              var d=asRecord(item);
              var time=asString(d.time).replace(" ","T"), destCode=asString(d.dest);
              if(!time||!destCode||destCode===sta) return;
              var destName=stationNames[destCode];
              var destZh=destName?destName.zh:destCode;
              var map=rowsByCard[card.id]||{};
              var row=map["mtr|"+line+"|"+destZh];
              if(!row){
                var routeCopy={};
                Object.keys(sample.route).forEach(function(k){routeCopy[k]=sample.route[k];});
                routeCopy.destZh=destZh;
                routeCopy.destEn=destName?destName.en:destCode;
                row=rowFor(card.id,{route:routeCopy,seq:sample.seq,coStopId:sta});
              }
              var plat=asString(d.plat);
              pushEta(row,{time:time+"+08:00",kind:"live",boardable:true,
                remarkZh:(plat?"月台 "+plat:"")+(delayed?" · 班次延誤":""),
                remarkEn:(plat?"Platform "+plat:"")+(delayed?" · Delayed":"")});
            });
          });
        }).catch(function(){ failures.mtr=true; });
      });
    });
    card.coStops.filter(function(cs){return cs[0]==="lightRail";}).forEach(function(cs){
      var stopId=cs[1], stationId=stopId.replace(/^LR/,"");
      tasks.push(function(){
        return fetchJson("https://rt.data.gov.hk/v1/transport/mtr/lrt/getSchedule?station_id="+stationId)
        .then(function(json){
          asArray(asRecord(json).platform_list).forEach(function(platform){
            var p=asRecord(platform), plat=asString(p.platform_id);
            asArray(p.route_list).forEach(function(item){
              var d=asRecord(item);
              var routeNo=asString(d.route_no), destZh=asString(d.dest_ch), timeEn=asString(d.time_en);
              if(!routeNo||!destZh||destZh===card.zh) return;
              var minsMatch=/(\d+)\s*min/.exec(timeEn);
              var mins=minsMatch?Number(minsMatch[1]):(/arriv|depart/i.test(timeEn)?0:null);
              if(mins===null) return;
              var map=rowsByCard[card.id]||{};
              var row=map["lightRail|"+routeNo+"|"+destZh];
              if(!row){
                var sample=list.filter(function(s){
                  return s.route.co==="lightRail"&&s.route.route===routeNo;})[0];
                if(!sample) return;
                var routeCopy={};
                Object.keys(sample.route).forEach(function(k){routeCopy[k]=sample.route[k];});
                routeCopy.destZh=destZh; routeCopy.destEn=asString(d.dest_en);
                row=rowFor(card.id,{route:routeCopy,seq:sample.seq,coStopId:stopId});
              }
              pushEta(row,{time:new Date(now.getTime()+mins*60000).toISOString(),
                kind:"live",boardable:true,
                remarkZh:plat?"月台 "+plat:"",remarkEn:plat?"Platform "+plat:""});
            });
          });
        }).catch(function(){ failures.lightRail=true; });
      });
    });
  });

  return pool(tasks,8,function(t){return t();}).then(function(){
    var cards=selected.map(function(sel){
      var card=sel.card;
      var rows=rowsList(card.id).map(function(row){
        var etas=row.etas.slice()
          .sort(function(a,b){return Date.parse(a.time)-Date.parse(b.time);})
          .filter(function(e,i,arr){
            return i===0 || Date.parse(e.time)-Date.parse(arr[i-1].time)>30000;
          }).slice(0,3);
        var stopNames=cat.stopNames||{};
        var allStops=(row.stops||[]).map(function(stopId){
          var n=stopNames[stopId]||{};
          return {zh:n.zh||n.en||stopId,en:n.en||n.zh||stopId,
            current:stopId===row.coStopId};
        });
        return {route:row.route,routeEn:row.routeEn,co:row.co,mode:row.mode,
          destZh:row.destZh,destEn:row.destEn,noData:etas.length===0,
          hrefZh:row.hrefZh,hrefEn:row.hrefEn,etas:etas,allStops:allStops,
          fare:row.fare,service:serviceInfo(cat,row.freqSummary,now)};
      });
      rows.sort(function(a,b){
        var ea=a.etas.filter(function(e){return e.boardable;})[0];
        var eb=b.etas.filter(function(e){return e.boardable;})[0];
        if(ea&&eb) return Date.parse(ea.time)-Date.parse(eb.time);
        if(ea) return -1;
        if(eb) return 1;
        return a.route.localeCompare(b.route,"en",{numeric:true});
      });
      return {id:card.id,nameZh:card.zh,nameEn:card.en,lat:card.lat,lng:card.lng,
        distanceM:sel.distanceM,walkMin:walkMinutes(sel.distanceM),walkReal:false,
        beyondRadius:sel.distanceM>radiusM,
        isFavourite:favCardIds.indexOf(card.id)>=0,
        modes:card.modes,routes:rows};
    });
    return {asOf:now.toISOString(),catalogueStale:catalogueStale,
      failures:Object.keys(failures),cards:cards};
  });
}
/* ---------- UI ---------- */
function storageGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function storageSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }

function loadFavourites(){
  try{
    var parsed=JSON.parse(storageGet("hk-transport-favourites")||"null");
    if(parsed&&typeof parsed==="object")
      return {stops:asRecord(parsed.stops),routes:asRecord(parsed.routes)};
  }catch(e){}
  return {stops:{},routes:{}};
}
function saveFavourites(){
  storageSet("hk-transport-favourites",JSON.stringify(state.favourites));
}
/* Pinned stops: ordered card IDs, most recently pinned first. Pinning only
   reorders results the stop is already in — unlike favourites it never
   force-includes a stop outside the radius or filtered out. */
function loadPinnedStops(){
  try{
    var parsed=JSON.parse(storageGet("hk-transport-pinned-stops")||"null");
    if(Array.isArray(parsed)){
      var seen={}, out=[];
      parsed.forEach(function(id){
        if(typeof id==="string"&&id&&!seen[id]){ seen[id]=true; out.push(id); }
      });
      return out;
    }
  }catch(e){}
  return [];
}
function savePinnedStops(){
  storageSet("hk-transport-pinned-stops",JSON.stringify(state.pinnedStops));
}
var state={
  lang: (function(){ var shared=storageGet("dixonary-lang"); var resolved=(shared==="en"||shared==="zh") ? shared : (storageGet("hk-transport-lang")==="en" ? "en" : "zh"); storageSet("dixonary-lang",resolved); return resolved; })(),
  sort:"arrival", radiusM:800, modeFilter:"all",
  place:null, locateState:"locating", locateErrorCode:null, locatingPending:false,
  showPlacePanel:false,
  mapOpen:false, mapCenter:null, mapZoom:12, mapPick:null, mapStatus:"idle",
  expanded:{}, expandedRoutes:{}, nowMs:Date.now(),
  favourites:loadFavourites(), pinnedStops:loadPinnedStops(),
  vibrate:storageGet("hk-transport-vibrate")==="1",
  destQuery:"", viewMode:"list", showHelp:false,
  data:null, loading:false, loadingStops:false, error:false, fetching:false
};
function favCardIds(){
  var ids={};
  Object.keys(state.favourites.stops).forEach(function(id){ ids[id]=true; });
  Object.keys(state.favourites.routes).forEach(function(key){
    var fav=state.favourites.routes[key];
    if(fav&&fav.cardId) ids[fav.cardId]=true;
  });
  return Object.keys(ids);
}
function isFavStop(cardId){ return !!state.favourites.stops[cardId]; }
function isPinnedStop(cardId){ return state.pinnedStops.indexOf(cardId)>=0; }
function pinBtnHtml(cardId){
  var L=t(), active=isPinnedStop(cardId);
  return '<button type="button" class="pin-btn'+(active?" active":"")+
    '" data-action="pin-stop" data-key="'+esc(cardId)+'" aria-pressed="'+active+
    '" aria-label="'+esc(active?L.pinRemove:L.pinAdd)+'" title="'+
    esc(active?L.pinRemove:L.pinAdd)+'">'+
    '<span style="display:inline-flex">'+icon("thumbtack",16)+'</span></button>';
}
function isFavRoute(key){ return !!state.favourites.routes[key]; }
function starBtnHtml(action,key,active){
  var L=t();
  return '<button type="button" class="star-btn'+(active?" active":"")+'" data-action="'+action+
    '" data-key="'+esc(key)+'" aria-pressed="'+active+'" aria-label="'+
    esc(active?L.favRemove:L.favAdd)+'" title="'+esc(active?L.favRemove:L.favAdd)+'">'+
    '<span style="display:inline-flex">'+icon("star",18)+'</span></button>';
}
var searchSeq=0;

function t(){ return T[state.lang]; }
function soonestBoardable(routes){
  var best=null;
  routes.forEach(function(r){
    r.etas.forEach(function(e){
      if(!e.boardable) return;
      var ts=Date.parse(e.time);
      if(best===null||ts<best) best=ts;
    });
  });
  return best;
}
/* Destination match: a later stop on the route (after the current one)
   whose zh/en name contains the query. Returns match info or null. */
function destMatch(route,query){
  if(!query) return null;
  var q=query.trim().toLowerCase(); if(!q) return null;
  var stops=route.allStops||[], currentIdx=-1;
  for(var i=0;i<stops.length;i++) if(stops[i].current){ currentIdx=i; break; }
  for(var j=currentIdx+1;j<stops.length;j++){
    if(stops[j].zh.toLowerCase().indexOf(q)>=0||stops[j].en.toLowerCase().indexOf(q)>=0)
      return {zh:stops[j].zh,en:stops[j].en,stopsAway:j-currentIdx};
  }
  return null;
}
function visibleCards(){
  var all=(state.data&&state.data.cards)||[];
  var query=state.destQuery.trim();
  var filtered=all.map(function(card){
    var copy={}; Object.keys(card).forEach(function(k){copy[k]=card[k];});
    var routes = state.modeFilter==="all" ? card.routes
      : card.routes.filter(function(r){return r.mode===state.modeFilter;});
    if(query){
      routes=routes.map(function(route){
        var match=destMatch(route,query);
        if(!match) return null;
        var rc={}; Object.keys(route).forEach(function(k){rc[k]=route[k];});
        rc.destMatch=match;
        return rc;
      }).filter(Boolean);
    }
    copy.routes=routes;
    return copy;
  }).filter(function(card){return card.routes.length>0;});
  if(state.sort==="walk"){
    filtered.sort(function(a,b){return a.walkMin-b.walkMin||a.distanceM-b.distanceM;});
  }else{
    filtered.sort(function(a,b){
      var ta=soonestBoardable(a.routes), tb=soonestBoardable(b.routes);
      if(ta!==null&&tb!==null) return ta-tb;
      if(ta!==null) return -1;
      if(tb!==null) return 1;
      return a.distanceM-b.distanceM;
    });
  }
  /* Pinned stops first, in pin order (most recently pinned first),
     regardless of sort; the rest keep the sort above. Only stops already
     in the filtered results move — pinning never adds a stop. */
  if(state.pinnedStops.length>0){
    var pinOrder={};
    state.pinnedStops.forEach(function(id,i){ pinOrder[id]=i; });
    var pinned=filtered.filter(function(c){ return pinOrder[c.id]!==undefined; })
      .sort(function(a,b){ return pinOrder[a.id]-pinOrder[b.id]; });
    if(pinned.length>0)
      filtered=pinned.concat(filtered.filter(function(c){
        return pinOrder[c.id]===undefined; }));
  }
  return filtered;
}
function counts(){
  var all=(state.data&&state.data.cards)||[];
  function n(mode){ return all.filter(function(c){return c.modes.indexOf(mode)>=0;}).length; }
  return {bus:n("bus"),minibus:n("minibus"),ferry:n("ferry"),mtr:n("mtr"),tram:n("tram")};
}

function modeLabel(mode,operators){
  var L=t();
  if(mode==="bus") return L.bus;
  if(mode==="minibus") return L.minibus;
  if(mode==="ferry") return L.ferry;
  if(mode==="tram") return L.tram;
  return operators.indexOf("mtr")>=0 ? L.mtr : L.lightRail;
}
function routeKey(cardId,route){ return cardId+"|"+route.co+"|"+route.route+"|"+route.destZh; }
function allStopsHtml(route){
  var L=t(), lang=state.lang;
  if(!route.allStops||route.allStops.length===0) return "";
  var html='<div class="all-stops"><p class="all-stops-head">'+esc(L.allStops(route.allStops.length))+'</p><ol>';
  route.allStops.forEach(function(s,i){
    html+='<li'+(s.current?' class="current"':'')+'><span class="stop-seq">'+(i+1)+'</span>'+
      '<span class="stop-name">'+esc(lang==="zh"?s.zh:s.en)+'</span>'+
      (s.current?'<span class="here">'+esc(L.youAreHere)+'</span>':'')+'</li>';
  });
  return html+'</ol></div>';
}
/* Leave-in maths: first catchable boardable ETA minus walk time. If every
   shown ETA is sooner than the walk, leave now for the following one. */
function leaveInInfo(route,walkMin,nowMs){
  var boardable=route.etas.filter(function(e){return e.boardable;});
  if(boardable.length===0) return null;
  for(var i=0;i<boardable.length;i++){
    var mins=minutesUntil(boardable[i].time,nowMs);
    if(mins>=walkMin) return {leaveIn:mins-walkMin,etaTime:boardable[i].time};
  }
  var last=boardable[boardable.length-1];
  return {leaveIn:minutesUntil(last.time,nowMs)-walkMin,etaTime:last.time};
}
function isLastBus(route,nowMs){
  var svc=route.service;
  if(!svc||svc.lastMin===null) return false;
  var boardable=route.etas.filter(function(e){return e.boardable;});
  if(boardable.length===0) return false;
  if(svc.nowMin>svc.lastMin) return true;
  return boardable.length===1 && svc.lastMin-svc.nowMin<=60;
}
function serviceEndedNote(route){
  var L=t(), svc=route.service;
  if(!svc||!svc.ended||route.etas.length>0) return "";
  var first=svc.nextFirstMin!==null?svc.nextFirstMin:svc.firstMin;
  if(first===null||first===undefined) return "";
  return L.serviceEnded(fmtMinOfDay(first));
}
function routeLineHtml(route,card){
  var cardId=card.id;
  var L=t(), lang=state.lang;
  var dest = lang==="zh" ? (route.destZh||route.destEn) : (route.destEn||route.destZh);
  var line = route.co==="mtr" ? MTR_LINES[route.route] : null;
  var label = line ? (lang==="zh"?line.zh:line.en)
    : route.co==="tram" ? L.tram
    : (lang==="zh" ? route.route : (route.routeEn||route.route));
  var chipColor = line ? line.color
    : (route.co==="lightRail" ? "#009a44" : MODE_COLOR[route.mode]);
  var href = lang==="zh" ? route.hrefZh : route.hrefEn;
  var onlyArriving = route.etas.length>0 && route.etas.every(function(e){return !e.boardable;});
  var key=routeKey(cardId,route), open=!!state.expandedRoutes[key];
  var leave=leaveInInfo(route,card.walkMin,state.nowMs);
  var endedNote=serviceEndedNote(route);
  var html='<li class="route-row" data-action="route-stops" data-key="'+esc(key)+
    '" role="button" tabindex="0" aria-expanded="'+open+'" title="'+esc(L.tapForStops)+'">'+
    '<span class="route-chip" style="background-color:'+esc(chipColor)+'">'+esc(label)+'</span>'+
    '<div class="route-body"><p class="dest"><span class="dest-main">'+
    esc(onlyArriving ? L.arrivingHere : L.to+" "+dest)+
    '<span class="op">'+esc((OPERATORS[route.co]||{})[lang]||route.co)+'</span>'+
    (route.fare!=null?'<span class="fare">'+esc(L.fare(route.fare.toFixed(1)))+'</span>':"")+
    (isLastBus(route,state.nowMs)?'<span class="last-bus">'+esc(L.lastBus)+'</span>':"")+
    (route.destMatch?'<span class="dest-match">'+
      esc((lang==="zh"?route.destMatch.zh:route.destMatch.en)+" · "+
        L.stopsAway(route.destMatch.stopsAway))+'</span>':"")+
    (endedNote?'<span class="service-ended">'+esc(endedNote)+'</span>':"")+
    '<span class="stops-toggle">'+esc(open?L.hideStops:L.allStops((route.allStops||[]).length))+
    '<span style="display:inline-flex;'+(open?"transform:rotate(180deg)":"")+'">'+icon("chevron",13)+'</span></span>'+
    '</span><span class="route-actions">'+
    (leave?'<span class="leave-in'+(leave.leaveIn<=0?" now":"")+'">'+
      esc(leave.leaveIn<=0?L.leaveNow:L.leaveIn(leave.leaveIn))+'</span>':"")+
    starBtnHtml("fav-route",key,isFavRoute(key))+'</span></p>';
  if(route.etas.length===0){
    html+='<p class="nodata">'+esc(route.co==="tram"?L.tramNoLive:L.noData);
    if(href) html+=' <a href="'+esc(href)+'" target="_blank" rel="noreferrer">'+esc(L.details)+'</a>';
    html+='</p>';
  }else{
    html+='<p class="etas">';
    route.etas.forEach(function(eta,i){
      var mins=minutesUntil(eta.time,state.nowMs);
      var remark=lang==="zh"?eta.remarkZh:eta.remarkEn;
      var showRemark = remark && (!eta.boardable || route.co==="mtr" || route.co==="lightRail");
      html+='<span class="eta'+(i===0&&eta.boardable?" first":"")+'"'+
        (remark?' title="'+esc(remark)+'"':'')+'>'+
        esc(mins<=0?L.arriving:L.min(mins))+
        '<span class="clock">'+esc(fmtClock(eta.time))+'</span>'+
        '<span class="kind" style="color:'+(eta.kind==="live"?"var(--catch)":"var(--tight)")+'">'+
        esc(eta.kind==="live"?L.live:L.scheduled)+'</span>'+
        (showRemark?'<span class="remark">'+esc(remark)+'</span>':'')+
        '</span>';
    });
    html+='</p>';
  }
  if(open) html+=allStopsHtml(route);
  return html+'</div></li>';
}
function noDataGroupHtml(routes,card){
  var cardId=card.id;
  var L=t(), lang=state.lang;
  var chips="", items=[], openRoute=null, hasTram=false;
  routes.forEach(function(route){
    var line = route.co==="mtr" ? MTR_LINES[route.route] : null;
    var label = line ? (lang==="zh"?line.zh:line.en)
      : route.co==="tram" ? L.tram
      : (lang==="zh" ? route.route : (route.routeEn||route.route));
    var chipColor = line ? line.color
      : (route.co==="lightRail" ? "#009a44" : MODE_COLOR[route.mode]);
    var dest = lang==="zh" ? (route.destZh||route.destEn) : (route.destEn||route.destZh);
    var href = lang==="zh" ? route.hrefZh : route.hrefEn;
    var key=routeKey(cardId,route), open=!!state.expandedRoutes[key];
    chips+='<button type="button" class="route-chip chip-btn" data-action="route-stops" data-key="'+
      esc(key)+'" aria-expanded="'+open+'" title="'+esc(L.tapForStops)+
      '" style="background-color:'+esc(chipColor)+'">'+esc(label)+'</button>';
    if(route.co==="tram") hasTram=true;
    var item='<button type="button" class="group-item" data-action="route-stops" data-key="'+
      esc(key)+'" aria-expanded="'+open+'">'+esc(label+" \u2192 "+dest)+'</button>';
    if(route.fare!=null) item+=' <span class="fare">'+esc(L.fare(route.fare.toFixed(1)))+'</span>';
    if(route.destMatch)
      item+=' <span class="dest-match">'+
        esc((lang==="zh"?route.destMatch.zh:route.destMatch.en)+" · "+
          L.stopsAway(route.destMatch.stopsAway))+'</span>';
    var endedNote=serviceEndedNote(route);
    if(endedNote) item+=' <span class="service-ended">'+esc(endedNote)+'</span>';
    if(href) item+=' <a href="'+esc(href)+'" target="_blank" rel="noreferrer">'+esc(L.details)+'</a>';
    item+=starBtnHtml("fav-route",key,isFavRoute(key));
    items.push(item);
    if(open) openRoute=route;
  });
  var html='<li class="nodata-group"><div class="nodata-chips">'+chips+'</div>'+
    '<p class="dest">'+items.join(" \u00b7 ")+'</p>'+
    '<p class="nodata">'+esc(L.noData)+(hasTram?" · "+esc(L.tramNoLive):"")+'</p>';
  if(openRoute) html+=allStopsHtml(openRoute);
  return html+'</li>';
}
function cardHtml(card){
  var L=t(), lang=state.lang, place=state.place;
  var name = lang==="zh" ? (card.nameZh||card.nameEn) : (card.nameEn||card.nameZh);
  var otherName = lang==="zh" ? card.nameEn : card.nameZh;
  var operators=[];
  card.routes.forEach(function(r){ if(operators.indexOf(r.co)<0) operators.push(r.co); });
  var soonest=soonestBoardable(card.routes);
  var soonestMin = soonest!==null ? minutesUntil(new Date(soonest).toISOString(),state.nowMs) : null;
  var catchBadge=null, firstCatchable=null;
  if(soonestMin!==null){
    var diff=soonestMin-card.walkMin;
    if(diff>=2) catchBadge={label:L.catch,bg:"var(--catch-bg)",fg:"var(--catch)"};
    else if(diff>=-1) catchBadge={label:L.tight,bg:"var(--tight-bg)",fg:"var(--tight)"};
    else{
      catchBadge={label:L.miss,bg:"var(--miss-bg)",fg:"var(--miss)"};
      var times=[];
      card.routes.forEach(function(r){
        r.etas.forEach(function(e){ if(e.boardable) times.push(e.time); });
      });
      times.sort();
      for(var i=0;i<times.length;i++){
        if(minutesUntil(times[i],state.nowMs)>=card.walkMin){ firstCatchable=fmtClock(times[i]); break; }
      }
    }
  }
  var expanded=!!state.expanded[card.id];
  var dataRoutes=card.routes.filter(function(r){return r.etas.length>0;});
  var noDataRoutes=card.routes.filter(function(r){return r.etas.length===0;});
  var visibleRoutes=expanded?dataRoutes:dataRoutes.slice(0,6);
  var directionsUrl="https://www.google.com/maps/dir/?api=1&origin="+place.lat+","+place.lng+
    "&destination="+card.lat+","+card.lng+"&travelmode=walking"+
    "&hl="+(lang==="zh"?"zh-HK":"en");
  var html='<li class="card" data-card-id="'+esc(card.id)+'">'+
    '<div class="card-head"><div class="badges">';
  card.modes.forEach(function(mode){
    html+='<span class="badge" style="background-color:'+MODE_COLOR[mode]+'">'+
      icon(mode,13)+esc(modeLabel(mode,operators))+'</span>';
  });
  html+='</div><h3>'+esc(name)+'</h3>'+
    '<a class="walk-icon-btn" href="'+esc(directionsUrl)+'" target="_blank" rel="noreferrer" aria-label="'+
      esc(L.directions+": "+name)+'" title="'+esc(L.directions)+'">'+icon("footprints",18)+'</a>'+
    pinBtnHtml(card.id)+starBtnHtml("fav-stop",card.id,isFavStop(card.id))+'</div>';
  html+='<p class="card-sub"><span>'+esc(L.distance(fmtDistance(card.distanceM)))+'</span>'+
    '<span class="sub-sep">·</span><span>'+esc(card.walkReal?L.walkReal(card.walkMin):L.walkApprox(card.walkMin))+'</span>';
  if(catchBadge)
    html+='<span class="catch" style="background-color:'+catchBadge.bg+';color:'+catchBadge.fg+'">'+
      esc(catchBadge.label)+'</span>';
  if(firstCatchable)
    html+='<span class="first-catchable">'+esc(L.firstCatchable(firstCatchable))+'</span>';
  if(isFavStop(card.id))
    html+='<span class="badge badge-fav">★ '+esc(L.favouriteBadge)+'</span>';
  if(isPinnedStop(card.id))
    html+='<span class="badge badge-pinned">'+icon("thumbtack",11)+esc(L.pinnedBadge)+'</span>';
  else if(card.beyondRadius&&!isFavStop(card.id)){
    html+='<span class="badge badge-beyond">'+
      esc(card.modes.indexOf("ferry")>=0?L.beyondPier:L.beyondStation)+'</span>';
  }
  html+='<span class="operators">'+esc(operators.map(function(co){
      return (OPERATORS[co]||{})[lang]||co; }).join(" · "))+'</span>';
  if(otherName && otherName!==name)
    html+='<span class="other-name">'+esc(otherName)+'</span>';
  html+='</p><ul class="routes">';
  visibleRoutes.forEach(function(route){ html+=routeLineHtml(route,card); });
  if(noDataRoutes.length>0) html+=noDataGroupHtml(noDataRoutes,card);
  html+='</ul>';
  if(dataRoutes.length>6){
    html+='<div class="expand-row"><button type="button" class="btn" data-action="expand" data-id="'+
      esc(card.id)+'" aria-expanded="'+expanded+'">'+
      esc(expanded?L.showLess:L.showAllRoutes(card.routes.length))+
      '<span style="display:inline-flex;'+(expanded?"transform:rotate(180deg)":"")+'">'+icon("chevron",15)+'</span></button></div>';
  }
  return html+'</li>';
}

function inIframe(){
  try{ return window.self!==window.top; }catch(e){ return true; }
}
function locateErrorText(code){
  var L=t();
  if(code===1) return {title:L.errDeniedTitle,sub:L.errDeniedSub};
  if(code===2) return {title:L.errUnavailableTitle,sub:L.errUnavailableSub};
  if(code===3) return {title:L.errTimeoutTitle,sub:L.errTimeoutSub};
  if(code===-1) return {title:L.errInsecureTitle,sub:L.errInsecureSub};
  return {title:L.errUnsupportedTitle,sub:L.errUnsupportedSub};
}
function locateButtonHtml(){
  var L=t(), pending=state.locatingPending;
  return '<button type="button" class="locate-btn" data-action="relocate"'+
    (pending?' disabled aria-busy="true"':'')+'>'+
    '<span style="display:inline-flex" class="'+(pending?"spin":"")+'">'+icon("locate",20)+'</span>'+
    esc(pending?L.locatingBtn:L.locateMe)+'</button>';
}

function mapPickerHtml(){
  var L=t();
  var html='<h3>'+esc(L.mapPick)+'</h3>';
  if(!state.mapOpen){
    return html+'<button type="button" class="map-open-btn" data-action="map-open">'+
      icon("pin",18)+esc(L.mapOpenBtn)+'</button>';
  }
  if(state.mapStatus==="unavailable"){
    /* The stored static fallback is English-labelled and the static map
       service ignores the language parameter (verified: zh-HK / zh_HK /
       locale=zh_HK all return the identical English image), so Chinese
       mode must not show it. Chinese users get the retry button here and
       the preset areas below; English mode keeps the static map. */
    var fallback=html+'<p class="error" role="alert">'+esc(L.mapUnavailable)+'</p>';
    if(state.lang!=="zh"){
      fallback+='<img class="map-fallback-img" src="assets/images/map-fallback.png" alt="'+
        esc(L.mapFallbackAlt)+'" width="1000" height="560">'+
        '<p class="map-attrib"><a href="https://www.facebook.com/maps/attribution_terms" '+
          'target="_blank" rel="noopener">\u00a9 OpenStreetMap contributors, Map Data Legal Notices</a></p>';
    }
    return fallback+'<button type="button" class="btn map-retry" data-action="map-retry">'+
      icon("refresh",15)+esc(L.mapRetry)+'</button>';
  }
  html+='<p>'+esc(L.mapHint)+'</p>';
  return html+'<div class="map-wrap" id="map-wrap" role="application" aria-label="'+esc(L.mapAria)+'">'+
    '<div class="map-picker" id="map-picker"></div>'+
    '<div class="map-overlay" id="map-overlay"></div>'+
    '<div class="map-pin" id="map-pin" aria-hidden="true">'+
      '<svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+
      '<path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z"/>'+
      '<circle cx="12" cy="10" r="2.6" fill="#fff"/></svg></div>'+
    '<p class="map-status" id="map-status">'+esc(L.mapLoading)+'</p>'+
    '<div class="map-zoom">'+
      '<button type="button" data-action="map-zoom-in" aria-label="'+esc(L.zoomIn)+'">+</button>'+
      '<button type="button" data-action="map-zoom-out" aria-label="'+esc(L.zoomOut)+'">\u2212</button>'+
    '</div></div>'+
    '<p class="map-picked" id="map-picked"></p>'+
    '<p class="error" id="map-error" role="alert" hidden></p>'+
    '<button type="button" class="btn btn-primary map-confirm" id="map-confirm" '+
      'data-action="map-confirm">'+icon("pin",17)+esc(L.mapConfirm)+'</button>';
}

function render(){
  destroyMapPicker();
  destroyResultsMap();
  var L=t(), lang=state.lang, place=state.place;
  document.documentElement.lang = lang==="zh" ? "zh-Hant" : "en";
  var html='';
  /* controls row */
  html+='<div class="row"><div class="pill-group" role="group" aria-label="'+
    (lang==="zh"?"語言":"Language")+'">'+
    '<button type="button" data-action="lang" data-lang="zh" aria-pressed="'+(lang==="zh")+'">中文</button>'+
    '<button type="button" data-action="lang" data-lang="en" aria-pressed="'+(lang==="en")+'">English</button></div>'+
    '<div class="spacer row">'+
    '<button type="button" class="btn help-btn" data-action="help" aria-expanded="'+state.showHelp+
      '" aria-label="'+esc(L.helpBtn)+'">? <span class="btn-label">'+esc(L.helpBtn)+'</span></button>'+
    '<button type="button" class="btn" data-action="relocate" aria-label="'+esc(L.relocate)+'"'+
      (state.locatingPending?" disabled":"")+'>'+
      '<span style="display:inline-flex" class="'+(state.locatingPending?"spin":"")+'">'+icon("locate",16)+'</span>'+
      '<span class="btn-label">'+esc(state.locatingPending?L.locatingBtn:L.relocate)+'</span></button>'+
    '<button type="button" class="btn" data-action="refresh" aria-label="'+esc(L.refresh)+'"'+
      ((!place||state.fetching)?" disabled":"")+'>'+
      '<span style="display:inline-flex" class="'+(state.fetching?"spin":"")+'">'+icon("refresh",16)+'</span>'+
      '<span class="btn-label">'+esc(L.refresh)+'</span></button>'+
    '</div><span class="app-version" title="'+(lang==="zh"?"版本":"Version")+'">'+APP_VERSION+'</span></div>';

  if(state.showHelp){
    html+='<section class="panel help-panel" role="dialog" aria-label="'+esc(L.helpTitle)+'">'+
      '<div class="row"><h2 style="flex:1">'+esc(L.helpTitle)+'</h2>'+
      '<button type="button" class="btn" data-action="help-close">'+esc(L.helpClose)+'</button></div>';
    L.helpSections.forEach(function(section){
      html+='<h3>'+esc(section[0])+'</h3><p>'+esc(section[1])+'</p>';
    });
    html+='<div class="expand-row"><button type="button" class="btn btn-primary" data-action="help-close">'+
      esc(L.helpClose)+'</button></div></section>';
  }

  if(place){
    var placeLabel=lang==="zh"?place.labelZh:place.labelEn;
    var placeKind=place.source==="gps"?L.currentLocation
      :place.source==="preset"?L.presetLocation:L.mapLocation;
    html+='<section class="banner"><div class="row" style="align-items:flex-start;flex-wrap:nowrap">'+
      '<span style="margin-top:.125rem;flex-shrink:0;display:inline-flex">'+icon("pin",20)+'</span>'+
      '<div style="min-width:0;flex:1"><p class="kind">'+esc(placeKind)+'</p>'+
      '<p class="place">'+esc(placeLabel)+'</p>'+
      '<p class="coords">'+place.lat.toFixed(5)+", "+place.lng.toFixed(5)+
      (place.accuracy?" · "+esc(L.accuracy(place.accuracy)):"")+'</p></div>'+
      '<button type="button" class="btn" data-action="toggle-place" aria-expanded="'+state.showPlacePanel+'">'+
      esc(L.changePlace)+'</button></div>';
    if(state.data){
      var c=counts();
      html+='<p class="summary">'+esc(L.radius+" "+fmtDistance(state.radiusM))+" · "+
        esc(L.counts(c.bus,c.minibus,c.ferry,c.mtr,c.tram))+" · "+
        esc(L.updated+" "+fmtClock(state.data.asOf))+'</p>';
    }
    html+='</section>';
  }

  if(!place && state.locateState==="locating"){
    html+='<section class="locating"><span class="icon" style="display:inline-flex">'+icon("locate",40)+'</span>'+
      '<h2>'+esc(L.locating)+'</h2><p>'+esc(L.locatingSub)+'</p></section>';
  }

  /* Map/preset fallback stays visible whenever there is no place yet
     (locating or failed) and whenever the user opens "change place". */
  if(state.showPlacePanel || !place){
    html+='<section class="panel">';
    if(state.locateState==="denied"){
      var errText=locateErrorText(state.locateErrorCode);
      html+='<h2>'+icon("alert",18)+esc(errText.title)+'</h2><p role="alert">'+esc(errText.sub)+'</p>';
      html+='<div class="locate-actions">'+locateButtonHtml();
      if(inIframe()){
        html+='<a class="btn" href="'+esc(window.location.href)+'" target="_blank" rel="noreferrer">'+
          esc(L.openNewTab)+'</a><p>'+esc(L.openNewTabHint)+'</p>';
      }
      html+='</div>';
    }else{
      html+='<div class="locate-actions" style="margin-top:0">'+locateButtonHtml()+'</div>';
    }
    html+=mapPickerHtml();
    html+='<h3>'+esc(L.pickArea)+'</h3><div class="row">';
    PRESETS.forEach(function(p,i){
      html+='<button type="button" class="btn preset" data-action="preset" data-index="'+i+'">'+
        esc(lang==="zh"?p.labelZh:p.labelEn)+'</button>';
    });
    html+='</div>';
    if(state.locateState==="denied" && state.locateErrorCode===1){
      html+='<p class="steps-title">'+esc(L.iosStepsTitle)+'</p><ol class="steps">';
      L.iosSteps.forEach(function(step){ html+='<li>'+esc(step)+'</li>'; });
      html+='</ol>';
    }
    html+='</section>';
  }

  if(place){
    html+='<div class="sort" role="group" aria-label="'+(lang==="zh"?"排序":"Sort order")+'">'+
      '<button type="button" data-action="sort" data-sort="arrival" aria-pressed="'+(state.sort==="arrival")+'">'+
      icon("clock",18)+esc(L.sortArrival)+'</button>'+
      '<button type="button" data-action="sort" data-sort="walk" aria-pressed="'+(state.sort==="walk")+'">'+
      icon("footprints",18)+esc(L.sortWalk)+'</button></div>';

    html+='<div class="row filters">';
    [["all",L.all],["bus",L.bus],["minibus",L.minibus],["ferry",L.ferry],["mtr",L.mtr],["tram",L.tram]]
    .forEach(function(pair){
      var mode=pair[0], active=state.modeFilter===mode;
      html+='<button type="button" class="chip" data-action="filter" data-mode="'+mode+
        '" aria-pressed="'+active+'">'+
        (mode!=="all"?'<span style="display:inline-flex;'+(active?"":"color:"+MODE_COLOR[mode])+'">'+
          icon(mode,15)+'</span>':"")+
        esc(pair[1])+'</button>';
    });
    html+='<label class="radius-label spacer">'+esc(L.radius)+
      '<select id="radius" aria-label="'+esc(L.radius)+'">';
    [300,500,800,1000,2000].forEach(function(r){
      html+='<option value="'+r+'"'+(state.radiusM===r?" selected":"")+'>'+
        (r<1000?r+" m":(r/1000)+" km")+'</option>';
    });
    html+='</select></label></div>';

    html+='<div class="row dest-row"><div class="dest-search">'+
      '<input type="search" id="dest-search" value="'+esc(state.destQuery)+
      '" placeholder="'+esc(L.destPlaceholder)+'" aria-label="'+esc(L.destPlaceholder)+
      '" autocomplete="off">'+
      (state.destQuery?'<button type="button" class="dest-clear" data-action="dest-clear" aria-label="'+
        esc(L.destClear)+'">×</button>':"")+
      '</div>'+
      '<div class="pill-group" role="group" aria-label="'+
      (lang==="zh"?"顯示方式":"View")+'">'+
      '<button type="button" data-action="view" data-view="list" aria-pressed="'+
      (state.viewMode==="list")+'">'+icon("list",15)+" "+esc(L.listView)+'</button>'+
      '<button type="button" data-action="view" data-view="map" aria-pressed="'+
      (state.viewMode==="map")+'">'+icon("map",15)+" "+esc(L.mapView)+'</button></div>'+
      '<button type="button" class="chip" data-action="vibrate" aria-pressed="'+state.vibrate+
      '" aria-label="'+esc(L.vibrate)+'">'+
      esc(state.vibrate?L.vibrateOn:L.vibrateOff)+'</button></div>';

    if(state.data && state.data.failures.length>0){
      html+='<p class="notice">'+icon("alert",16)+'<span>'+
        esc(L.sourceFailed(state.data.failures.map(function(co){
          return (OPERATORS[co]||{})[lang]||co;
        }).join(lang==="zh"?"、":", ")))+'</span></p>';
    }
    if(state.data && state.data.catalogueStale){
      html+='<p class="notice"><span>'+esc(L.staleCatalogue)+'</span></p>';
    }

    html+='<div id="results">'+resultsHtml()+'</div>';
    html+='<footer><p>'+esc(L.coverage)+'</p><p>'+esc(L.sources)+'</p></footer>';
  }
  document.getElementById("app").innerHTML=html;
  initMapPicker();
  initResultsMap();
}
/* Pinned stops section: rendered at the very top, above favourites,
   matching the Muse version. Cards come from visibleCards() (already
   mode/destination filtered and pin-ordered), so pinning never
   force-includes a stop that is not in the current results. */
function pinnedHtml(cards){
  var L=t();
  if(cards.length===0) return "";
  return '<section class="pinned-section"><h2>'+icon("thumbtack",14)+' '+
    esc(L.pinnedSection)+'</h2>'+
    '<ul class="cards">'+cards.map(cardHtml).join("")+'</ul></section>';
}
/* Pinned favourites: favourite stop cards in full, plus route-only cards
   for favourited routes whose stop is not itself favourited. */
function favouritesHtml(){
  var L=t(), all=(state.data&&state.data.cards)||[];
  if(state.destQuery.trim()) return "";
  var byId={};
  all.forEach(function(card){ byId[card.id]=card; });
  var cards=[], included={};
  Object.keys(state.favourites.stops).forEach(function(id){
    if(byId[id]&&!included[id]){ cards.push(byId[id]); included[id]=true; }
  });
  var routeCards={};
  Object.keys(state.favourites.routes).forEach(function(key){
    var fav=state.favourites.routes[key];
    if(!fav||!byId[fav.cardId]||included[fav.cardId]) return;
    var card=byId[fav.cardId];
    var route=card.routes.filter(function(r){
      return routeKey(card.id,r)===key; })[0];
    if(!route) return;
    if(state.modeFilter!=="all"&&route.mode!==state.modeFilter) return;
    if(!routeCards[card.id]){
      var copy={}; Object.keys(card).forEach(function(k){copy[k]=card[k];});
      copy.routes=[]; routeCards[card.id]=copy; cards.push(copy);
    }
    routeCards[card.id].routes.push(route);
  });
  cards=cards.filter(function(card){
    return state.modeFilter==="all"||card.routes.some(function(r){
      return r.mode===state.modeFilter; });
  }).map(function(card){
    if(state.modeFilter==="all") return card;
    var copy={}; Object.keys(card).forEach(function(k){copy[k]=card[k];});
    copy.routes=card.routes.filter(function(r){return r.mode===state.modeFilter;});
    return copy;
  });
  if(cards.length===0) return "";
  return '<section class="favourites"><h2>★ '+esc(L.favourites)+'</h2>'+
    '<ul class="cards">'+cards.map(cardHtml).join("")+'</ul></section>';
}
function resultsHtml(){
  var L=t();
  if(state.loading && !state.data){
    return '<div class="stack" style="margin-top:1.5rem" aria-label="'+esc(L.searching)+'">'+
      '<p class="muted">'+esc(state.loadingStops?L.loadingStops:L.searching)+'</p>'+
      '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>';
  }
  if(state.error && !state.data){
    return '<div class="failbox"><p style="margin:0;font-weight:500">'+esc(L.searchFailed)+'</p>'+
      '<p style="margin-top:.75rem"><button type="button" class="btn btn-primary" data-action="refresh">'+
      esc(L.retry)+'</button></p></div>';
  }
  var cards=visibleCards();
  if(cards.length===0)
    return '<p class="muted empty">'+
      esc(state.destQuery.trim()?L.noDestMatch:L.noStops)+'</p>';
  if(state.viewMode==="map")
    return '<div class="results-map-wrap"><div class="results-map" id="results-map"></div>'+
      '<div class="map-popup" id="map-popup" hidden></div></div>';
  /* Pinned stops section first (above favourites), then favourites,
     then the remaining results — pinned cards are not duplicated in
     the main list. */
  var pinnedCards=cards.filter(function(c){ return isPinnedStop(c.id); });
  var restCards=cards.filter(function(c){ return !isPinnedStop(c.id); });
  return pinnedHtml(pinnedCards)+favouritesHtml()+
    (restCards.length>0
      ? '<ul class="cards">'+restCards.map(cardHtml).join("")+'</ul>' : "");
}
function renderResults(){
  destroyResultsMap();
  var el=document.getElementById("results");
  if(el){ el.innerHTML=resultsHtml(); initResultsMap(); }
  checkLeaveNowVibration();
}

/* ---------- results map view (reuses the lazy MapLibre assets) ---------- */
var resultsMapHandle=null, resultsMapSeq=0;
function destroyResultsMap(){
  resultsMapSeq+=1;
  if(resultsMapHandle){
    try{ resultsMapHandle.destroy(); }catch(e){}
    resultsMapHandle=null;
  }
}
function initResultsMap(){
  var el=document.getElementById("results-map");
  if(!el||state.viewMode!=="map"||!state.place||!state.data) return;
  var L=t(), lang=state.lang, cards=visibleCards();
  var places=[{label:lang==="zh"?state.place.labelZh:state.place.labelEn,
    lat:state.place.lat,lng:state.place.lng}];
  cards.forEach(function(card){
    places.push({label:lang==="zh"?(card.nameZh||card.nameEn):(card.nameEn||card.nameZh),
      lat:card.lat,lng:card.lng});
  });
  var seq=++resultsMapSeq;
  loadMapAssets(function(ok){
    if(seq!==resultsMapSeq||!ok) return;
    var fresh=document.getElementById("results-map");
    if(!fresh) return;
    var dark=window.matchMedia&&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    var zoom=state.radiusM<=300?16:state.radiusM<=500?15:state.radiusM<=800?15:
      state.radiusM<=1000?14:13;
    resultsMapHandle=window.MapHelpers.mountMap(fresh,{
      places:places,
      center:{lat:state.place.lat,lng:state.place.lng},
      zoom:zoom,
      baseStyle:dark?"dark":"light",
      locale:lang==="zh"?"zh_HK":"en_US",
      marker:function(place,index,selected){
        if(index===0)
          return '<div class="result-pin user-pin'+(selected?" selected":"")+'"></div>';
        var mode=(cards[index-1].modes||[])[0]||"bus";
        return '<div class="result-pin'+(selected?" selected":"")+
          '" style="background-color:'+(MODE_COLOR[mode]||"var(--bus)")+'"></div>';
      },
      onSelectPlace:function(index){
        var popup=document.getElementById("map-popup");
        if(!popup) return;
        if(index===0){
          popup.innerHTML='<strong>'+esc(places[0].label)+'</strong>';
        }else{
          var card=cards[index-1];
          popup.innerHTML='<strong>'+esc(places[index].label)+'</strong>'+
            '<span class="map-popup-meta">'+
            esc(L.distance(fmtDistance(card.distanceM))+" · "+
              (card.walkReal?L.walkReal(card.walkMin):L.walkApprox(card.walkMin)))+'</span>'+
            '<button type="button" class="btn btn-primary" data-action="goto-card" data-id="'+
            esc(card.id)+'">'+esc(L.viewCard)+'</button>';
        }
        popup.hidden=false;
      }
    },function(){ /* map unavailable: list view remains one tap away */ });
  });
}

/* ---------- real walking time via OSRM foot routing ---------- */
var walkCache={}, walkPending={};
function walkKey(place,card){
  return place.lat.toFixed(4)+","+place.lng.toFixed(4)+"|"+
    card.lat.toFixed(4)+","+card.lng.toFixed(4);
}
function applyWalkCache(data){
  if(!data||!state.place) return;
  data.cards.forEach(function(card){
    var cached=walkCache[walkKey(state.place,card)];
    if(cached){ card.walkMin=cached; card.walkReal=true; }
  });
}
function fetchWalkTimes(){
  if(!state.place||!state.data) return;
  var place=state.place;
  var missing=visibleCards().filter(function(card){
    var key=walkKey(place,card);
    return !walkCache[key]&&!walkPending[key];
  }).slice(0,24);
  if(missing.length===0) return;
  missing.forEach(function(card){ walkPending[walkKey(place,card)]=true; });
  var changed=false;
  pool(missing,6,function(card){
    var key=walkKey(place,card);
    var url="https://routing.openstreetmap.de/routed-foot/route/v1/driving/"+
      place.lng+","+place.lat+";"+card.lng+","+card.lat+"?overview=false";
    return fetchJson(url,8000).then(function(json){
      var route=asArray(asRecord(json).routes)[0];
      var duration=route?Number(route.duration):NaN;
      if(isFinite(duration)&&duration>0){
        walkCache[key]=Math.max(1,Math.round(duration/60));
        changed=true;
      }
    }).catch(function(){ /* keep the straight-line estimate */ })
    .then(function(){ delete walkPending[key]; });
  }).then(function(){
    if(!changed||!state.data||state.place!==place) return;
    applyWalkCache(state.data);
    if(state.viewMode!=="map") renderResults();
  });
}

/* ---------- leave-now vibration for favourited routes ---------- */
var vibrateFired={};
function checkLeaveNowVibration(){
  if(!state.vibrate||!state.data||!("vibrate" in navigator)) return;
  var byId={};
  state.data.cards.forEach(function(card){ byId[card.id]=card; });
  Object.keys(state.favourites.routes).forEach(function(key){
    var fav=state.favourites.routes[key];
    var card=fav&&byId[fav.cardId];
    if(!card) return;
    var route=card.routes.filter(function(r){
      return routeKey(card.id,r)===key; })[0];
    if(!route) return;
    var leave=leaveInInfo(route,card.walkMin,state.nowMs);
    if(!leave) return;
    if(leave.leaveIn<=0&&vibrateFired[key]!==leave.etaTime){
      vibrateFired[key]=leave.etaTime;
      try{ navigator.vibrate([200,100,200]); }catch(e){}
    }
  });
}

function doSearch(){
  if(!state.place) return;
  var seq=++searchSeq;
  var place=state.place, radiusM=state.radiusM;
  state.fetching=true;
  if(!state.data){ state.loading=true; state.loadingStops=true; }
  state.error=false;
  render();
  loadCatalogue().then(function(cat){
    if(seq!==searchSeq) return null;
    state.loadingStops=false;
    if(state.loading) render();
    return searchNearby(cat,place.lat,place.lng,radiusM,favCardIds());
  }).then(function(data){
    if(seq!==searchSeq || !data) return;
    state.data=data; state.loading=false; state.fetching=false; state.nowMs=Date.now();
    applyWalkCache(state.data);
    render();
    fetchWalkTimes();
    checkLeaveNowVibration();
  }).catch(function(){
    if(seq!==searchSeq) return;
    state.loading=false; state.fetching=false; state.error=true;
    render();
  });
}
var locateSeq=0;
function setPlace(place){
  locateSeq+=1; /* a preset/map choice cancels any pending GPS fix */
  state.place=place; state.locateState="ok"; state.locateErrorCode=null;
  state.locatingPending=false; state.showPlacePanel=false;
  state.mapOpen=false; state.mapCenter=null; state.mapPick=null;
  state.data=null; state.expanded={}; state.expandedRoutes={};
  doSearch();
}
/* Geolocation, tuned for iOS Safari:
   - Called synchronously from the tap handler so the request is tied to a
     user gesture (Safari may silently drop or instantly deny requests that
     are not, and never re-prompts after a remembered denial).
   - Precise fix first; on TIMEOUT / POSITION_UNAVAILABLE (common indoors
     with enableHighAccuracy) fall back once to an approximate fix.
   - PERMISSION_DENIED is final: no retry loop, show the iOS steps instead. */
function locate(){
  if(state.locatingPending) return;
  var seq=++locateSeq;
  function fail(code){
    if(seq!==locateSeq) return;
    state.locatingPending=false;
    state.locateState="denied"; state.locateErrorCode=code;
    state.showPlacePanel=true; state.mapOpen=true; ensureMapState();
    render();
  }
  if(window.isSecureContext===false){ fail(-1); return; }
  if(!("geolocation" in navigator) || !navigator.geolocation){ fail(0); return; }
  state.locatingPending=true;
  state.locateState="locating"; state.locateErrorCode=null;
  function attempt(highAccuracy){
    navigator.geolocation.getCurrentPosition(function(pos){
      if(seq!==locateSeq) return;
      state.locatingPending=false;
      setPlace({lat:pos.coords.latitude,lng:pos.coords.longitude,source:"gps",
        labelZh:"目前位置",labelEn:"Current location",
        accuracy:Math.round(pos.coords.accuracy)});
    },function(err){
      if(seq!==locateSeq) return;
      var code=(err && typeof err.code==="number") ? err.code : 2;
      if(highAccuracy && (code===2 || code===3)){ attempt(false); return; }
      fail(code);
    }, highAccuracy
      ? {enableHighAccuracy:true,timeout:10000,maximumAge:60000}
      : {enableHighAccuracy:false,timeout:15000,maximumAge:300000});
  }
  /* Request first, synchronously inside the tap, then paint the spinner. */
  attempt(true);
  if(state.locatingPending) render();
}
/* If the visitor fixes the permission in Settings / Website Settings while
   this page is open, retry once automatically. Permissions API support is
   patchy on Safari, so every step is guarded and failure is silent. */
var permissionAutoRetried=false;
function watchGeolocationPermission(){
  try{
    if(!navigator.permissions || typeof navigator.permissions.query!=="function") return;
    var result=navigator.permissions.query({name:"geolocation"});
    if(!result || typeof result.then!=="function") return;
    result.then(function(status){
      if(!status) return;
      status.onchange=function(){
        if(status.state==="granted" && !permissionAutoRetried &&
           state.locateState==="denied" && !state.locatingPending){
          permissionAutoRetried=true;
          locate();
        }
      };
    }).catch(function(){});
  }catch(e){ /* unsupported on this Safari version — manual retry still works */ }
}
/* ---------- map place picker ----------
   The bundled Meta map control reports pin selections only, not arbitrary
   tapped coordinates or camera moves, so the picker owns the interaction:
   a transparent overlay captures tap / drag / pinch, the tapped point is
   converted with Web Mercator math from the known centre + zoom, and the
   map is remounted at the new centre/zoom after a pan or zoom. The map
   scripts (assets/map/maplibre-gl.js + assets/map/map-helpers.js) load lazily, only when
   the picker is first opened, so the ETA search stays light. */
var HK_BOUNDS={minLat:22.1,maxLat:22.6,minLng:113.8,maxLng:114.5};
var MAP_MIN_ZOOM=10, MAP_MAX_ZOOM=17;
var mapHandle=null, mapMountSeq=0;
var mapAssetsState="idle", mapAssetsCallbacks=[], mapScriptEls=[];
var mapPointers={}, mapGesture=null;
/* iPhone tap robustness: a finger tap jitters more than a mouse click,
   and iOS Safari may end a tap with pointercancel (or never deliver a
   usable pointerup when pointer capture is involved), so taps are also
   accepted via pointercancel, touchend and click fallbacks, deduped. */
var MAP_TAP_MAX_PX=12;
var mapLastTap={at:0,x:-9999,y:-9999};
var mapSuppressTapUntil=0;

function ensureMapState(){
  if(!state.mapCenter){
    state.mapCenter=state.place
      ? {lat:state.place.lat,lng:state.place.lng}
      : {lat:22.35,lng:114.15};
    state.mapZoom=state.place?15:12;
  }
  syncMapPickToCenter();
}
/* Centre-pin model: the pin is fixed at the exact map centre and the
   search place is always the map centre. Tap detection on iPhone proved
   unreliable (tiles load, drag pans, tap drops no pin), so picking no
   longer depends on taps: drag/pinch/zoom move the map under the pin,
   and a tap merely recentres the map on the tapped point. */
function syncMapPickToCenter(){
  if(state.mapCenter)
    state.mapPick={lat:state.mapCenter.lat,lng:state.mapCenter.lng};
}
function inHongKong(lat,lng){
  return lat>=HK_BOUNDS.minLat&&lat<=HK_BOUNDS.maxLat&&
    lng>=HK_BOUNDS.minLng&&lng<=HK_BOUNDS.maxLng;
}
function worldSize(zoom){ return 512*Math.pow(2,zoom); }
function latLngToWorld(lat,lng,zoom){
  var size=worldSize(zoom), sin=Math.sin(lat*Math.PI/180);
  return {x:(lng+180)/360*size,
    y:(0.5-Math.log((1+sin)/(1-sin))/(4*Math.PI))*size};
}
function worldToLatLng(x,y,zoom){
  var size=worldSize(zoom);
  return {lng:x/size*360-180,
    lat:Math.atan(Math.sinh(Math.PI*(1-2*y/size)))*180/Math.PI};
}
function mapPointToLatLng(px,py,rect){
  var c=latLngToWorld(state.mapCenter.lat,state.mapCenter.lng,state.mapZoom);
  return worldToLatLng(c.x+px-rect.width/2,c.y+py-rect.height/2,state.mapZoom);
}
function clampMapCenter(){
  state.mapCenter.lat=Math.min(22.65,Math.max(22.05,state.mapCenter.lat));
  state.mapCenter.lng=Math.min(114.55,Math.max(113.75,state.mapCenter.lng));
}
function destroyMapPicker(){
  mapMountSeq+=1;
  mapPointers={}; mapGesture=null;
  if(mapHandle){
    try{ mapHandle.destroy(); }catch(e){}
    mapHandle=null;
  }
}
function loadMapAssets(cb){
  if(mapAssetsState==="ready"){ cb(true); return; }
  mapAssetsCallbacks.push(cb);
  if(mapAssetsState==="loading") return;
  mapAssetsState="loading";
  function flush(ok){
    mapAssetsState=ok?"ready":"failed";
    var cbs=mapAssetsCallbacks; mapAssetsCallbacks=[];
    cbs.forEach(function(fn){ fn(ok); });
  }
  if(!document.querySelector('link[data-map-css]')){
    var link=document.createElement("link");
    link.rel="stylesheet"; link.href="assets/map/maplibre-gl.css";
    link.setAttribute("data-map-css","1");
    document.head.appendChild(link);
  }
  function loadScript(src,next){
    var el=document.createElement("script");
    el.src=src;
    el.onload=next;
    el.onerror=function(){ flush(false); };
    mapScriptEls.push(el);
    document.head.appendChild(el);
  }
  loadScript("assets/map/maplibre-gl.js",function(){
    loadScript("assets/map/map-helpers.js",function(){
      flush(!!(window.HatchMaps&&window.MapHelpers));
    });
  });
}
function mountMapNow(el,seq){
  var dark=window.matchMedia&&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  var handle=window.MapHelpers.mountMap(el,{
    places:[],
    center:{lat:state.mapCenter.lat,lng:state.mapCenter.lng},
    zoom:state.mapZoom,
    baseStyle:dark?"dark":"light",
    /* Map labels follow the selected UI language. The map service takes
       Facebook-style locales (zh_HK / en_US); without this it defaults to
       English labels even when 中文 is selected. The language toggle
       re-renders, which destroys and remounts this map with the new locale. */
    locale:state.lang==="zh"?"zh_HK":"en_US"
  },function(){
    if(seq!==mapMountSeq) return;
    state.mapStatus="unavailable";
    render(); /* status guard in render stops a remount loop */
  });
  if(seq!==mapMountSeq){
    if(handle){ try{ handle.destroy(); }catch(e){} }
    return;
  }
  mapHandle=handle;
  if(handle){
    state.mapStatus="ready";
    setTimeout(function(){
      if(seq!==mapMountSeq) return;
      var status=document.getElementById("map-status");
      if(status) status.hidden=true;
    },700);
  }
}
function remountMap(){
  var el=document.getElementById("map-picker");
  if(!el) return;
  el.style.transform=""; el.style.transformOrigin="";
  if(mapHandle){
    try{ mapHandle.destroy(); }catch(e){}
    mapHandle=null;
  }
  el.innerHTML="";
  var seq=++mapMountSeq;
  if(mapAssetsState==="ready"){ mountMapNow(el,seq); }
  else{
    loadMapAssets(function(ok){
      if(seq!==mapMountSeq) return;
      if(!ok){ state.mapStatus="unavailable"; render(); return; }
      var fresh=document.getElementById("map-picker");
      if(fresh) mountMapNow(fresh,seq);
    });
  }
  positionMapPin();
  updateMapPickUi();
}
function positionMapPin(){
  var pin=document.getElementById("map-pin");
  if(!pin) return;
  /* Fixed at the exact centre, tip on the centre point, always visible
     (including while tiles load and during pan/pinch). */
  pin.hidden=false;
  pin.style.left="50%";
  pin.style.top="50%";
  pin.style.transform="translate(-50%,-100%)";
}
function updateMapPickUi(){
  var L=t();
  ensureMapState(); /* syncs mapPick to the map centre */
  var picked=document.getElementById("map-picked");
  var error=document.getElementById("map-error");
  var confirm=document.getElementById("map-confirm");
  if(!picked||!error||!confirm) return;
  picked.textContent=L.mapPicked(state.mapCenter.lat.toFixed(5),
    state.mapCenter.lng.toFixed(5));
  var inside=inHongKong(state.mapCenter.lat,state.mapCenter.lng);
  error.hidden=inside;
  if(!inside) error.textContent=L.mapOutside;
  confirm.disabled=!inside;
}
function zoomMapTo(newZoom,px,py,rect){
  newZoom=Math.min(MAP_MAX_ZOOM,Math.max(MAP_MIN_ZOOM,newZoom));
  if(newZoom===state.mapZoom) return;
  if(rect&&typeof px==="number"){
    var anchor=mapPointToLatLng(px,py,rect);
    var aw=latLngToWorld(anchor.lat,anchor.lng,newZoom);
    state.mapCenter=worldToLatLng(aw.x-(px-rect.width/2),aw.y-(py-rect.height/2),newZoom);
  }
  state.mapZoom=newZoom;
  clampMapCenter();
  syncMapPickToCenter();
  remountMap();
}
function initMapPicker(){
  var wrap=document.getElementById("map-wrap");
  if(!wrap||!state.mapOpen) return;
  ensureMapState();
  positionMapPin();
  updateMapPickUi();
  remountMap();

  function isControlTarget(ev){
    return !!(ev.target&&ev.target.closest&&
      (ev.target.closest("a")||ev.target.closest("[data-action]")));
  }
  /* Tap bonus: recentre the map on the tapped point (the pin stays at
     the centre). No duration/long-press exclusion — any minimal-movement
     tap counts. Deduped so pointer + touchend + click fallbacks for one
     physical tap recentre only once; suppressed right after drag/pinch. */
  function dropPinAt(clientX,clientY){
    var now=Date.now();
    if(now<mapSuppressTapUntil) return false;
    if(now-mapLastTap.at<700 &&
       Math.hypot(clientX-mapLastTap.x,clientY-mapLastTap.y)<24) return false;
    ensureMapState();
    var rect=wrap.getBoundingClientRect();
    state.mapCenter=mapPointToLatLng(clientX-rect.left,clientY-rect.top,rect);
    clampMapCenter();
    syncMapPickToCenter();
    mapLastTap={at:now,x:clientX,y:clientY};
    remountMap(); /* re-renders tiles at new centre + pin/coords/confirm */
    return true;
  }

  wrap.addEventListener("pointerdown",function(ev){
    if(isControlTarget(ev)) return;
    ev.preventDefault(); ev.stopPropagation();
    /* No setPointerCapture: on iOS Safari capturing to the wrap (when
       the actual target is the overlay/canvas) can swallow the
       pointerup, so the tap never completed and no pin appeared.
       Capture-phase listeners on the wrap receive the events anyway. */
    mapPointers[ev.pointerId]={x:ev.clientX,y:ev.clientY};
    var ids=Object.keys(mapPointers);
    if(ids.length===1){
      mapGesture={type:"pan",startX:ev.clientX,startY:ev.clientY,dx:0,dy:0,moved:false};
    }else if(ids.length===2){
      var a=mapPointers[ids[0]], b=mapPointers[ids[1]];
      mapGesture={type:"pinch",
        startDist:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),
        startMidX:(a.x+b.x)/2,startMidY:(a.y+b.y)/2,ratio:1,midX:(a.x+b.x)/2,midY:(a.y+b.y)/2};
    }
  },true);

  wrap.addEventListener("pointermove",function(ev){
    if(!mapPointers[ev.pointerId]||!mapGesture) return;
    ev.preventDefault(); ev.stopPropagation();
    mapPointers[ev.pointerId]={x:ev.clientX,y:ev.clientY};
    var el=document.getElementById("map-picker");
    if(mapGesture.type==="pan"){
      mapGesture.dx=ev.clientX-mapGesture.startX;
      mapGesture.dy=ev.clientY-mapGesture.startY;
      if(Math.hypot(mapGesture.dx,mapGesture.dy)>MAP_TAP_MAX_PX) mapGesture.moved=true;
      if(mapGesture.moved&&el){
        el.style.transform="translate("+mapGesture.dx+"px,"+mapGesture.dy+"px)";
        positionMapPin(); /* pin stays fixed at centre while map moves */
        /* Live centre coordinates under the pin during the drag. */
        var L=t(), pickedEl=document.getElementById("map-picked");
        if(pickedEl&&state.mapCenter){
          var cw=latLngToWorld(state.mapCenter.lat,state.mapCenter.lng,state.mapZoom);
          var live=worldToLatLng(cw.x-mapGesture.dx,cw.y-mapGesture.dy,state.mapZoom);
          pickedEl.textContent=L.mapPicked(live.lat.toFixed(5),live.lng.toFixed(5));
        }
      }
    }else if(mapGesture.type==="pinch"){
      var ids=Object.keys(mapPointers);
      if(ids.length<2) return;
      var a=mapPointers[ids[0]], b=mapPointers[ids[1]];
      mapGesture.ratio=Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))/mapGesture.startDist;
      mapGesture.midX=(a.x+b.x)/2; mapGesture.midY=(a.y+b.y)/2;
      if(el){
        var rect=wrap.getBoundingClientRect();
        el.style.transformOrigin=(mapGesture.startMidX-rect.left)+"px "+
          (mapGesture.startMidY-rect.top)+"px";
        el.style.transform="translate("+(mapGesture.midX-mapGesture.startMidX)+"px,"+
          (mapGesture.midY-mapGesture.startMidY)+"px) scale("+mapGesture.ratio+")";
      }
    }
  },true);

  function endPointer(ev,cancelled){
    if(!mapPointers[ev.pointerId]) return;
    delete mapPointers[ev.pointerId];
    if(!mapGesture) return;
    var rect=wrap.getBoundingClientRect();
    if(mapGesture.type==="pinch"){
      var ratio=mapGesture.ratio;
      var midX=mapGesture.startMidX-rect.left, midY=mapGesture.startMidY-rect.top;
      mapSuppressTapUntil=Date.now()+600; /* pinch must never drop a pin */
      mapGesture=Object.keys(mapPointers).length?{type:"ignore"}:null;
      if(cancelled||Math.abs(Math.log2(ratio))<0.25){ remountMap(); return; }
      zoomMapTo(state.mapZoom+Math.round(Math.log2(ratio)),midX,midY,rect);
      return;
    }
    if(mapGesture.type!=="pan"){
      if(Object.keys(mapPointers).length===0) mapGesture=null;
      return;
    }
    var gesture=mapGesture; mapGesture=null;
    gesture.dx=ev.clientX-gesture.startX;
    gesture.dy=ev.clientY-gesture.startY;
    var dist=Math.hypot(gesture.dx,gesture.dy);
    if(!gesture.moved||dist<=MAP_TAP_MAX_PX){
      /* A tap — including one iOS ended with pointercancel instead of
         pointerup, which previously discarded the tap entirely. */
      dropPinAt(ev.clientX,ev.clientY);
      return;
    }
    mapSuppressTapUntil=Date.now()+600; /* drag: pan, no pin, no click tap */
    if(cancelled){ remountMap(); return; }
    var c=latLngToWorld(state.mapCenter.lat,state.mapCenter.lng,state.mapZoom);
    state.mapCenter=worldToLatLng(c.x-gesture.dx,c.y-gesture.dy,state.mapZoom);
    clampMapCenter();
    syncMapPickToCenter();
    remountMap();
  }
  wrap.addEventListener("pointerup",function(ev){
    ev.preventDefault(); ev.stopPropagation();
    endPointer(ev,false);
  },true);
  wrap.addEventListener("pointercancel",function(ev){
    endPointer(ev,true);
  },true);

  /* Touch fallback: if the pointer flow never completed (older iOS,
     capture quirks), a single-finger touchend with minimal movement
     still drops the pin. Multi-touch (pinch) never does. */
  var touchStart=null;
  wrap.addEventListener("touchstart",function(ev){
    if(isControlTarget(ev)){ touchStart=null; return; }
    touchStart=(ev.touches&&ev.touches.length===1)
      ? {x:ev.touches[0].clientX,y:ev.touches[0].clientY} : null;
    if(ev.touches&&ev.touches.length>1)
      mapSuppressTapUntil=Date.now()+600;
  },{capture:true,passive:true});
  wrap.addEventListener("touchend",function(ev){
    if(isControlTarget(ev)){ touchStart=null; return; }
    var t=ev.changedTouches&&ev.changedTouches[0];
    if(touchStart&&t&&(!ev.touches||ev.touches.length===0)&&
       Math.hypot(t.clientX-touchStart.x,t.clientY-touchStart.y)<=MAP_TAP_MAX_PX){
      dropPinAt(t.clientX,t.clientY);
    }
    touchStart=null;
  },{capture:true,passive:true});
  wrap.addEventListener("touchcancel",function(){ touchStart=null; },
    {capture:true,passive:true});

  /* Click fallback: last resort if neither pointer nor touch events
     produced a tap. Deduped against the paths above and suppressed
     right after a drag/pinch, so it cannot double-drop or pin after
     panning. Zoom buttons/links keep their own behaviour. */
  wrap.addEventListener("click",function(ev){
    if(isControlTarget(ev)) return;
    if(dropPinAt(ev.clientX,ev.clientY)){
      ev.preventDefault(); ev.stopPropagation();
    }
  },true);
  var lastWheelAt=0;
  wrap.addEventListener("wheel",function(ev){
    ev.preventDefault(); ev.stopPropagation();
    var now=Date.now();
    if(now-lastWheelAt<300) return;
    lastWheelAt=now;
    var rect=wrap.getBoundingClientRect();
    zoomMapTo(state.mapZoom+(ev.deltaY<0?1:-1),
      ev.clientX-rect.left,ev.clientY-rect.top,rect);
  },{capture:true,passive:false});
}
window.addEventListener("resize",function(){ positionMapPin(); });

document.getElementById("app").addEventListener("click",function(ev){
  if(ev.target.closest && ev.target.closest("a")) return;
  var btn=ev.target.closest ? ev.target.closest("[data-action]") : null;
  if(!btn) return;
  var action=btn.getAttribute("data-action");
  if(action==="lang"){
    state.lang=btn.getAttribute("data-lang");
    storageSet("dixonary-lang",state.lang);
    storageSet("hk-transport-lang",state.lang);
    render();
  }else if(action==="help"){ state.showHelp=!state.showHelp; render(); }
  else if(action==="help-close"){ state.showHelp=false; render(); }
  else if(action==="relocate"){ locate(); }
  else if(action==="refresh"){ doSearch(); }
  else if(action==="toggle-place"){
    state.showPlacePanel=!state.showPlacePanel;
    if(state.showPlacePanel){ state.mapOpen=true; ensureMapState(); }
    render();
  }
  else if(action==="map-open"){ state.mapOpen=true; ensureMapState(); render(); }
  else if(action==="map-retry"){
    state.mapStatus="idle";
    if(mapAssetsState==="failed"){
      mapAssetsState="idle";
      mapScriptEls.forEach(function(el){ el.remove(); });
      mapScriptEls=[];
    }
    render();
  }
  else if(action==="map-zoom-in"){ ensureMapState(); zoomMapTo(state.mapZoom+1); }
  else if(action==="map-zoom-out"){ ensureMapState(); zoomMapTo(state.mapZoom-1); }
  else if(action==="map-confirm"){
    ensureMapState(); /* mapPick := map centre */
    if(state.mapCenter&&inHongKong(state.mapCenter.lat,state.mapCenter.lng)){
      setPlace({lat:state.mapCenter.lat,lng:state.mapCenter.lng,source:"map",
        labelZh:T.zh.pickedOnMap,labelEn:T.en.pickedOnMap});
    }
  }
  else if(action==="preset"){
    var p=PRESETS[Number(btn.getAttribute("data-index"))];
    if(p) setPlace({lat:p.lat,lng:p.lng,source:"preset",labelZh:p.labelZh,labelEn:p.labelEn});
  }
  else if(action==="sort"){ state.sort=btn.getAttribute("data-sort"); render(); }
  else if(action==="filter"){ state.modeFilter=btn.getAttribute("data-mode"); render(); }
  else if(action==="expand"){
    var id=btn.getAttribute("data-id");
    state.expanded[id]=!state.expanded[id];
    renderResults();
  }
  else if(action==="route-stops"){
    var key=btn.getAttribute("data-key");
    state.expandedRoutes[key]=!state.expandedRoutes[key];
    renderResults();
  }
  else if(action==="fav-stop"){
    var stopId=btn.getAttribute("data-key");
    if(state.favourites.stops[stopId]) delete state.favourites.stops[stopId];
    else{
      var card=((state.data&&state.data.cards)||[]).filter(function(c){
        return c.id===stopId; })[0];
      state.favourites.stops[stopId]=card
        ? {nameZh:card.nameZh,nameEn:card.nameEn,lat:card.lat,lng:card.lng}
        : {};
    }
    saveFavourites();
    renderResults();
  }
  else if(action==="fav-route"){
    var routeKeyValue=btn.getAttribute("data-key");
    if(state.favourites.routes[routeKeyValue])
      delete state.favourites.routes[routeKeyValue];
    else
      state.favourites.routes[routeKeyValue]=
        {cardId:routeKeyValue.split("|")[0]};
    saveFavourites();
    renderResults();
  }
  else if(action==="pin-stop"){
    var pinId=btn.getAttribute("data-key");
    var pinIdx=state.pinnedStops.indexOf(pinId);
    if(pinIdx>=0) state.pinnedStops.splice(pinIdx,1);
    else state.pinnedStops.unshift(pinId); /* most recently pinned first */
    savePinnedStops();
    renderResults();
  }
  else if(action==="view"){
    state.viewMode=btn.getAttribute("data-view");
    render();
  }
  else if(action==="vibrate"){
    state.vibrate=!state.vibrate;
    storageSet("hk-transport-vibrate",state.vibrate?"1":"0");
    if(state.vibrate&&"vibrate" in navigator){
      try{ navigator.vibrate(60); }catch(e){}
    }
    render();
  }
  else if(action==="dest-clear"){
    state.destQuery="";
    render();
  }
  else if(action==="goto-card"){
    var cardId=btn.getAttribute("data-id");
    state.viewMode="list";
    render();
    var cards=document.querySelectorAll("[data-card-id]");
    for(var i=0;i<cards.length;i++){
      if(cards[i].getAttribute("data-card-id")===cardId){
        cards[i].scrollIntoView({behavior:"smooth",block:"start"});
        cards[i].classList.add("highlight");
        (function(el){ setTimeout(function(){
          el.classList.remove("highlight"); },2500); })(cards[i]);
        break;
      }
    }
  }
});
document.getElementById("app").addEventListener("keydown",function(ev){
  if(ev.key==="Escape"&&state.showHelp){ state.showHelp=false; render(); return; }
  if(ev.key!=="Enter"&&ev.key!==" ") return;
  var row=ev.target.closest ? ev.target.closest(".route-row") : null;
  if(!row||ev.target!==row) return;
  ev.preventDefault();
  var key=row.getAttribute("data-key");
  state.expandedRoutes[key]=!state.expandedRoutes[key];
  renderResults();
});
document.getElementById("app").addEventListener("change",function(ev){
  if(ev.target.id==="radius"){
    state.radiusM=Number(ev.target.value);
    doSearch();
  }
});
document.getElementById("app").addEventListener("input",function(ev){
  if(ev.target.id==="dest-search"){
    state.destQuery=ev.target.value;
    /* Input lives outside #results, so re-rendering results keeps focus. */
    renderResults();
    var clearBtn=document.querySelector(".dest-clear");
    if(state.destQuery&&!clearBtn){
      /* Show the clear button without a full render (would lose focus). */
      var wrap=ev.target.parentNode, L=t();
      var btn=document.createElement("button");
      btn.type="button"; btn.className="dest-clear";
      btn.setAttribute("data-action","dest-clear");
      btn.setAttribute("aria-label",L.destClear);
      btn.textContent="×";
      wrap.appendChild(btn);
    }else if(!state.destQuery&&clearBtn){
      clearBtn.remove();
    }
  }
});

/* Auto-refresh ETAs every ~45s while open; tick minute labels every 20s. */
setInterval(function(){
  if(state.place && !state.fetching && !document.hidden && !state.showPlacePanel) doSearch();
},45000);
setInterval(function(){
  state.nowMs=Date.now();
  if(state.data&&state.viewMode!=="map") renderResults();
  else checkLeaveNowVibration();
},20000);

/* PWA: register the service worker (app-shell cache; ETAs never cached).
   Updates must apply without manual cache clearing: check for a new
   worker on every load, and when an updated worker takes control of a
   page that already had one, reload once so the new shell/assets show.
   First install (no previous controller) never reloads, and a
   sessionStorage flag guards against reload loops. */
if("serviceWorker" in navigator&&window.isSecureContext){
  var hadController=!!navigator.serviceWorker.controller;
  var swReloading=false;
  navigator.serviceWorker.addEventListener("controllerchange",function(){
    if(!hadController||swReloading) return;
    try{
      if(sessionStorage.getItem("hk-transport-sw-reloaded")==="1") return;
      sessionStorage.setItem("hk-transport-sw-reloaded","1");
    }catch(e){}
    swReloading=true;
    window.location.reload();
  });
  window.addEventListener("load",function(){
    navigator.serviceWorker.register("sw.js").then(function(reg){
      if(reg&&reg.update) reg.update().catch(function(){});
    }).catch(function(){});
  });
}

/* Start: warm the stop catalogue in parallel, locate immediately. */
loadCatalogue().catch(function(){});
watchGeolocationPermission();
render();
locate();

/* Font size control: small / medium / large, remembered in localStorage. */
(function(){
  var KEY="font-size", sizes=["small","medium","large"];
  function apply(size){
    if(sizes.indexOf(size)<0) size="medium";
    document.documentElement.setAttribute("data-font-size",size);
    var btns=document.querySelectorAll(".font-size-control button");
    for(var i=0;i<btns.length;i++)
      btns[i].setAttribute("aria-pressed",btns[i].getAttribute("data-size")===size?"true":"false");
    return size;
  }
  var saved=null;
  try{
    var shared={s:"small",m:"medium",l:"large"}[localStorage.getItem("dixonary-font-size")];
    saved=shared || localStorage.getItem(KEY) || "medium";
    localStorage.setItem("dixonary-font-size",{small:"s",medium:"m",large:"l"}[saved] || "m");
  }catch(e){}
  var control=document.createElement("div");
  control.className="font-size-control";
  control.setAttribute("role","group");
  control.setAttribute("aria-label","字體大小 Font size");
  [["small","小","Small"],["medium","中","Medium"],["large","大","Large"]].forEach(function(item){
    var b=document.createElement("button");
    b.type="button";
    b.textContent=item[1];
    b.title=item[2];
    b.setAttribute("data-size",item[0]);
    b.setAttribute("aria-label","字體"+item[1]+" Font size "+item[2].toLowerCase());
    b.addEventListener("click",function(){
      apply(item[0]);
      try{
        localStorage.setItem("dixonary-font-size",{small:"s",medium:"m",large:"l"}[item[0]]);
        localStorage.setItem(KEY,item[0]);
      }catch(e){}
    });
    control.appendChild(b);
  });
  document.body.appendChild(control);
  apply(saved);
})();
