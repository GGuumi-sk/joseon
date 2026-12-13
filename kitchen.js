/* ============================================================
   시간여행 주방 · Time Travel Kitchen   (index.html?view=kitchen)
   - 1795 한양·광주목·수원·전주부 / 2026 서울·광주·수원·전주 대표 음식 24가지
   - 재료·도구를 순서대로 눌러 한 그릇을 완성하는 미니게임
   - KO/EN, localStorage 도감, GA4 kitchen_open / dish_cook / dish_complete
   ============================================================ */
(function () {
  'use strict';

  var root = document.getElementById('kitchen');
  if (!root) return;

  var DATA = null, DATA_PROMISE = null;
  var LANG = 'ko';
  var st = {
    city: 'hanyang', era: 'past', dish: null, step: 0, wrongs: 0,
    tiles: [], done: [], view: 'menu', hintOpen: false, locked: false, returnFocus: null
  };
  var TONES = {
    tangpyeongchae: ['#e6eed4', '#a3b57c', '#557a34'],
    seolleongtang: ['#f7f2e7', '#d6c6ab', '#a8875a'],
    sinseollo: ['#ecd6a9', '#a8773d', '#7d3a2a'],
    seoul_bulgogi: ['#b06a3f', '#5a2f16', '#3f6b3a'],
    bindaetteok: ['#eec66f', '#a9711f', '#557a34'],
    tteokbokki: ['#e4734a', '#8f2318', '#e8dcc0'],
    gari_gui: ['#a05c33', '#4e2512', '#4f7a45'],
    mandu: ['#e6dcc6', '#9b6d3f', '#4e7a4a'],
    hwayangjeok: ['#8c4a2a', '#d8a13a', '#4e7a45'],
    yakgwa: ['#c0792c', '#f0c96a', '#8a4a1c'],
    suwon_galbi: ['#6e2f18', '#c07a3a', '#57803f'],
    suwon_tongdak: ['#c58a35', '#f0c469', '#7a4a22'],
    jidung_sundae: ['#e8e2d6', '#8a5a4a', '#5d7a4a'],
    goldongban: ['#e9e3d2', '#7f9a4a', '#a8412c'],
    jang_gukbap: ['#f3ece0', '#c8b28e', '#6f8a4a'],
    deun_takju: ['#f2e6cf', '#c9a86a', '#8a5a2a'],
    jeonju_bibimbap: ['#efe6d4', '#8a9b45', '#b23a22'],
    jeonju_kongnamul: ['#f4eee2', '#cfd18a', '#4f7a3a'],
    jeonju_moju: ['#f0e4cd', '#c9a86a', '#8a5a2a'],
    busan_pajeon: ['#d8b45a', '#3f7a3a', '#7a4a22'],
    busan_onjeong_egg: ['#e8ddc8', '#c9a86a', '#6d7a6a'],
    busan_goldongmyeon: ['#e6dcc0', '#9bb46a', '#b0742a'],
    busan_dwaeji_gukbap: ['#e9e1d2', '#b8765a', '#4f7a3a'],
    busan_milmyeon: ['#dcd2b8', '#c9a86a', '#b04a3a'],
    busan_eomuk: ['#e3bd6a', '#f0d9a0', '#7a8a5a'],
    yukjeon: ['#f0d089', '#b98a35', '#8a5a2a'],
    barley_rice: ['#dfd2a8', '#8a7c46', '#4f7a3a'],
    oritang: ['#6f4b2f', '#33200f', '#4f7a3a'],
    sangchu_twigim: ['#e9c778', '#a5792b', '#4f7a3a'],
    songjeong_tteokgalbi: ['#9b5b33', '#45230f', '#5d7f45']
  };
  var TOTAL = 30;
  var KEY = 'ttk_done_v1';

  /* ---------- language ---------- */
  function pageLang() { return (document.documentElement.lang === 'en') ? 'en' : 'ko'; }
  function tr(obj) { return (obj && (obj[LANG] != null ? obj[LANG] : obj.ko)) || ''; }

  var UI = {
    ko: {
      brand: '시간여행 주방', sub: 'TIME TRAVEL KITCHEN',
      back: '돌아가기', backAria: '주방을 닫고 시간여행으로 돌아가기',
      lang: 'EN', langTitle: 'View in English',
      coll: '요리 도감', collAria: '요리 도감 진행 상황',
      kicker: '1795년 한양·광주목·수원·전주부·동래부 → 2026년 서울·광주·수원·전주·부산',
      title: '한 그릇으로 만나는 시간여행',
      lead: '시대를 고르고, 그 시대 사람들이 먹던 음식을 직접 차려 보세요. 재료와 도구를 순서대로 누르면 솥이 끓어오르고, 마지막에는 한 그릇이 완성됩니다.',
      cityAria: '도시 고르기', eraAria: '시대 고르기', dishesAria: '음식 고르기',
      eraPast: '1795년', eraNow: '2026년',
      eraPastSub: '· 조선의 부엌', eraNowSub: '· 오늘의 부엌',
      eraPastLong: '1795년, 조선의 부엌', eraNowLong: '2026년, 오늘의 부엌',
      cityHanyang: '한양 · 서울', cityGwangju: '광주목 · 광주', citySuwon: '화성유수부 · 수원', cityJeonju: '전주부 · 전주', cityBusan: '동래부 · 부산',
      lineHanyang: '1795년 한양 · 2026년 서울', lineGwangju: '1795년 광주목 · 2026년 광주광역시', lineSuwon: '1795년 화성유수부 · 2026년 수원시', lineJeonju: '1795년 전주부 · 2026년 전주시', lineBusan: '1795년 동래부 · 2026년 부산광역시',
      dishesN: '음식 {n}가지',
      flagDone: '완성', flagNew: '도전',
      openDish: '{name} 만들기',
      collLabel: '요리 도감', collCount: '{n} / {b} 그릇',
      src: '음식의 유래와 조리 순서는 한국민족문화대백과사전, 향토문화전자대전, 지자체·언론 자료를 참고해 정리했습니다. 조리 순서는 체험을 위해 간추린 것입니다.',
      loadFail: '음식 정보를 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.', loading: '부엌을 준비하는 중…', retry: '다시 시도',
      stepLabel: '단계', menuBtn: '음식 목록', playAria: '{name} 조리',
      nextQ: '다음에 무엇을 할까요?', qSub: '순서대로 눌러 보세요',
      gauge: '조리 진행', statusIdle: '솥이 아직 차갑습니다. 첫 재료를 골라 보세요.',
      hint: '레시피', hintHide: '접기', hintTitle: '이 음식의 순서', hintAria: '레시피 순서 보기',
      wrongH: '어이쿠', nudge: '두 번 틀렸습니다. 레시피를 펼쳐 순서를 확인해 보세요.',
      complete: '완성!', completeSub: '한 그릇이 차려졌습니다', rewardAria: '요리 완성',
      historyH: '음식의 유래', tipH: '2026년, 이 맛을 만나려면',
      badge: '요리 도감', badgeOf: '{n} / {b} 그릇',
      again: '한 번 더', other: '다른 음식', closeRw: '닫기',
      sayDone: '좋습니다. {n}단계까지 마쳤습니다.',
      doneToast: '도감에 한 그릇을 더했습니다.',
      wPast1: '아직 솥이 달궈지지 않았소!', wPast2: '허허, 순서가 틀렸구먼. ‘{next}’부터 하시오.',
      wNow1: '잠깐! 아직 그 차례가 아니에요.', wNow2: '잠깐! ‘{next}’부터 해야죠!',
      potCold: '솥이 식어 있습니다', potWarm: '불이 오릅니다', potHot: '잘 익어 갑니다', potDone: '완성입니다'
    },
    en: {
      brand: 'Time Travel Kitchen', sub: '1795 · 2026',
      back: 'Back', backAria: 'Close the kitchen and return to the travel',
      lang: 'KO', langTitle: '한국어로 보기',
      coll: 'Collection', collAria: 'Dish collection progress',
      kicker: '1795 Hanyang, Gwangju-mok, Suwon, Jeonju-bu & Dongnae-bu → 2026 Seoul, Gwangju, Suwon, Jeonju & Busan',
      title: 'A time travel in one bowl',
      lead: 'Pick an era and cook what its people ate. Tap the ingredients and tools in order, the pot comes to life, and a finished dish is served at the end.',
      cityAria: 'Choose a city', eraAria: 'Choose an era', dishesAria: 'Choose a dish',
      eraPast: '1795', eraNow: '2026',
      eraPastSub: '· Joseon kitchen', eraNowSub: "· today's kitchen",
      eraPastLong: '1795, a Joseon kitchen', eraNowLong: '2026, a kitchen today',
      cityHanyang: 'Hanyang · Seoul', cityGwangju: 'Gwangju-mok · Gwangju', citySuwon: 'Hwaseong · Suwon', cityJeonju: 'Jeonju-bu · Jeonju', cityBusan: 'Dongnae-bu · Busan',
      lineHanyang: '1795 Hanyang · 2026 Seoul', lineGwangju: '1795 Gwangju-mok · 2026 Gwangju', lineSuwon: '1795 Hwaseong Yusubu · 2026 Suwon', lineJeonju: '1795 Jeonju-bu · 2026 Jeonju', lineBusan: '1795 Dongnae-bu · 2026 Busan',
      dishesN: '{n} dishes',
      flagDone: 'Done', flagNew: 'To cook',
      openDish: 'Cook {name}',
      collLabel: 'Recipe collection', collCount: '{n} / {b} dishes',
      src: 'Dish histories and cooking orders draw on the Encyclopedia of Korean Culture, regional-culture archives and city and press sources; the steps are simplified for the game.',
      loadFail: 'The dishes could not be loaded. Please open the kitchen again in a moment.', loading: 'Setting the kitchen…', retry: 'Try again',
      stepLabel: 'Step', menuBtn: 'Dishes', playAria: 'Cooking {name}',
      nextQ: 'What comes next?', qSub: 'Tap them in the right order',
      gauge: 'Cooking', statusIdle: 'The pot is still cold. Choose the first ingredient.',
      hint: 'Recipe', hintHide: 'Hide', hintTitle: 'The order for this dish', hintAria: 'Show the recipe order',
      wrongH: 'Not quite', nudge: 'Two misses — open the recipe to check the order.',
      complete: 'Ready!', completeSub: 'Your dish is served', rewardAria: 'Dish complete',
      historyH: 'Where it comes from', tipH: 'Taste it in 2026',
      badge: 'Collection', badgeOf: '{n} / {b} dishes',
      again: 'Cook again', other: 'Another dish', closeRw: 'Close',
      sayDone: 'Good — step {n} is done.',
      doneToast: 'One more dish in your collection.',
      wPast1: 'The pot is not hot yet!', wPast2: 'Easy there — start with “{next}”.',
      wNow1: 'Hold on — not that one yet!', wNow2: 'Hey, “{next}” comes first!',
      potCold: 'The pot is cold', potWarm: 'The heat is rising', potHot: 'Cooking nicely', potDone: 'Done'
    }
  };
  function T(k, vars) {
    var s = (UI[LANG] && UI[LANG][k]) || (UI.ko[k] || '');
    if (vars) Object.keys(vars).forEach(function (key) { s = s.split('{' + key + '}').join(vars[key]); });
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(s, r) { return (r || root).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); }
  function ga(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {}
  }

  /* ---------- collection ---------- */
  function loadDone() {
    var a = [];
    try { a = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { a = []; }
    if (!Array.isArray(a)) a = [];
    st.done = a.filter(function (x) { return typeof x === 'string'; });
  }
  function saveDone() { try { localStorage.setItem(KEY, JSON.stringify(st.done)); } catch (e) {} }
  function isDone(id) { return st.done.indexOf(id) !== -1; }
  function doneCount() { return st.done.length; }

  /* ---------- data ---------- */
  function loadData() {
    if (DATA) return Promise.resolve(DATA);
    if (DATA_PROMISE) return DATA_PROMISE;
    DATA_PROMISE = fetch('assets/kitchen.json?v=20261204a', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || !j.dishes || !j.dishes.length) throw new Error('empty');
        DATA = j;
        TOTAL = j.dishes.length;
        return DATA;
      })
      .catch(function (e) { DATA_PROMISE = null; throw e; });
    return DATA_PROMISE;
  }
  function dishById(id) {
    if (!DATA) return null;
    for (var i = 0; i < DATA.dishes.length; i++) if (DATA.dishes[i].id === id) return DATA.dishes[i];
    return null;
  }
  function listFor(city, era) {
    if (!DATA) return [];
    return DATA.dishes.filter(function (d) { return d.city === city && d.era === era; });
  }

  /* ============================================================
     SHELL
     ============================================================ */
  function buildShell() {
    root.innerHTML =
      '<div class="tk-bar">' +
        '<button class="tk-back" id="tkBack" type="button"><span class="ic">‹</span><span class="tx" data-tk="back"></span></button>' +
        '<div class="tk-brand"><span class="mk">🍲 <span data-tk="brand"></span></span>' +
          '<span class="rule"></span><span class="sb" data-tk="sub"></span></div>' +
        '<div class="tk-tools">' +
          '<button class="tk-pill tk-coll-pill" id="tkCollPill" type="button"><span data-tk="coll"></span> <b id="tkCollN">0/30</b></button>' +
          '<button class="tk-pill" id="tkLang" type="button"></button>' +
        '</div>' +
      '</div>' +
      '<div class="tk-scroll" id="tkScroll">' +
        '<section class="tk-view" id="tkMenu" aria-live="polite">' +
          '<div class="tk-wrap">' +
            '<div class="tk-kicker" data-tk="kicker"></div>' +
            '<h1 class="tk-h1" data-tk="title"></h1>' +
            '<p class="tk-lead" data-tk="lead"></p>' +
            '<div class="tk-pickers">' +
              '<div class="tk-cities" id="tkCities" role="group"></div>' +
              '<div class="tk-eras" id="tkEras" role="group"></div>' +
            '</div>' +
            '<div class="tk-era-line" id="tkEraLine"></div>' +
            '<div class="tk-dishes" id="tkDishes"></div>' +
            '<div class="tk-collect">' +
              '<div class="lb"><b data-tk="collLabel"></b> · <span id="tkCollText"></span></div>' +
              '<div class="tk-dots" id="tkDots"></div>' +
            '</div>' +
            '<p class="tk-src" data-tk="src"></p>' +
          '</div>' +
        '</section>' +
        '<section class="tk-view" id="tkPlay">' +
          '<div class="tk-wrap">' +
            '<div class="tk-play-head">' +
              '<div class="tt">' +
                '<div class="step-chip"><span data-tk="stepLabel"></span> <b id="tkStepN">1 / 4</b></div>' +
                '<h2 id="tkDishName"></h2>' +
                '<div class="rm" id="tkDishRoman"></div>' +
                '<p class="tk-dish-sub" id="tkDishSub"></p>' +
              '</div>' +
              '<button class="tk-menu-btn" id="tkToMenu" type="button" data-tk="menuBtn"></button>' +
            '</div>' +
            '<div class="tk-play-grid">' +
              '<div class="tk-stage" id="tkStage">' +
                '<div class="tk-pot" id="tkPot">' +
                  '<div class="tk-steam"><i></i><i></i><i></i></div>' +
                  '<div class="tk-pan"><span class="tk-handle l"></span><span class="tk-handle r"></span>' +
                    '<div class="tk-food"></div></div>' +
                  '<div class="tk-heat"><i></i><i></i><i></i></div>' +
                '</div>' +
                '<div class="tk-gauge-row"><span data-tk="gauge"></span><b id="tkPct">0%</b></div>' +
                '<div class="tk-gauge"><i></i></div>' +
                '<p class="tk-status idle" id="tkStatus"></p>' +
              '</div>' +
              '<div class="tk-side">' +
                '<div class="tk-q"><div><h3 data-tk="nextQ"></h3><span class="sub" data-tk="qSub"></span></div>' +
                  '<button class="tk-hint-btn" id="tkHintBtn" type="button" aria-expanded="false"><span>💡</span> <span id="tkHintLabel"></span></button></div>' +
                '<div class="tk-hint" id="tkHint" hidden><div class="hh" data-tk="hintTitle"></div><ol id="tkHintList"></ol></div>' +
                '<div class="tk-tiles" id="tkTiles"></div>' +
                '<div class="tk-say" id="tkSayRow"><span class="dot"></span><span id="tkSay"></span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>' +
      '<div class="tk-reward" id="tkReward" role="dialog" aria-modal="true" aria-labelledby="tkRwName">' +
        '<div class="tk-rw" id="tkRw"></div>' +
      '</div>' +
      '<div class="tk-bubble" id="tkBubble" role="status" aria-live="polite"><b></b><span></span></div>';

    $('#tkBack').addEventListener('click', function () {
      if (st.view === 'play') { showMenu(); } else { close(); }
    });
    $('#tkLang').addEventListener('click', function () { setLang(LANG === 'ko' ? 'en' : 'ko'); });
    $('#tkCollPill').addEventListener('click', function () { showMenu(); });
    $('#tkToMenu').addEventListener('click', function () { showMenu(); });
    $('#tkHintBtn').addEventListener('click', toggleHint);
    $('#tkReward').addEventListener('click', function (e) { if (e.target === this) dismissReward(); });
  }

  function syncTexts() {
    $$('[data-tk]', root).forEach(function (n) {
      var k = n.getAttribute('data-tk');
      if (n.closest('#tkReward')) return; /* reward is rendered per dish */
      n.textContent = T(k);
    });
    var lb = $('#tkLang');
    if (lb) { lb.textContent = T('lang'); lb.title = T('langTitle'); lb.setAttribute('aria-label', T('langTitle')); }
    var back = $('#tkBack');
    if (back) back.setAttribute('aria-label', T('backAria'));
    var cp = $('#tkCollPill');
    if (cp) cp.setAttribute('aria-label', T('collAria'));
    var hb = $('#tkHintBtn');
    if (hb) {
      hb.setAttribute('aria-label', T('hintAria'));
      $('#tkHintLabel').textContent = st.hintOpen ? T('hintHide') : T('hint');
      hb.setAttribute('aria-expanded', st.hintOpen ? 'true' : 'false');
    }
    var sc = $('#tkScroll');
    if (sc) sc.setAttribute('aria-label', T('brand'));
    syncEntryLabels();
  }

  function syncCounters() {
    var n = doneCount();
    var t = T('collCount', { n: n, b: TOTAL });
    var cn = $('#tkCollN'); if (cn) cn.textContent = n + '/' + TOTAL;
    var ct = $('#tkCollText'); if (ct) ct.textContent = t;
    paintDots($('#tkDots'));
    var bk = document.getElementById('bkKitchenCount');
    if (bk) bk.textContent = n + '/' + TOTAL;
    $$('#tkDishes .tk-card').forEach(function (c) {
      var id = c.getAttribute('data-dish');
      c.classList.toggle('done', isDone(id));
      var f = c.querySelector('.flag');
      if (f) f.innerHTML = isDone(id) ? '✓ ' + esc(T('flagDone')) : '🍳 ' + esc(T('flagNew'));
    });
  }
  function paintDots(box) {
    if (!box || !DATA) return;
    var html = '';
    DATA.dishes.forEach(function (d) {
      html += '<i class="' + (isDone(d.id) ? 'on' : '') + '" title="' + esc(d.ko.name) + '"></i>';
    });
    box.innerHTML = html;
  }

  /* ---------- menu ---------- */
  function renderMenu() {
    var cities = $('#tkCities'), eras = $('#tkEras');
    cities.setAttribute('aria-label', T('cityAria'));
    eras.setAttribute('aria-label', T('eraAria'));
    cities.innerHTML =
      '<button type="button" data-city="hanyang" aria-pressed="' + (st.city === 'hanyang') + '">🏯 ' + esc(T('cityHanyang')) + '</button>' +
      '<button type="button" data-city="gwangju" aria-pressed="' + (st.city === 'gwangju') + '">🌿 ' + esc(T('cityGwangju')) + '</button>' +
      '<button type="button" data-city="suwon" aria-pressed="' + (st.city === 'suwon') + '">🏰 ' + esc(T('citySuwon')) + '</button>' +
      '<button type="button" data-city="jeonju" aria-pressed="' + (st.city === 'jeonju') + '">🌾 ' + esc(T('cityJeonju')) + '</button>' +
      '<button type="button" data-city="busan" aria-pressed="' + (st.city === 'busan') + '">⚓ ' + esc(T('cityBusan')) + '</button>';
    eras.innerHTML =
      '<button type="button" data-era="past" aria-pressed="' + (st.era === 'past') + '"><span class="n">' + esc(T('eraPast')) + '</span><span>' + esc(T('eraPastSub')) + '</span></button>' +
      '<button type="button" data-era="now" aria-pressed="' + (st.era === 'now') + '"><span class="n">' + esc(T('eraNow')) + '</span><span>' + esc(T('eraNowSub')) + '</span></button>';

    $$('#tkCities button').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = b.getAttribute('data-city');
        if (c === st.city) return;
        st.city = c; renderMenu(); ga('kitchen_city', { city: c });
      });
    });
    $$('#tkEras button').forEach(function (b) {
      b.addEventListener('click', function () {
        var e = b.getAttribute('data-era');
        if (e === st.era) return;
        st.era = e; applyEra(); renderMenu(); ga('kitchen_era', { era: e });
      });
    });

    var line = $('#tkEraLine');
    var list = listFor(st.city, st.era);
    line.textContent = (st.city === 'hanyang' ? T('lineHanyang') : (st.city === 'suwon' ? T('lineSuwon') : (st.city === 'jeonju' ? T('lineJeonju') : (st.city === 'busan' ? T('lineBusan') : T('lineGwangju'))))) + ' · ' + T('dishesN', { n: list.length });

    var box = $('#tkDishes');
    box.setAttribute('aria-label', T('dishesAria'));
    box.innerHTML = '';
    list.forEach(function (d) {
      var media = d.ko, mediaEn = d.en;
      var nm = LANG === 'en' ? mediaEn.name : media.name;
      var sb = LANG === 'en' ? mediaEn.sub : media.sub;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'tk-card' + (isDone(d.id) ? ' done' : '');
      card.setAttribute('data-dish', d.id);
      card.setAttribute('data-testid', 'dish-' + d.id);
      card.setAttribute('aria-label', T('openDish', { name: nm }));
      card.innerHTML =
        '<div class="ph"><img src="' + esc(d.thumb) + '" alt="' + esc(nm) + '" width="600" height="450" loading="lazy" decoding="async">' +
          '<span class="flag">' + (isDone(d.id) ? '✓ ' + esc(T('flagDone')) : '🍳 ' + esc(T('flagNew'))) + '</span>' +
          '<span class="era">' + (d.era === 'past' ? T('eraPast') : T('eraNow')) + '</span></div>' +
        '<div class="ct"><div class="nm">' + esc(nm) + '</div><div class="rm">' + esc(d.roman) + '</div>' +
        '<div class="sb">' + esc(sb) + '</div></div>';
      card.addEventListener('click', function () { startDish(d.id, 'menu'); });
      box.appendChild(card);
    });

    syncCounters();
  }

  function applyEra() {
    root.setAttribute('data-era', st.era);
  }

  function showMenu() {
    st.view = 'menu';
    st.dish = null; st.step = 0; st.wrongs = 0; st.locked = false;
    closeReward();
    $('#tkPlay').classList.remove('on');
    $('#tkMenu').classList.add('on');
    renderMenu();
    setUrl(null);
    var sc = $('#tkScroll'); if (sc) sc.scrollTop = 0;
    try { $('#tkBack').focus({ preventScroll: true }); } catch (e) {}
  }

  /* ---------- play ---------- */
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function startDish(id, entry) {
    var d = dishById(id);
    if (!d) return;
    st.dish = d; st.step = 0; st.wrongs = 0; st.locked = false; st.hintOpen = false;
    st.city = d.city; st.era = d.era;
    applyEra();
    st.tiles = shuffle(d.steps.map(function (_, i) { return i; }).concat(['x']));
    st.view = 'play';
    $('#tkMenu').classList.remove('on');
    $('#tkPlay').classList.add('on');
    renderPlay();
    setUrl(id);
    $('#tkScroll').scrollTop = 0;
    ga('dish_cook', { dish: d.id, city: d.city, era: d.era, entry: entry || 'menu', lang: LANG });
  }

  function renderPlay() {
    var d = st.dish;
    if (!d) return;
    var media = d.ko, mediaEn = d.en;
    var nm = LANG === 'en' ? mediaEn.name : media.name;
    $('#tkDishName').textContent = nm;
    $('#tkDishRoman').textContent = d.roman;
    $('#tkDishSub').textContent = LANG === 'en' ? mediaEn.sub : media.sub;
    $('#tkPlay').setAttribute('aria-label', T('playAria', { name: nm }));
    $('#tkHint').hidden = true;
    var tone = TONES[d.id] || ['#d9b884', '#7a4a22', '#6b7a3a'];
    var stage = $('#tkStage');
    stage.style.setProperty('--f1', tone[0]);
    stage.style.setProperty('--f2', tone[1]);
    stage.style.setProperty('--f3', tone[2] || '#6b7a3a');
    var status = $('#tkStatus');
    $('#tkSay').textContent = '';
    $('#tkSayRow').classList.remove('on');
    buildTiles();
    var total = d.steps.length || 1;
    if (st.step > 0) {
      var done = st.step - 1;
      var lastSay = LANG === 'en' ? d.steps[done].say.en : d.steps[done].say.ko;
      status.textContent = lastSay;
      status.classList.remove('idle');
      $('#tkSay').textContent = T('sayDone', { n: st.step });
      $('#tkSayRow').classList.add('on');
      $$('#tkTiles .tk-tile').forEach(function (btn) {
        var i = btn.getAttribute('data-i');
        if (i !== 'x' && parseInt(i, 10) < st.step) { btn.classList.add('done'); btn.disabled = true; }
      });
    } else {
      status.textContent = T('statusIdle');
      status.classList.add('idle');
    }
    buildHint();
    setProgress(st.step / total);
    setStepChip();
    syncTexts();
  }

  function buildTiles() {
    var d = st.dish, box = $('#tkTiles');
    box.innerHTML = '';
    st.tiles.forEach(function (idx) {
      var step = idx === 'x' ? d.extra : d.steps[idx];
      if (!step) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tk-tile';
      b.setAttribute('data-i', String(idx));
      b.setAttribute('data-testid', 'tile-' + (idx === 'x' ? 'extra' : idx));
      b.innerHTML = '<span class="ic">' + esc(step.ico) + '</span><span class="tx">' + esc(LANG === 'en' ? step.en : step.ko) + '</span>';
      b.addEventListener('click', function () { tapTile(b, idx); });
      box.appendChild(b);
    });
  }

  function buildHint() {
    var d = st.dish, ol = $('#tkHintList');
    ol.innerHTML = '';
    d.steps.forEach(function (s, i) {
      var li = document.createElement('li');
      li.setAttribute('data-i', String(i));
      li.textContent = (LANG === 'en' ? s.en : s.ko);
      ol.appendChild(li);
    });
    paintHintState();
  }
  function paintHintState() {
    if (!st.dish) return;
    $$('#tkHintList li').forEach(function (li) {
      var i = parseInt(li.getAttribute('data-i'), 10);
      li.className = i < st.step ? 'ok' : (i === st.step ? 'nx' : '');
    });
  }

  function toggleHint() {
    st.hintOpen = !st.hintOpen;
    $('#tkHint').hidden = !st.hintOpen;
    $('#tkHintBtn').setAttribute('aria-expanded', st.hintOpen ? 'true' : 'false');
    $('#tkHintLabel').textContent = st.hintOpen ? T('hintHide') : T('hint');
    $('#tkHintBtn').classList.remove('nudge');
    if (st.hintOpen) {
      paintHintState();
      ga('dish_hint', { dish: st.dish.id, step: st.step });
    }
  }

  function setStepChip() {
    var d = st.dish; if (!d) return;
    var total = d.steps.length || 1;
    var cur = Math.min(st.step + 1, total);
    var n = $('#tkStepN');
    if (n) n.textContent = cur + ' / ' + total;
  }

  function setProgress(p) {
    var stage = $('#tkStage');
    stage.style.setProperty('--p', String(p));
    stage.classList.toggle('idle', p <= 0);
    $('#tkPct').textContent = Math.round(p * 100) + '%';
  }

  function tapTile(btn, idx) {
    if (st.locked || !st.dish) return;
    if (btn.classList.contains('done')) return;
    var d = st.dish;
    if (idx === st.step) {
      btn.classList.add('done');
      btn.disabled = true;
      st.step++;
      var s = d.steps[idx];
      var say = LANG === 'en' ? s.say.en : s.say.ko;
      var status = $('#tkStatus');
      status.textContent = say;
      status.classList.remove('idle');
      setProgress(st.step / d.steps.length);
      setStepChip();
      paintHintState();
      $('#tkSay').textContent = T('sayDone', { n: st.step });
      $('#tkSayRow').classList.add('on');
      if (st.step >= d.steps.length) {
        st.locked = true;
        setTimeout(completeDish, 720);
      }
    } else {
      st.wrongs++;
      var msg;
      if (idx === 'x') {
        msg = LANG === 'en' ? d.extra.msg.en : d.extra.msg.ko;
      } else {
        var need = d.steps[st.step];
        var next = need ? (LANG === 'en' ? need.en : need.ko) : '';
        var past = d.era === 'past';
        msg = st.wrongs === 1 ? T(past ? 'wPast1' : 'wNow1') : T(past ? 'wPast2' : 'wNow2', { next: next });
      }
      bubble(T('wrongH'), msg);
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      if (st.wrongs >= 2) {
        var hb = $('#tkHintBtn');
        hb.classList.add('nudge');
      }
    }
  }

  var bubbleT = null;
  function bubble(head, msg) {
    var b = $('#tkBubble');
    b.querySelector('b').textContent = head;
    b.querySelector('span').textContent = msg;
    b.classList.add('on');
    clearTimeout(bubbleT);
    bubbleT = setTimeout(function () { b.classList.remove('on'); }, 3400);
  }

  /* ---------- reward ---------- */
  function completeDish() {
    var d = st.dish;
    if (!d) return;
    var first = !isDone(d.id);
    if (first) { st.done.push(d.id); saveDone(); }
    setProgress(1);
    var media = d.ko, mediaEn = d.en;
    var nm = LANG === 'en' ? mediaEn.name : media.name;
    var sub = LANG === 'en' ? mediaEn.sub : media.sub;
    var hist = LANG === 'en' ? mediaEn.history : media.history;
    var tip = LANG === 'en' ? mediaEn.tip : media.tip;
    var rw = $('#tkRw');
    rw.innerHTML =
      '<div class="hero"><img src="' + esc(d.img) + '" alt="' + esc(nm) + '" width="1200" height="900">' +
        '<span class="check" aria-hidden="true">✓</span>' +
        '<div class="stamp"><div class="k">' + esc(T('completeSub')) + '</div><div class="t">' + esc(T('complete')) + '</div></div></div>' +
      '<div class="body">' +
        '<h3 class="nm" id="tkRwName">' + esc(nm) + '</h3>' +
        '<div class="rm">' + esc(d.roman) + '</div>' +
        '<p style="margin:6px 0 0;font-size:11.5px;line-height:1.5;color:#7b6448">' + esc(sub) + '</p>' +
        '<div class="blk"><h4>' + esc(T('historyH')) + '</h4><p>' + esc(hist) + '</p></div>' +
        '<div class="blk tip"><h4>' + esc(T('tipH')) + '</h4><p>' + esc(tip) + '</p></div>' +
        '<div class="badge"><span>' + esc(T('badge')) + '</span><b>' + esc(T('badgeOf', { n: doneCount(), b: TOTAL })) + '</b><div class="tk-dots" id="tkRwDots"></div></div>' +
        '<div class="acts"><button type="button" class="primary" id="tkRwAgain">' + esc(T('again')) + '</button>' +
        '<button type="button" id="tkRwOther">' + esc(T('other')) + '</button></div>' +
      '</div>';
    paintDots($('#tkRwDots'));
    $('#tkRwAgain').addEventListener('click', function () { closeReward(); startDish(d.id, 'again'); });
    $('#tkRwOther').addEventListener('click', function () { closeReward(); showMenu(); });
    $('#tkReward').classList.add('on');
    $('#tkReward').setAttribute('aria-label', T('rewardAria'));
    syncCounters();
    ga('dish_complete', { dish: d.id, city: d.city, era: d.era, first_complete: first, done_total: doneCount(), lang: LANG });
    st.returnFocus = $('#tkToMenu');
    try { $('#tkRwAgain').focus({ preventScroll: true }); } catch (e) {}
  }
  function closeReward() {
    $('#tkReward').classList.remove('on');
    if (st.returnFocus) { try { st.returnFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  /* 완성 카드를 그냥 닫으면 조리가 끝난 화면에 머무르지 않고 음식 목록으로 돌아갑니다. */
  function dismissReward() {
    var finished = !!(st.dish && st.step >= st.dish.steps.length);
    closeReward();
    if (finished) showMenu();
  }

  /* ---------- url ---------- */
  function setUrl(dishId) {
    try {
      var u = new URL(location.href);
      u.searchParams.set('view', 'kitchen');
      if (dishId) u.searchParams.set('dish', dishId); else u.searchParams.delete('dish');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
  }
  function clearUrl() {
    try {
      var u = new URL(location.href);
      u.searchParams.delete('view');
      u.searchParams.delete('dish');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
  }

  /* ---------- open / close ---------- */
  /* The kitchen follows whichever city the traveller is standing in. */
  function syncCityFromPage() {
    var c = null, e = null;
    try {
      if (window.__hanyang && typeof window.__hanyang.city === 'function') c = window.__hanyang.city();
      if (window.__hanyang && typeof window.__hanyang.era === 'function') e = window.__hanyang.era();
    } catch (err) {}
    if (c === 'hanyang' || c === 'gwangju' || c === 'suwon' || c === 'jeonju' || c === 'busan') st.city = c;
    if (e === 'past' || e === 'now') st.era = e;
  }

  function open(opts) {
    opts = opts || {};
    buildIfNeeded();
    LANG = pageLang();
    syncCityFromPage();
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    root.setAttribute('data-era', st.era);
    syncTexts();
    syncCounters();
    setUrl(opts.dish || null);
    ga('kitchen_open', { entry: opts.entry || 'button', lang: LANG });
    $('#tkMenu').classList.add('on');
    $('#tkPlay').classList.remove('on');
    st.view = 'menu';
    loadData().then(function () {
      renderMenu();
      if (opts.dish) {
        var d = dishById(opts.dish);
        if (d) startDish(d.id, 'url');
      }
    }).catch(function () {
      var box = $('#tkDishes');
      if (box) box.innerHTML = '<div class="tk-loading">' + esc(T('loadFail')) + '</div>';
    });
  }
  function close() {
    if (!root.classList.contains('open')) return;
    closeReward();
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    st.view = 'menu'; st.dish = null;
    clearUrl();
    document.body.classList.remove('tk-open');
  }

  var built = false;
  function buildIfNeeded() {
    if (built) return;
    buildShell();
    built = true;
    bindEntries();
    try {
      new MutationObserver(function () { if (!root.classList.contains('open')) syncEntryLabels(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    } catch (e) {}
  }

  /* ---------- entry buttons ---------- */
  function syncEntryLabels() {
    var l = pageLang();
    var a = document.getElementById('kitchenEntryStart');
    if (a) a.textContent = l === 'en' ? '🍲 Time Travel Kitchen · cook 1795 & 2026' : '🍲 시간여행 주방 · 1795·2026 요리';
    var b = document.getElementById('kitchenEntryMap');
    if (b) {
      var lab = b.querySelector('[data-tk-label]');
      if (lab) lab.textContent = l === 'en' ? 'Kitchen' : '주방';
      b.setAttribute('aria-label', l === 'en' ? 'Open the Time Travel Kitchen' : '시간여행 주방 열기');
      b.title = l === 'en' ? 'Cook the dishes of 1795 and 2026' : '한 그릇으로 만나는 시간여행';
    }
    var c = document.getElementById('kitchenEntryBook');
    if (c) {
      c.setAttribute('aria-label', l === 'en' ? 'Open the Time Travel Kitchen' : '시간여행 주방 열기');
      var t = c.querySelector('[data-tk-book]');
      if (t) t.textContent = l === 'en' ? 'Time Travel Kitchen · collection' : '시간여행 주방 · 요리 도감';
    }
  }

  function bindEntries() {
    ['#kitchenEntryStart', '#kitchenEntryMap', '#kitchenEntryBook'].forEach(function (sel) {
      var b = document.querySelector(sel);
      if (b) b.addEventListener('click', function (e) {
        e.preventDefault();
        open({ entry: sel === '#kitchenEntryStart' ? 'start' : (sel === '#kitchenEntryMap' ? 'map' : 'notebook') });
      });
    });
  }

  /* ---------- lang ---------- */
  function setLang(l) {
    l = (l === 'en') ? 'en' : 'ko';
    if (l === LANG) return;
    LANG = l;
    try { document.documentElement.lang = LANG; } catch (e) {}
    if (window.__hanyang && typeof window.__hanyang.setLang === 'function') {
      try { window.__hanyang.setLang(LANG); } catch (e) {}
    }
    syncTexts();
    if (st.view === 'play' && st.dish) { renderPlay(); }
    else if (DATA) renderMenu();
    syncEntryLabels();
  }

  /* ============================================================
     BOOT
     ============================================================ */
  function boot() {
    LANG = pageLang();
    buildIfNeeded();
    loadDone();
    loadData().then(function () {
      renderMenu();
      syncCounters();
    }).catch(function () {});
    syncTexts();
    syncEntryLabels();

    var q = null;
    try { q = new URL(location.href).searchParams; } catch (e) {}
    if (q && q.get('view') === 'kitchen') {
      open({ entry: 'url', dish: q.get('dish') || null });
    }

    document.addEventListener('keydown', function (e) {
      if (!root.classList.contains('open')) return;
      if (/^(ArrowUp|ArrowDown|ArrowLeft|ArrowRight|w|a|s|d|W|A|S|D|E| )$/.test(e.key)) e.stopPropagation();
      if (e.key === 'Escape') {
        if ($('#tkReward').classList.contains('on')) dismissReward();
        else if (st.view === 'play') showMenu();
        else close();
      }
    }, true);
  }

  window.__kitchen = {
    open: open, close: close, lang: function () { return LANG; }, setLang: setLang,
    cook: function (id) { open({ entry: 'api' }); loadData().then(function () { startDish(id, 'api'); }); },
    menu: showMenu, done: function () { return st.done.slice(); },
    state: function () { return { city: st.city, era: st.era, dish: st.dish && st.dish.id, step: st.step, view: st.view, wrongs: st.wrongs }; },
    clearDone: function () { st.done = []; saveDone(); syncCounters(); if (st.view === 'menu') renderMenu(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
