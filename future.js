/* ============================================================
   🔮 2075 미래 시뮬레이터 — index.html?view=future
   도시 대표 명소 4곳 × 9가지 미래 시나리오 × 4개 변수(낮음·보통·높음) 3단계
   - 1795 과거 · 2026 현재 · 2075 미래 비교
   - KO / EN, GA4(future_open · future_sim_change)
   ============================================================ */
(function () {
  'use strict';

  var root = document.getElementById('future');
  if (!root) return;

  /* ---------------- data ---------------- */
  var ORDER = ['hanyang', 'gwangju', 'suwon', 'jeonju', 'busan'];

  var CITIES = {
    hanyang: {
      key: 'hanyang', place: 'sl',
      name: { ko: '한양·서울', en: 'Hanyang · Seoul' },
      site: { ko: '숭례문 (남대문)', en: 'Sungnyemun Gate (Namdaemun)' },
      town: { ko: '서울', en: 'Seoul' },
      past: { ko: '1795년, 도성의 정남문. 밤이면 문을 닫아 통행을 막고, 새벽 종소리와 함께 다시 열었습니다.',
              en: '1795: the south gate of the walled capital, shut at night and reopened at the dawn bell.' },
      now: { ko: '2026년, 같은 자리. 성문 아래로 차량과 사람이 끊임없이 오갑니다.',
             en: '2026: the same spot, with cars and people flowing under the gate all day.' }
    },
    gwangju: {
      key: 'gwangju', place: 'gse',
      name: { ko: '광주목·광주', en: 'Gwangju-mok · Gwangju' },
      site: { ko: '광주읍성 남문 앞', en: 'Gwangju Eupseong South Gate' },
      town: { ko: '광주', en: 'Gwangju' },
      past: { ko: '1795년, 광주읍성의 남문 앞. 성벽 아래로 장꾼과 나그네가 오갔습니다.',
              en: '1795: outside the south gate of Gwangju’s town wall, where traders and travellers passed.' },
      now: { ko: '2026년, 옛 성벽 곁으로 현대 건물과 산책로가 들어섰습니다.',
             en: '2026: modern buildings and a walking path now stand beside the old wall.' }
    },
    suwon: {
      key: 'suwon', place: 'hhg',
      name: { ko: '화성유수부·수원', en: 'Hwaseong Yusubu · Suwon' },
      site: { ko: '화성행궁 봉수당', en: 'Bongsudang Hall, Hwaseong Haenggung' },
      town: { ko: '수원', en: 'Suwon' },
      past: { ko: '1795년, 정조가 머물던 화성행궁의 정전. 을묘원행의 잔치가 이 마당에서 열렸습니다.',
              en: '1795: the main hall of the royal retreat where King Jeongjo stayed during his 1795 visit.' },
      now: { ko: '2026년, 행궁 마당을 관람객이 걷고, 담장 너머로 수원 시가지가 보입니다.',
             en: '2026: visitors walk the courtyard, with the city of Suwon rising beyond the walls.' }
    },
    jeonju: {
      key: 'jeonju', place: 'jpn',
      name: { ko: '전주부·전주', en: 'Jeonju-bu · Jeonju' },
      site: { ko: '풍남문 (전주성 남문)', en: 'Pungnammun Gate' },
      town: { ko: '전주', en: 'Jeonju' },
      past: { ko: '1795년, 전주성의 남문. 성안의 관아와 성밖의 장터를 잇던 문입니다.',
              en: '1795: the south gate of Jeonju’s fortress, linking the offices inside to the markets outside.' },
      now: { ko: '2026년, 사거리 한가운데 남은 성문 너머로 전주 도심이 이어집니다.',
             en: '2026: the gate stands mid-intersection, the modern city spreading behind it.' }
    },
    busan: {
      key: 'busan', place: 'bjs',
      name: { ko: '동래부·부산', en: 'Dongnae-bu · Busan' },
      site: { ko: '부산진성 (자성대)', en: 'Busanjin Fortress (Jaseongdae)' },
      town: { ko: '부산', en: 'Busan' },
      past: { ko: '1795년, 왜군이 쌓은 성을 둘러 만든 부산진 첨사영. 성 위에서 부산포와 왜관이 내려다보였습니다.',
              en: '1795: the Busanjin garrison, built around a Japanese fort, looking over the harbour and the Japan compound.' },
      now: { ko: '2026년, 자성대공원. 옛 성벽 아래로 부산 도심과 항구가 이어집니다.',
             en: '2026: Jaseongdae Park, with the modern city and harbour below the old wall.' }
    }
  };

  /* 시나리오: [AI, 기후, 인구, 전통] 목표값 — 각 변수는 0(낮음) · 50(보통) · 100(높음) */
  var SCEN = {
    A: {
      v: [100, 0, 100, 50],
      name: { ko: 'AI 생태도시', en: 'AI Eco-City' },
      tag: { ko: '유토피아', en: 'Utopia' },
      head: { ko: '{city} — 50년 만에 돌아온 걷는 거리, 자동화율 {auto}%',
              en: '{city} — the walkable street returns, with {auto}% automation' },
      line: { ko: '가로수와 초목이 건물 벽을 타고 오르고, 전동 포드가 소리 없이 지나갑니다. 하늘에는 새 떼가 돌아왔습니다.',
              en: 'Greenery climbs the building walls, silent electric pods glide past, and the birds have come back.' },
      tint: 'linear-gradient(180deg, rgba(70,225,190,.55), rgba(40,130,255,.22))'
    },
    B: {
      v: [50, 100, 50, 50],
      name: { ko: '기후위기 경고', en: 'Climate Alert' },
      tag: { ko: '폭염·열대화', en: 'Heat · Tropics' },
      head: { ko: '{city} — 낮 최고 {temp}℃, 그늘 캐노피 아래로 사람들이 몰렸다',
              en: '{city} — {temp}°C at noon; crowds shelter under the shade canopies' },
      line: { ko: '해가 낮게 내리쬐고 바닥의 돌이 뜨겁게 달아올랐습니다. 그늘을 찾는 발걸음만 빨라집니다.',
              en: 'The sun hangs low and harsh, the paving radiates heat, and every step hurries toward shade.' },
      tint: 'linear-gradient(180deg, rgba(255,165,60,.62), rgba(190,70,25,.34))'
    },
    C: {
      v: [100, 50, 100, 0],
      name: { ko: '초현대 빌딩숲', en: 'Hyper Tower Forest' },
      tag: { ko: '개발 극대화', en: 'Max development' },
      head: { ko: '{city} — 320층 타워 준공, 옛 거리는 타워 그늘에 묻혔다',
              en: '{city} — a 320-storey tower opens; the old street is buried in its shadow' },
      line: { ko: '유리 타워가 하늘을 가리고, 성문은 그 아래 작은 골동품처럼 남았습니다. 네온과 홀로그램이 밤을 대신합니다.',
              en: 'Glass towers swallow the sky; the old gate survives like a small antique beneath them, and neon replaces the night.' },
      tint: 'linear-gradient(180deg, rgba(125,110,255,.5), rgba(20,40,120,.42))'
    },
    D: {
      v: [0, 0, 50, 100],
      name: { ko: '전통 슬로우시티', en: 'Heritage Slow City' },
      tag: { ko: '전통 보존', en: 'Heritage first' },
      head: { ko: '{city} — 성문 아래 한옥 마을, 유네스코 ‘느린 도시’로 등재',
              en: '{city} — hanok quarter beneath the gate named a UNESCO slow city' },
      line: { ko: '기와지붕 아래로 조용한 사람들이 걷고, 하늘에는 작은 배달 드론만 천천히 떠 있습니다.',
              en: 'Quiet figures walk under tiled roofs; only small delivery drones cross the sky, slowly.' },
      tint: 'linear-gradient(180deg, rgba(255,215,155,.48), rgba(200,150,90,.26))'
    },
    E: {
      v: [100, 50, 0, 50],
      name: { ko: '무인 자동화 도시', en: 'Automated Empty City' },
      tag: { ko: '인구 급감', en: 'Population collapse' },
      head: { ko: '{city} — 유동인구 지수 {popidx}, 이제 청소 로봇만 밤을 지킨다',
              en: '{city} — footfall index {popidx}; only cleaning robots keep the night now' },
      line: { ko: '셔터 내린 가게와 풀이 자란 광장, 로봇이 혼자 바닥을 닦습니다. 벤치에는 한 사람만 남았습니다.',
              en: 'Shuttered shops, grass in the cracks of the plaza, a robot polishing the ground alone — one person left on a bench.' },
      tint: 'linear-gradient(180deg, rgba(150,165,185,.42), rgba(60,75,95,.32))'
    },
    F: {
      v: [100, 100, 50, 100],
      name: { ko: '기후 방벽 도시', en: 'Climate Shield City' },
      tag: { ko: '폭염·보존', en: 'Heat · heritage kept' },
      head: { ko: '{city} — 낮 최고 {temp}℃, 성문 위로 방재 돔이 닫혔다',
              en: '{city} — {temp}°C at noon; a heat dome closes over the old gate' },
      line: { ko: '그늘막과 안개 분사가 뜨거운 공기를 밀어내고, 센서가 성문의 온도와 습도를 살핍니다. 지킬 것은 지키고, 더위는 막아 냅니다.',
              en: 'Shade canopies and misting rings hold the heat back while sensors watch the gate’s stone — the old kept, the heat shut out.' },
      tint: 'linear-gradient(180deg, rgba(255,140,70,.55), rgba(255,205,120,.26))'
    },
    G: {
      v: [50, 0, 100, 100],
      name: { ko: '전통 축제 거리', en: 'Heritage Festival Street' },
      tag: { ko: '인구 회복·축제', en: 'Crowds · festival' },
      head: { ko: '{city} — 성문 앞 광장에 다시 사람이 넘친다, 유동인구 지수 {popidx}',
              en: '{city} — the plaza fills again: footfall index {popidx}' },
      line: { ko: '등불과 장터, 거리 공연이 이어지고 한복과 작업복이 섞여 걷습니다. 사람이 돌아오자 옛 거리도 스스로 살아났습니다.',
              en: 'Lanterns, stalls and street stages line the square; hanbok and work clothes mix in the crowd, and the old street wakes up because people came back.' },
      tint: 'linear-gradient(180deg, rgba(255,196,110,.5), rgba(235,120,80,.24))'
    },
    H: {
      v: [100, 100, 50, 0],
      name: { ko: '스모그 빌딩숲', en: 'Smog Tower Forest' },
      tag: { ko: '폭염·개발', en: 'Heat · max build' },
      head: { ko: '{city} — 붉은 하늘 아래 성문, 옛 거리는 흔적조차 남지 않았다',
              en: '{city} — under a red sky, the old street is gone without a trace' },
      line: { ko: '연무가 빌딩 사이를 흐르고 네온이 성문의 돌벽을 덮습니다. 더위와 개발이 함께 남긴, 무대 장치 같은 풍경입니다.',
              en: 'Smog drifts between towers and neon washes over the stone; heat and development leave a scene like a stage set.' },
      tint: 'linear-gradient(180deg, rgba(205,45,55,.55), rgba(95,20,65,.4))'
    },
    I: {
      v: [0, 100, 0, 50],
      name: { ko: '수풀에 잠긴 유적', en: 'Overgrown Ruins' },
      tag: { ko: '인구 소멸·방치', en: 'Emptied · overgrown' },
      head: { ko: '{city} — 유동인구 지수 {popidx}, 성문에는 덩굴만 남았다',
              en: '{city} — footfall index {popidx}; only vines are left on the gate' },
      line: { ko: '사람이 떠난 광장에 풀과 어린 나무가 들어왔습니다. 새 소리만 남은 자리에서 성문은 천천히 자연의 것이 되어 갑니다.',
              en: 'Grass and saplings move into the empty square; with only birdsong left, the gate slowly becomes part of nature again.' },
      tint: 'linear-gradient(180deg, rgba(110,150,110,.46), rgba(55,85,75,.3))'
    }
  };
  var SKEYS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];

  var VARS = [
    { id: 'ai',       em: '🤖', ko: 'AI 발전 정도',   en: 'AI development' },
    { id: 'climate',  em: '🌡️', ko: '기후 변화 정도', en: 'Climate change' },
    { id: 'pop',      em: '👥', ko: '인구수 변화 정도', en: 'Population change' },
    { id: 'heritage', em: '🏛️', ko: '전통 보존 정도', en: 'Heritage preservation' }
  ];
  /* 3단계 눈금: 0 · 50 · 100 */
  var LEVELS = [0, 50, 100];
  var LV = { ko: ['낮음', '보통', '높음'], en: ['Low', 'Mid', 'High'] };
  var DEFAULT = { ai: 100, climate: 0, pop: 100, heritage: 50 };

  var PRESETS = [
    { id: 'A', em: '🌱', ko: 'AI 생태도시', en: 'AI Eco-City' },
    { id: 'B', em: '🔥', ko: '기후위기 경고', en: 'Climate Alert' },
    { id: 'C', em: '🏙️', ko: '초현대 빌딩숲', en: 'Hyper Towers' },
    { id: 'D', em: '🏯', ko: '전통 슬로우시티', en: 'Slow Heritage' },
    { id: 'E', em: '🤖', ko: '무인 자동화 도시', en: 'Automated Empty' },
    { id: 'F', em: '🛡️', ko: '기후 방벽 도시', en: 'Climate Shield' },
    { id: 'G', em: '🏮', ko: '전통 축제 거리', en: 'Festival Street' },
    { id: 'H', em: '🌫️', ko: '스모그 빌딩숲', en: 'Smog Towers' },
    { id: 'I', em: '🌿', ko: '수풀에 잠긴 유적', en: 'Overgrown Ruins' }
  ];

  var UI = {
    ko: {
      mk: '🔮 2075 미래 시뮬레이터', sub: 'Future Simulator',
      back: '돌아가기', lang: 'EN',
      boxCity: '도시 · 명소', boxEra: '시대 비교', boxVars: '네 가지 변수 · 낮음·보통·높음', boxPreset: '시나리오 프리셋',
      eraPast: '1795 과거', eraNow: '2026 현재', eraFuture: '2075 미래',
      news: '2075년 가상 뉴스', pastK: '1795년 · 시간여행', nowK: '2026년 · 현재',
      mTemp: '예상 기온', mPop: '유동인구 지수', mAuto: '자동화율', mHeri: '전통 보존',
      hint: '각 변수를 낮음·보통·높음 세 단계 중 하나로 맞추면, 그 조합에 맞는 2075 시나리오로 사진과 가상 뉴스·지표가 함께 바뀝니다.',
      reset: '처음 값으로', detail: '이 명소 이야기 보기 →',
      foot: '이 화면의 2075년 풍경과 가상 뉴스는 AI가 상상해 만든 시나리오입니다. 실제 미래 예측이 아닙니다.',
      chip: '2075 미래', startBtn: '🔮 2075 미래 시뮬레이터 · 네 변수로 보는 미래',
      chipAria: '2075 미래 시뮬레이터 열기', chipTitle: '같은 자리의 2075년, 네 변수를 낮음·보통·높음으로 바꿔 보기',
      sceneBtn: '🔮 2075 미래 시뮬레이터', loading: '풍경을 불러오는 중…',
      deg: '℃'
    },
    en: {
      mk: '🔮 2075 Future Simulator', sub: 'Time Travel Korea 1795',
      back: 'Back', lang: 'KO',
      boxCity: 'City · Landmark', boxEra: 'Compare eras', boxVars: 'Four variables · low, mid, high', boxPreset: 'Scenario presets',
      eraPast: '1795 past', eraNow: '2026 now', eraFuture: '2075 future',
      news: '2075 Future News', pastK: '1795 · time travel', nowK: '2026 · present',
      mTemp: 'Projected temp.', mPop: 'Footfall index', mAuto: 'Automation', mHeri: 'Heritage kept',
      hint: 'Set each variable to low, mid or high, and the photo, future news and figures switch together to the matching 2075 scenario.',
      reset: 'Reset', detail: 'Read the place story →',
      foot: 'The 2075 landscape and headlines here are an AI-imagined scenario, not a real forecast.',
      chip: '2075 Future', startBtn: '🔮 2075 Future Simulator · four variables',
      chipAria: 'Open the 2075 future simulator', chipTitle: 'The same spot in 2075 — set four variables to low, mid or high',
      sceneBtn: '🔮 2075 Future Simulator', loading: 'Loading the landscape…',
      deg: '°C'
    }
  };

  var LANG = 'ko';
  var CITY = 'hanyang';
  var SCN = 'A';
  var ERA = 'future';
  var V = { ai: 100, climate: 0, pop: 100, heritage: 50 };
  var built = false, dom = {}, cur = 0, lastFocus = null, toastT = null;
  var rafPending = false, prefetched = {}, prefetchQueued = false;

  /* ---------------- helpers ---------------- */
  function pageLang() { return document.documentElement.lang === 'en' ? 'en' : 'ko'; }
  function T(k) { return (UI[LANG] && UI[LANG][k] != null) ? UI[LANG][k] : (UI.ko[k] || ''); }
  function L(o) { return (o && (o[LANG] != null ? o[LANG] : o.ko)) || ''; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function el(tag, cls) { var n = document.createElement(tag); if (cls) n.className = cls; return n; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function ga(name, params) {
    try {
      if (typeof window.gtag === 'function') {
        var p = { lang: LANG };
        if (params) for (var k in params) if (Object.prototype.hasOwnProperty.call(params, k)) p[k] = params[k];
        window.gtag('event', name, p);
      }
    } catch (e) {}
  }
  function toast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { dom.toast.classList.remove('on'); }, 2600);
  }

  /* ---------------- values → scenario / metrics ---------------- */
  function metrics() {
    var temp = 27.5 + V.climate * 0.145;
    var popIdx = clamp(Math.round(V.pop * 0.86 + V.ai * 0.12 - V.climate * 0.05), 0, 100);
    return {
      temp: temp.toFixed(1).replace(/\.0$/, '.0'),
      popIdx: popIdx,
      auto: Math.round(V.ai),
      heritage: Math.round(V.heritage)
    };
  }
  function levelIndex(v) {
    var best = 0, bestD = Infinity;
    for (var i = 0; i < LEVELS.length; i++) {
      var d = Math.abs(v - LEVELS[i]);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }
  function lvText(v) { return LV[LANG][levelIndex(v)]; }

  /* 네 변수의 3단계 조합 → 나리오 (위에서부터 먼저 맞는 규칙)
     a=AI, c=기후, p=인구, h=전통 보존 · 0 낮음 / 1 보통 / 2 높음 */
  function pickScenario() {
    var a = levelIndex(V.ai), c = levelIndex(V.climate),
        p = levelIndex(V.pop), h = levelIndex(V.heritage);
    if (c === 2 && h === 2) return 'F';              // 폭염 + 보존 → 기후 방벽
    if (c === 2 && h === 0 && a === 2) return 'H';   // 폭염 + 보존 없음 + AI → 스모그 빌딩숲
    if (c === 2 && p === 0 && a <= 1) return 'I';   // 빈 도시 + 폭염 → 수풀에 잠긴 유적
    if (c === 2) return 'B';                          // 폭염
    if (p === 0 && h === 2) return 'D';
    if (p === 0) return a === 2 ? 'E' : 'I';          // 빈 도시
    if (p === 2 && h === 2) return 'G';               // 사람 + 보존 → 축제
    if (h === 2) return a === 2 ? 'A' : 'D';
    if (h === 0) return 'C';                          // 보존 없음 → 빌딩숲
    return a >= 1 ? 'A' : 'D';
  }

  /* ---------------- shell ---------------- */
  function build() {
    if (built) return;
    built = true;
    dom.bar = el('div', 'fu-bar');
    dom.bar.innerHTML =
      '<div class="fu-brand"><span class="mk">🔮 <b>2075</b> <span class="mk-t"></span></span>' +
      '<span class="rule"></span><span class="sb"></span></div>' +
      '<button class="fu-btn" id="fuLang" type="button"></button>' +
      '<button class="fu-btn" id="fuClose" type="button"></button>';

    dom.body = el('div', 'fu-body');
    dom.body.innerHTML =
      '<div class="fu-stage" id="fuStage">' +
        '<img class="fu-img" id="fuImgA" alt="" decoding="async" fetchpriority="high">' +
        '<img class="fu-img" id="fuImgB" alt="" decoding="async" loading="lazy">' +
        '<div class="fu-tint" id="fuTint"></div>' +
        '<div class="fu-grade"></div>' +
        '<div class="fu-badge"><span class="fu-tag year" id="fuYear">2075</span>' +
        '<span class="fu-tag scn" id="fuScn"></span></div>' +
        '<div class="fu-news">' +
          '<div class="k" id="fuNewsK"></div>' +
          '<h2 class="fu-head" id="fuHead"></h2>' +
          '<ul class="fu-metrics" id="fuMetrics"></ul>' +
          '<p class="fu-line" id="fuLine"></p>' +
        '</div>' +
      '</div>' +
      '<div class="fu-panel">' +
        '<div class="fu-box"><h3><span class="h-city"></span></h3>' +
          '<div class="fu-tabs" id="fuCities"></div>' +
          '<p class="fu-place" id="fuPlace"></p></div>' +
        '<div class="fu-box"><h3><span class="h-era"></span></h3>' +
          '<div class="fu-tabs eras" id="fuEras"></div></div>' +
        '<div class="fu-box"><h3><span class="h-vars"></span></h3>' +
          '<div class="fu-sliders" id="fuSliders"></div>' +
          '<p class="fu-hint" id="fuHint"></p></div>' +
        '<div class="fu-box"><h3><span class="h-preset"></span></h3>' +
          '<div class="fu-presets" id="fuPresets"></div>' +
          '<div class="fu-actions"><button class="fu-btn" id="fuReset" type="button"></button></div></div>' +
        '<p class="fu-foot" id="fuFoot"></p>' +
      '</div>';

    dom.toast = el('div', 'fu-toast');
    dom.toast.id = 'fuToast';

    root.innerHTML = '';
    root.appendChild(dom.bar);
    root.appendChild(dom.body);
    root.appendChild(dom.toast);

    dom.lang = document.getElementById('fuLang');
    dom.close = document.getElementById('fuClose');
    dom.imgA = document.getElementById('fuImgA');
    dom.imgB = document.getElementById('fuImgB');
    dom.tint = document.getElementById('fuTint');
    dom.year = document.getElementById('fuYear');
    dom.scnTag = document.getElementById('fuScn');
    dom.newsK = document.getElementById('fuNewsK');
    dom.head = document.getElementById('fuHead');
    dom.metrics = document.getElementById('fuMetrics');
    dom.line = document.getElementById('fuLine');
    dom.cities = document.getElementById('fuCities');
    dom.place = document.getElementById('fuPlace');
    dom.eras = document.getElementById('fuEras');
    dom.sliders = document.getElementById('fuSliders');
    dom.hint = document.getElementById('fuHint');
    dom.presets = document.getElementById('fuPresets');
    dom.reset = document.getElementById('fuReset');
    dom.foot = document.getElementById('fuFoot');

    dom.lang.addEventListener('click', function () { toggleLang(); });
    dom.close.addEventListener('click', function () { close(); });
    dom.reset.addEventListener('click', function () {
      V = { ai: DEFAULT.ai, climate: DEFAULT.climate, pop: DEFAULT.pop, heritage: DEFAULT.heritage };
      syncSliders();
      setScenario(pickScenario(), true, 'reset');
      renderReadout();
    });

    /* city tabs */
    ORDER.forEach(function (ck) {
      var b = el('button');
      b.type = 'button';
      b.setAttribute('data-city', ck);
      b.setAttribute('data-testid', 'future-city-' + ck);
      b.addEventListener('click', function () {
        if (CITY === ck) return;
        CITY = ck;
        renderCities();
        renderReadout();
        syncEraButtons();
        ga('future_sim_change', { city: CITY, scenario: SCN, preset: 'city', era: ERA });
      });
      dom.cities.appendChild(b);
    });

    /* era tabs */
    [['past', 'eraPast'], ['now', 'eraNow'], ['future', 'eraFuture']].forEach(function (p) {
      var b = el('button');
      b.type = 'button';
      b.setAttribute('data-era', p[0]);
      b.setAttribute('data-testid', 'future-era-' + p[0]);
      b.addEventListener('click', function () {
        if (ERA === p[0]) return;
        ERA = p[0];
        syncEraButtons();
        renderReadout();
        ga('future_sim_change', { city: CITY, scenario: ERA === 'future' ? SCN : ERA, preset: 'era', era: ERA });
      });
      dom.eras.appendChild(b);
    });

    /* sliders — 0 / 50 / 100 세 눈금에만 멈추는 3단계 */
    VARS.forEach(function (v) {
      var wrap = el('div', 'fu-sl');
      var i0 = levelIndex(V[v.id]);
      wrap.innerHTML =
        '<div class="row"><span class="em">' + esc(v.em) + '</span>' +
        '<span class="nm">' + esc(v[LANG] || v.ko) + '</span>' +
        '<span class="val" id="fuVal-' + v.id + '">' + esc(LV[LANG][i0]) + '</span></div>';
      var inp = el('input');
      inp.type = 'range';
      inp.min = 0; inp.max = LEVELS.length - 1; inp.step = 1;
      inp.value = i0;
      inp.id = 'fuSl-' + v.id;
      inp.setAttribute('data-var', v.id);
      inp.setAttribute('data-levels', LEVELS.join('/'));
      inp.setAttribute('aria-label', v[LANG] || v.ko);
      inp.setAttribute('aria-valuetext', LV[LANG][i0]);
      inp.style.setProperty('--p', (i0 * 50) + '%');
      inp.addEventListener('input', function () {
        var i = +inp.value;
        V[v.id] = LEVELS[i];
        inp.style.setProperty('--p', (i * 50) + '%');
        inp.setAttribute('aria-valuetext', LV[LANG][i]);
        var val = document.getElementById('fuVal-' + v.id);
        if (val) val.textContent = LV[LANG][i];
        markStop(v.id, i);
        if (rafPending) return;
        rafPending = true;
        var run = function () {
          rafPending = false;
          SCN = pickScenario();
          ERA = 'future';
          renderReadout();
        };
        if (window.requestAnimationFrame) window.requestAnimationFrame(run); else setTimeout(run, 16);
      });
      inp.addEventListener('change', function () {
        ga('future_sim_change', { city: CITY, scenario: SCN, preset: 'slider', variable: v.id, value: V[v.id], level: levelIndex(V[v.id]), era: 'future' });
      });
      wrap.appendChild(inp);

      var stops = el('div', 'fu-stops');
      LEVELS.forEach(function (lv, i) {
        var sb = el('button', 'fu-stop');
        sb.type = 'button';
        sb.setAttribute('data-var', v.id);
        sb.setAttribute('data-level', String(i));
        sb.textContent = LV.ko[i];
        sb.addEventListener('click', function () { setLevel(v.id, i, true); });
        stops.appendChild(sb);
      });
      wrap.appendChild(stops);
      dom.sliders.appendChild(wrap);
    });
    syncStopLabels();

    /* presets */
    PRESETS.forEach(function (p) {
      var b = el('button');
      b.type = 'button';
      b.setAttribute('data-preset', p.id);
      b.setAttribute('data-testid', 'future-preset-' + p.id);
      b.addEventListener('click', function () {
        var t = SCEN[p.id].v;
        VARS.forEach(function (v, i) { V[v.id] = t[i]; });
        syncSliders();
        setScenario(p.id, true, null);
        renderReadout();
        ga('future_sim_change', { city: CITY, scenario: p.id, preset: p.id, era: 'future' });
      });
      dom.presets.appendChild(b);
    });

    dom.lang.textContent = T('lang');
    dom.close.textContent = '✕ ' + T('back');
    dom.hint.textContent = T('hint');
    dom.reset.textContent = T('reset');
    dom.foot.textContent = T('foot');

    buildStaticLabels();
  }

  function buildStaticLabels() {
    var sb = root.querySelector('.fu-brand .sb');
    if (sb) sb.textContent = T('sub');
    var mk = root.querySelector('.fu-brand .mk-t');
    if (mk) mk.textContent = LANG === 'ko' ? '미래 시뮬레이터' : 'Future Simulator';
    var q = function (sel, txt) { var n = root.querySelector(sel); if (n) n.textContent = txt; };
    q('.h-city', T('boxCity'));
    q('.h-era', T('boxEra'));
    q('.h-vars', T('boxVars'));
    q('.h-preset', T('boxPreset'));
    if (dom.lang) dom.lang.textContent = T('lang');
    if (dom.close) dom.close.textContent = '✕ ' + T('back');
    if (dom.hint) dom.hint.textContent = T('hint');
    if (dom.reset) dom.reset.textContent = T('reset');
    if (dom.foot) dom.foot.textContent = T('foot');
    VARS.forEach(function (v) {
      var row = root.querySelector('#fuSl-' + v.id);
      var nm = row && row.parentNode.querySelector('.nm');
      if (nm) nm.textContent = v[LANG] || v.ko;
      if (row) row.setAttribute('aria-label', v[LANG] || v.ko);
    });
    PRESETS.forEach(function (p) {
      var b = root.querySelector('#fuPresets [data-preset="' + p.id + '"]');
      if (b) b.textContent = p.em + ' ' + (p[LANG] || p.ko);
    });
    syncStopLabels();
    syncEntryLabels();
  }

  /* 3단계 눈금 라벨 (낮음·보통·높음 / Low·Mid·High) */
  function syncStopLabels() {
    LEVELS.forEach(function (lv, i) {
      Array.prototype.forEach.call(root.querySelectorAll('.fu-stop[data-level="' + i + '"]'), function (b) {
        b.textContent = LV[LANG][i];
      });
    });
    VARS.forEach(function (v) {
      var inp = document.getElementById('fuSl-' + v.id);
      if (inp) inp.setAttribute('aria-valuetext', LV[LANG][levelIndex(V[v.id])]);
      var val = document.getElementById('fuVal-' + v.id);
      if (val) val.textContent = LV[LANG][levelIndex(V[v.id])];
      markStop(v.id, levelIndex(V[v.id]));
    });
  }
  function markStop(id, i) {
    Array.prototype.forEach.call(root.querySelectorAll('.fu-stop[data-var="' + id + '"]'), function (b) {
      b.setAttribute('aria-pressed', +b.getAttribute('data-level') === i ? 'true' : 'false');
    });
  }
  function setLevel(id, i, track) {
    if (!(id in V)) return;
    V[id] = LEVELS[clamp(i, 0, LEVELS.length - 1)];
    syncSliders();
    SCN = pickScenario();
    ERA = 'future';
    renderReadout();
    if (track) ga('future_sim_change', { city: CITY, scenario: SCN, preset: 'level', variable: id, value: V[id], level: levelIndex(V[id]), era: 'future' });
  }

  function syncEntryLabels() {
    var chip = document.getElementById('futureEntryMap');
    if (chip) {
      var tx = chip.querySelector('.ex-tx');
      if (tx) tx.textContent = LANG === 'ko' ? '2075 미래' : '2075 Future';
      chip.setAttribute('aria-label', T('chipAria'));
      chip.title = T('chipTitle');
    }
    var st = document.getElementById('futureEntryStart');
    if (st) st.textContent = T('startBtn');
    var sc = document.getElementById('futureEntryScene');
    if (sc) {
      var t = sc.querySelector('.tx');
      if (t) t.textContent = LANG === 'ko' ? '2075' : '2075';
      sc.setAttribute('aria-label', T('sceneBtn'));
      sc.title = T('sceneBtn');
    }
  }

  /* ---------------- render ---------------- */
  function syncSliders() {
    VARS.forEach(function (v) {
      var i = levelIndex(V[v.id]);
      var inp = document.getElementById('fuSl-' + v.id);
      if (inp) {
        inp.value = i;
        inp.style.setProperty('--p', (i * 50) + '%');
        inp.setAttribute('aria-valuetext', LV[LANG][i]);
      }
      var val = document.getElementById('fuVal-' + v.id);
      if (val) val.textContent = LV[LANG][i];
      markStop(v.id, i);
    });
  }

  function renderCities() {
    Array.prototype.forEach.call(dom.cities.children, function (b) {
      var ck = b.getAttribute('data-city');
      b.setAttribute('aria-pressed', ck === CITY ? 'true' : 'false');
      b.textContent = L(CITIES[ck].name);
    });
  }
  function syncEraButtons() {
    Array.prototype.forEach.call(dom.eras.children, function (b) {
      var e = b.getAttribute('data-era');
      b.setAttribute('aria-pressed', e === ERA ? 'true' : 'false');
      var label = e === 'past' ? T('eraPast') : e === 'now' ? T('eraNow') : T('eraFuture');
      var parts = label.split(' ');
      b.innerHTML = '<span class="yr">' + esc(parts[0]) + '</span>' + esc(parts.slice(1).join(' '));
    });
  }

  function scenarioImg(ck, s) { return 'assets/future/' + CITIES[ck].key + '_' + s + '.webp'; }
  function eraImg() {
    var c = CITIES[CITY];
    if (ERA === 'past') return 'assets/scenes/' + c.place + '_1.jpg';
    if (ERA === 'now') return 'assets/now/' + c.place + '_1.jpg';
    return scenarioImg(CITY, SCN);
  }

  /* crossfade between two image layers */
  function showImg(src, alt) {
    var layers = [dom.imgA, dom.imgB];
    var vis = layers[cur], next = layers[1 - cur];
    dom.imgA.alt = alt || '';
    if (vis.getAttribute('src') === src && vis.classList.contains('on')) return;
    var swapped = false;
    function swap() {
      if (swapped) return;
      swapped = true;
      next.classList.add('on', 'ready');
      vis.classList.remove('on');
      cur = 1 - cur;
    }
    next.onload = swap;
    next.onerror = function () { if (dom.toast) toast(T('loading')); };
    if (next.getAttribute('src') === src && next.complete && next.naturalWidth) { swap(); return; }
    next.src = src;
    if (next.complete && next.naturalWidth) swap();
  }

  function renderReadout() {
    if (!built) return;
    var c = CITIES[CITY];
    var m = metrics();
    renderCities();
    syncEraButtons();
    dom.place.innerHTML = '<span class="pin">📍</span><b>' + esc(L(c.site)) + '</b><span>· ' + esc(L(c.name)) + '</span>';
    dom.foot.textContent = T('foot');

    var alt = L(c.site) + ' · ' + (ERA === 'future' ? '2075 ' + L(SCEN[SCN].name) : ERA === 'past' ? '1795' : '2026');
    showImg(eraImg(), alt);

    if (ERA === 'future') {
      dom.year.textContent = '2075';
      dom.scnTag.textContent = L(SCEN[SCN].name);
      dom.scnTag.style.display = '';
      dom.tint.style.background = SCEN[SCN].tint;
      dom.tint.style.opacity = '1';
      dom.newsK.textContent = T('news') + ' · ' + L(SCEN[SCN].tag);
      dom.head.textContent = L(SCEN[SCN].head)
        .replace('{city}', L(c.town))
        .replace('{temp}', m.temp)
        .replace('{auto}', m.auto)
        .replace('{heritage}', m.heritage)
        .replace('{popidx}', m.popIdx);
      dom.metrics.innerHTML =
        '<li class="hero"><span class="lb">' + esc(T('mTemp')) + '</span><span class="vl">' + esc(m.temp) + esc(T('deg')) + '</span></li>' +
        '<li><span class="lb">' + esc(T('mPop')) + '</span><span class="vl">' + m.popIdx + '</span></li>' +
        '<li><span class="lb">' + esc(T('mAuto')) + '</span><span class="vl">' + m.auto + '%</span></li>' +
        '<li><span class="lb">' + esc(T('mHeri')) + '</span><span class="vl">' + m.heritage + '%</span></li>';
      dom.line.textContent = L(SCEN[SCN].line);
    } else {
      dom.year.textContent = ERA === 'past' ? '1795' : '2026';
      dom.scnTag.style.display = 'none';
      dom.tint.style.opacity = '0';
      dom.newsK.textContent = ERA === 'past' ? T('pastK') : T('nowK');
      dom.head.textContent = (ERA === 'past' ? (LANG === 'ko' ? '1795년, ' : 'In 1795, ') : (LANG === 'ko' ? '2026년, ' : 'In 2026, ')) + L(c.site);
      dom.metrics.innerHTML = '';
      dom.line.textContent = ERA === 'past' ? L(c.past) : L(c.now);
    }

    Array.prototype.forEach.call(dom.presets.children, function (b) {
      b.classList.toggle('on', ERA === 'future' && b.getAttribute('data-preset') === SCN);
    });

    prefetch();
  }

  function setScenario(s, force, preset) {
    if (!SCEN[s]) return;
    var changed = s !== SCN;
    SCN = s;
    if (changed || force) {
      if (ERA !== 'future' && changed) ERA = 'future';
      renderReadout();
    }
  }

  function prefetch() {
    if (prefetchQueued) return;
    var c = CITIES[CITY];
    var list = [scenarioImg(c.key, SCN)];
    SKEYS.forEach(function (k) { list.push(scenarioImg(c.key, k)); });
    list = list.filter(function (src) { return !prefetched[src]; });
    if (!list.length) return;
    list.forEach(function (src) { prefetched[src] = true; });
    prefetchQueued = true;
    var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 600); };
    idle(function () {
      prefetchQueued = false;
      list.forEach(function (src) {
        var im = new Image();
        im.decoding = 'async';
        im.src = src;
      });
    });
  }

  /* ---------------- open / close ---------------- */
  function open(opts) {
    opts = opts || {};
    build();
    lastFocus = document.activeElement;
    LANG = pageLang();
    ERA = 'future';
    if (opts.city && CITIES[opts.city]) CITY = opts.city;
    else if (!opts.city) {
      try { var appCity = window.__hanyang && window.__hanyang.city && window.__hanyang.city(); if (appCity && CITIES[appCity]) CITY = appCity; } catch (e) {}
    }
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    var st = document.getElementById('start');
    if (st) st.classList.add('hidden');
    buildStaticLabels();
    syncSliders();
    syncEntryLabels();
    SCN = pickScenario();
    renderReadout();
    syncEraButtons();
    try {
      var u = new URL(location.href);
      u.searchParams.set('view', 'future');
      u.searchParams.set('city', CITY);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    ga('future_open', { entry: opts.entry || (opts.gesture ? 'button' : 'url'), city: CITY, lang: LANG });
  }

  function close() {
    if (!root.classList.contains('open')) return;
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    try {
      var u = new URL(location.href);
      u.searchParams.delete('view');
      u.searchParams.delete('city');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    var st = document.getElementById('start');
    if (st && !document.body.classList.contains('playing')) st.classList.remove('hidden');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  function toggleLang() {
    var next = LANG === 'en' ? 'ko' : 'en';
    LANG = next;
    if (window.__hanyang && window.__hanyang.setLang) {
      var r = window.__hanyang.setLang(next);
      if (r && r.then) r.then(refreshLang, refreshLang);
      else refreshLang();
    } else {
      refreshLang();
    }
  }
  function refreshLang() {
    LANG = pageLang();
    if (!built) return;
    buildStaticLabels();
    renderReadout();
  }

  /* ---------------- scene-screen shortcut ---------------- */
  var PLACE_CITY = {};
  ORDER.forEach(function (k) { PLACE_CITY[CITIES[k].place] = k; });

  function syncSceneShortcut() {
    var btn = document.getElementById('futureEntryScene');
    if (!btn) return;
    var pid = null;
    try { pid = (window.__hanyang && window.__hanyang.current && window.__hanyang.current()) || null; } catch (e) {}
    var ck = pid && PLACE_CITY[pid];
    if (ck) {
      btn.hidden = false;
      btn.setAttribute('data-city', ck);
    } else {
      btn.hidden = true;
      btn.removeAttribute('data-city');
    }
  }

  /* ---------------- boot ---------------- */
  function boot() {
    LANG = pageLang();
    build();

    ['#futureEntryStart', '#futureEntryMap'].forEach(function (sel) {
      var b = document.querySelector(sel);
      if (b) b.addEventListener('click', function (e) {
        e.preventDefault();
        var st = document.querySelector('.citypick [aria-pressed="true"]');
        var ck = st && st.getAttribute('data-city');
        open({ gesture: true, entry: sel === '#futureEntryMap' ? 'map' : 'start', city: (ck && CITIES[ck]) ? ck : null });
      });
    });

    var scBtn = document.getElementById('futureEntryScene');
    if (scBtn) scBtn.addEventListener('click', function () {
      var ck = scBtn.getAttribute('data-city');
      open({ gesture: true, entry: 'scene', city: ck || null });
    });

    /* the named place of a scene → show/hide the 2075 shortcut */
    var scName = document.getElementById('scName');
    if (scName && 'MutationObserver' in window) {
      new MutationObserver(syncSceneShortcut).observe(scName, { childList: true, characterData: true, subtree: true });
    }
    var sceneScreen = document.getElementById('sceneScreen');
    if (sceneScreen && 'MutationObserver' in window) {
      new MutationObserver(syncSceneShortcut).observe(sceneScreen, { attributes: true, attributeFilter: ['class'] });
    }
    syncSceneShortcut();

    /* language follows the site (start screen EN/KO button, ?lang=en) */
    if ('MutationObserver' in window) {
      new MutationObserver(function () {
        var l = pageLang();
        if (l !== LANG) {
          LANG = l;
          if (root.classList.contains('open')) refreshLang();
          else syncEntryLabels();
        }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    /* keep the walking game from moving while this screen is open */
    var GAME_KEYS = /^(ArrowUp|ArrowDown|ArrowLeft|ArrowRight|w|a|s|d|e|W|A|S|D|E| )$/;
    document.addEventListener('keydown', function (e) {
      if (!root.classList.contains('open')) return;
      if (e.key === 'Escape') { close(); return; }
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'button' || tag === 'textarea') return;
      if (GAME_KEYS.test(e.key)) e.stopPropagation();
    }, true);

    /* deep link: ?view=future[&city=...] */
    var q = null;
    try { q = new URL(location.href).searchParams; } catch (e) {}
    if (q && q.get('view') === 'future') {
      var ck2 = q.get('city');
      open({ entry: 'url', city: (ck2 && CITIES[ck2]) ? ck2 : null });
    }
  }

  window.__future = {
    open: open, close: close, lang: function () { return LANG; }, setLang: function (l) { LANG = (l === 'en') ? 'en' : 'ko'; refreshLang(); },
    state: function () { return { city: CITY, scenario: SCN, era: ERA, values: V, metrics: metrics() }; },
    scenario: function () { return SCN; }, values: function () { return V; },
    setValues: function (vals) {
      VARS.forEach(function (v) { if (vals[v.id] != null) V[v.id] = LEVELS[levelIndex(clamp(+vals[v.id], 0, 100))]; });
      syncSliders(); setScenario(pickScenario(), true, null); renderReadout();
      return SCN;
    },
    setLevels: function (lv) { return window.__future.setValues(lv); },
    scenarioOf: function (vals) {
      var save = { ai: V.ai, climate: V.climate, pop: V.pop, heritage: V.heritage };
      VARS.forEach(function (v) { if (vals[v.id] != null) V[v.id] = LEVELS[levelIndex(clamp(+vals[v.id], 0, 100))]; });
      var s = pickScenario();
      V = save;
      return s;
    },
    setCity: function (ck) { if (!CITIES[ck]) return; CITY = ck; renderReadout(); },
    setEra: function (e) { if (['past', 'now', 'future'].indexOf(e) < 0) return; ERA = e; syncEraButtons(); renderReadout(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
