/* ============================================================
   대한민국 시간여행 1795 — 특별전시관 (index.html?view=exhibition)
   - 현재 전시 「당연하지 않은 빛」 (20 works) — assets/exhibition-freedom.json
   - 이전 전시 아카이브 「조선의 한, 빛이 되다」 (30 works) — assets/exhibition.json
     (전시관 안 탭 또는 ?view=exhibition&tab=archive)
   - KO/EN AI docent, Web Audio ambient (synthesized, no external files)
   ============================================================ */
(function () {
  'use strict';

  var root = document.getElementById('exhibit');
  if (!root) return;

  /* ---------- exhibitions (current + preserved archive) ---------- */
  var EXHIBITS = {
    light: {
      key: 'light', file: 'assets/exhibition-freedom.json?v=20261231a', mode: 'ex-mode-light',
      tab: { ko: '현재 전시', en: 'Current Exhibition' },
      name: { ko: '당연하지 않은 빛', en: 'Uncommon Light' }
    },
    han: {
      key: 'han', file: 'assets/exhibition.json?v=20261204a', mode: 'ex-mode-han',
      tab: { ko: '이전 전시 · 아카이브', en: 'Previous · Archive' },
      name: { ko: '조선의 한, 빛이 되다', en: 'Han — When Sorrow Becomes Light' }
    }
  };
  var EX_ORDER = ['light', 'han'];
  var EXHIBIT = 'light';

  var DATA = null, DATA_PROMISE = null, LANG = 'ko';
  var DATA_CACHE = {};
  var built = false, currentNo = 0, docentOpen = false;
  var lastFocus = null;

  /* ---------- language ---------- */
  function pageLang() { return (document.documentElement.lang === 'en') ? 'en' : 'ko'; }
  function L(obj) { return (obj && (obj[LANG] != null ? obj[LANG] : obj.ko)) || ''; }
  function exName(k) { var e = EXHIBITS[k] || EXHIBITS.light; return e.name[LANG] || e.name.ko; }
  function exTabLabel(k) { var e = EXHIBITS[k] || EXHIBITS.light; return e.tab[LANG] || e.tab.ko; }

  var UI = {
    ko: {
      brand: '특별전시관', short: '조선의 한, 빛이 되다',
      back: '돌아가기', backTitle: '전시관 닫고 시간여행으로 돌아가기',
      soundOn: '배경음 ON', soundOff: '배경음 OFF', soundTitle: '잔잔한 배경음 켜기/끄기', soundWord: '배경음',
      langBtn: 'EN', langTitle: 'View in English',
      journal: '사색의 방', journalTitle: '전통 배경 위에 오늘의 사색을 적고 기념품 카드로 저장하기',
      all: '전체', part: '제{n}부', works: '{n}점', loadFail: '작품을 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.',
      view: '감상하기', docent: 'AI 도슨트', docentOn: '해설 접기',
      docHead: 'AI 도슨트 해설',
      s1: '상징', s2: '조선의 정서', s3: '현대미술적 표현', s4: '오늘 우리에게',
      prev: '‹ 이전 작품', next: '다음 작품 ›', of: '{a} / {b}',
      docNote: '이 해설은 작품의 설정을 바탕으로 AI가 작성한 감상 안내입니다.',
      footTitle: '전시를 닫으며', close: '닫기', art: '작품',
      soundHint: '잔잔한 배경음과 함께 감상하시겠어요?', soundHintBtn: '소리 켜기',
      crumb: '특별전시관', loading: '작품을 불러오는 중…'
    },
    en: {
      brand: 'Special Exhibition', short: 'Han — When Sorrow Becomes Light',
      back: 'Back', backTitle: 'Close the exhibition and return to the walk',
      soundOn: 'Sound ON', soundOff: 'Sound OFF', soundTitle: 'Turn the ambient sound on or off', soundWord: 'Sound',
      langBtn: 'KO', langTitle: '한국어로 보기',
      journal: 'Journal', journalTitle: 'Write today’s reflection on traditional paper and keep it as a card',
      all: 'All', part: 'Part {n}', works: '{n} works', loadFail: 'The works could not be loaded. Please open the exhibition again in a moment.',
      view: 'View work', docent: 'AI Docent', docentOn: 'Hide commentary',
      docHead: 'AI Docent Commentary',
      s1: 'Symbol', s2: 'The Joseon Feeling', s3: 'Contemporary Expression', s4: 'For Us Today',
      prev: '‹ Previous', next: 'Next ›', of: '{a} / {b}',
      docNote: 'This commentary is an AI-written viewing guide based on the work\'s concept.',
      footTitle: 'Closing the exhibition', close: 'Close', art: 'Work',
      soundHint: 'Listen with quiet ambient sound?', soundHintBtn: 'Turn on sound',
      crumb: 'Special Exhibition', loading: 'Loading the works…'
    }
  };
  function T(k, vars) {
    var s = (UI[LANG] && UI[LANG][k]) || (UI.ko[k] || '');
    if (vars) Object.keys(vars).forEach(function (key) { s = s.replace('{' + key + '}', vars[key]); });
    return s;
  }
  function ga(name, params) {
    try {
      if (typeof window.gtag === 'function') {
        var p = params || {};
        window.gtag('event', name, p);
      }
    } catch (e) {}
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ============================================================
     AUDIO — warm pentatonic ambient, synthesized (no files)
     ============================================================ */
  var SND_KEY = 'joseon.exhibit.sound';
  var audio = { ctx: null, master: null, filter: null, droneGain: null, timer: null, on: false, built: false, step: 0 };

  function soundPref() {
    try { return localStorage.getItem(SND_KEY) === 'off' ? 'off' : 'on'; } catch (e) { return 'on'; }
  }
  function setSoundPref(v) { try { localStorage.setItem(SND_KEY, v); } catch (e) {} }

  function impulse(ctx, seconds, decay) {
    var rate = ctx.sampleRate, len = Math.floor(rate * seconds);
    var buf = ctx.createBuffer(2, len, rate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  function buildAudio() {
    if (audio.built) return audio.ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      var ctx = new AC();
      var master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      var filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1650;
      filter.Q.value = 0.35;
      filter.connect(master);

      var dry = ctx.createGain(); dry.gain.value = 0.62;
      filter.connect(dry); dry.connect(master);

      var conv = ctx.createConvolver();
      conv.buffer = impulse(ctx, 3.4, 2.4);
      var wet = ctx.createGain(); wet.gain.value = 0.40;
      filter.connect(conv); conv.connect(wet); wet.connect(master);

      /* very quiet low drone (D2 + A2) with a slow swell */
      var droneGain = ctx.createGain(); droneGain.gain.value = 0.016;
      droneGain.connect(filter);
      [73.42, 110.0].forEach(function (f, i) {
        var o = ctx.createOscillator();
        o.type = 'sine'; o.frequency.value = f;
        var g = ctx.createGain(); g.gain.value = i ? 0.34 : 1;
        o.connect(g); g.connect(droneGain); o.start();
      });
      var lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.035;
      var lfoGain = ctx.createGain(); lfoGain.gain.value = 0.008;
      lfo.connect(lfoGain); lfoGain.connect(droneGain.gain); lfo.start();

      audio.ctx = ctx; audio.master = master; audio.filter = filter;
      audio.droneGain = droneGain; audio.built = true;
      return ctx;
    } catch (e) { return null; }
  }

  var SCALE = [146.83, 220.00, 261.63, 293.66, 349.23, 392.00, 440.00, 523.25, 587.33];

  function pluck(freq, at, level) {
    var ctx = audio.ctx;
    if (!ctx) return;
    audio.plucks = (audio.plucks || 0) + 1;
    var t = at || ctx.currentTime;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level || 0.5, t + 0.035);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
    g.connect(audio.filter);

    var o1 = ctx.createOscillator();
    o1.type = 'sine'; o1.frequency.value = freq;
    o1.connect(g); o1.start(t); o1.stop(t + 3.8);

    var o2 = ctx.createOscillator();
    o2.type = 'triangle'; o2.frequency.value = freq * 2.002;
    var g2 = ctx.createGain(); g2.gain.value = 0.16;
    o2.connect(g2); g2.connect(g); o2.start(t); o2.stop(t + 2.6);
  }

  function scheduleNote() {
    if (!audio.on || !audio.ctx) return;
    var ctx = audio.ctx;
    var now = ctx.currentTime + 0.06;
    audio.step++;

    /* slow random walk over the pentatonic scale */
    var i = Math.max(0, Math.min(SCALE.length - 1, audio.idx == null ? 5 : audio.idx + (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.64 ? 1 : 2)));
    audio.idx = i;
    var lvl = 0.32 + Math.random() * 0.22;
    pluck(SCALE[i], now, lvl);
    if (Math.random() < 0.34) {
      /* soft fifth above, a breath later */
      var j = Math.min(SCALE.length - 1, i + 3);
      pluck(SCALE[j], now + 0.28 + Math.random() * 0.25, lvl * 0.45);
    }
    if (Math.random() < 0.18) {
      pluck(SCALE[Math.max(0, i - 3)], now + 0.9, lvl * 0.35);
    }
    var gap = 2400 + Math.random() * 3200;
    audio.timer = setTimeout(scheduleNote, gap);
  }

  function fadeIn(seconds) {
    if (!audio.ctx || !audio.master) return;
    var t = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(t);
    audio.master.gain.setValueAtTime(Math.max(0.0001, audio.master.gain.value), t);
    audio.master.gain.exponentialRampToValueAtTime(0.075, t + (seconds || 3.2));
  }

  function fadeOut(seconds) {
    if (!audio.ctx || !audio.master) return;
    var t = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(t);
    audio.master.gain.setValueAtTime(Math.max(0.0001, audio.master.gain.value), t);
    audio.master.gain.exponentialRampToValueAtTime(0.0001, t + (seconds || 1.5));
  }

  function startSound() {
    if (audio.on) return;
    var ctx = buildAudio();
    if (!ctx) return;
    var go = function () {
      if (audio.on) return;
      audio.on = true;
      audio.idx = 5;
      fadeIn(3.4);
      clearTimeout(audio.timer);
      audio.timer = setTimeout(scheduleNote, 900);
      syncSoundBtn();
      hideSoundHint();
    };
    if (ctx.state === 'suspended' && ctx.resume) {
      ctx.resume().then(go, function () { syncSoundBtn(); });
    } else { go(); }
  }

  function stopSound() {
    if (!audio.on) { syncSoundBtn(); return; }
    audio.on = false;
    clearTimeout(audio.timer);
    fadeOut(1.6);
    syncSoundBtn();
    var ctx = audio.ctx;
    setTimeout(function () {
      if (!audio.on && ctx && ctx.state === 'running' && ctx.suspend) {
        try { ctx.suspend(); } catch (e) {}
      }
    }, 1900);
  }

  function toggleSound() {
    if (audio.on) { stopSound(); setSoundPref('off'); }
    else { setSoundPref('on'); startSound(); }
  }

  /* ============================================================
     SHELL
     ============================================================ */
  var dom = {};

  function buildShell() {
    if (built) return;
    built = true;
    root.innerHTML = '';

    var bar = el('div', 'ex-bar');
    bar.innerHTML =
      '<div class="ex-brand"><span class="mk">🎨 <span data-brand>' + esc(T('brand')) + '</span></span>' +
      '<span class="rule"></span><span class="sb" data-sb>' + esc(T('short')) + '</span></div>' +
      '<div class="ex-tools">' +
      '<button class="ex-btn ex-sound" type="button" aria-pressed="false"><span class="ic">🔊</span><span class="tx">배경음</span><span class="st">ON</span></button>' +
      '<button class="ex-btn ex-jn" type="button"><span class="ic">✍️</span><span class="tx">사색의 방</span></button>' +
      '<button class="ex-btn ex-lang" type="button"><span class="tx">EN</span></button>' +
      '<button class="ex-btn ex-close" type="button"><span class="ic">✕</span><span class="tx">' + esc(T('back')) + '</span></button>' +
      '</div>';
    root.appendChild(bar);

    var scroll = el('div', 'ex-scroll');
    scroll.innerHTML = '<div class="ex-wrap"><div class="ex-load">' + esc(T('loading')) + '</div></div>';
    root.appendChild(scroll);

    var viewer = el('div', 'ex-viewer');
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-modal', 'true');
    viewer.innerHTML =
      '<div class="ex-vscroll"><div class="ex-vbar">' +
      '<span class="crumb"></span>' +
      '<button class="ex-btn ex-vsound" type="button" aria-pressed="false" aria-label="sound"><span class="ic">🔊</span></button>' +
      '<button class="ex-btn ex-vlang" type="button"><span class="tx">EN</span></button>' +
      '<button class="ex-btn ex-vprevtop" type="button" aria-label="previous">‹</button>' +
      '<button class="ex-btn ex-vnexttop" type="button" aria-label="next">›</button>' +
      '<button class="ex-btn ex-vclose" type="button"><span class="ic">✕</span><span class="tx"></span></button>' +
      '</div><div class="ex-vbody"></div></div>';
    root.appendChild(viewer);

    var hint = el('div', 'ex-soundhint');
    hint.innerHTML = '<span>' + esc(T('soundHint')) + '</span><button type="button">' + esc(T('soundHintBtn')) + '</button>';
    root.appendChild(hint);

    dom.bar = bar; dom.scroll = scroll; dom.viewer = viewer; dom.hint = hint;
    dom.soundBtn = bar.querySelector('.ex-sound');
    dom.langBtn = bar.querySelector('.ex-lang');
    dom.jnBtn = bar.querySelector('.ex-jn');
    dom.closeBtn = bar.querySelector('.ex-close');
    dom.viewBody = viewer.querySelector('.ex-vbody');
    dom.viewCrumb = viewer.querySelector('.crumb');
    dom.vSound = viewer.querySelector('.ex-vsound');
    dom.vLang = viewer.querySelector('.ex-vlang');

    dom.soundBtn.addEventListener('click', function (e) { e.stopPropagation(); toggleSound(); });
    scroll.addEventListener('scroll', function () { hideSoundHint(); }, { passive: true });
    dom.langBtn.addEventListener('click', function () { toggleLang(); });
    dom.closeBtn.addEventListener('click', function () { close(); });
    dom.jnBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      openJournal();
    });
    viewer.querySelector('.ex-vclose').addEventListener('click', function () { closeViewer(); });
    viewer.querySelector('.ex-vprevtop').addEventListener('click', function () { step(-1); });
    dom.vSound.addEventListener('click', function () { toggleSound(); });
    dom.vLang.addEventListener('click', function () { toggleLang(); });
    viewer.querySelector('.ex-vnexttop').addEventListener('click', function () { step(1); });
    hint.querySelector('button').addEventListener('click', function (e) { e.stopPropagation(); startSound(); });
  }

  function syncSoundBtn() {
    if (!dom.soundBtn) return;
    var on = audio.on;
    dom.soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    dom.soundBtn.classList.toggle('on', on);
    dom.soundBtn.querySelector('.ic').textContent = on ? '🔊' : '🔇';
    dom.soundBtn.querySelector('.tx').textContent = T('soundWord');
    var st = dom.soundBtn.querySelector('.st');
    if (st) st.textContent = on ? 'ON' : 'OFF';
    dom.soundBtn.title = T('soundTitle');
    dom.soundBtn.setAttribute('aria-label', on ? T('soundOn') : T('soundOff'));
    if (dom.vSound) {
      dom.vSound.setAttribute('aria-pressed', on ? 'true' : 'false');
      dom.vSound.querySelector('.ic').textContent = on ? '🔊' : '🔇';
      dom.vSound.setAttribute('aria-label', on ? T('soundOn') : T('soundOff'));
      dom.vSound.title = T('soundTitle');
    }
  }
  function syncChrome() {
    if (!dom.bar) return;
    dom.bar.querySelector('[data-brand]').textContent = T('brand');
    dom.bar.querySelector('[data-sb]').textContent = exName(EXHIBIT);
    dom.closeBtn.querySelector('.tx').textContent = T('back');
    dom.closeBtn.title = T('backTitle');
    dom.langBtn.querySelector('.tx').textContent = T('langBtn');
    dom.langBtn.title = T('langTitle');
    if (dom.jnBtn) {
      dom.jnBtn.querySelector('.tx').textContent = T('journal');
      dom.jnBtn.title = T('journalTitle');
      dom.jnBtn.setAttribute('aria-label', T('journal'));
    }
    dom.viewer.querySelector('.ex-vclose .tx').textContent = T('close');
    dom.viewBody.querySelectorAll('[data-dl]').forEach(function (n) { n.textContent = T(n.getAttribute('data-dl')); });
    if (dom.vLang) dom.vLang.querySelector('.tx').textContent = T('langBtn');
    if (dom.vLang) dom.vLang.title = T('langTitle');
    var vp = dom.viewer.querySelector('.ex-vprevtop'), vn = dom.viewer.querySelector('.ex-vnexttop');
    if (vp) vp.setAttribute('aria-label', T('prev').replace(/[‹›]/g, '').trim());
    if (vn) vn.setAttribute('aria-label', T('next').replace(/[‹›]/g, '').trim());
    syncSoundBtn();
  }

  function toggleLang() {
    if (LANG === 'ko') setLang('en'); else setLang('ko');
  }
  function openJournal() {
    if (window.__journal && typeof window.__journal.open === 'function') {
      window.__journal.open({ gesture: true, entry: 'exhibition' });
    }
  }
  function setLang(l) {
    l = (l === 'en') ? 'en' : 'ko';
    if (l === LANG) return;
    LANG = l;
    try { document.documentElement.lang = LANG; } catch (e) {}
    try {
      var u = new URL(location.href);
      if (LANG === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    if (window.__hanyang && typeof window.__hanyang.setLang === 'function') {
      try { window.__hanyang.setLang(LANG); } catch (e) {}
    }
    if (!built) return;
    syncChrome();
    renderAll();
    if (currentNo) renderViewer();
  }

  /* ============================================================
     DATA + RENDER
     ============================================================ */
  function loadData(key) {
    key = key || EXHIBIT;
    if (!EXHIBITS[key]) key = 'light';
    if (DATA_CACHE[key]) return Promise.resolve(DATA_CACHE[key]);
    if (DATA_PROMISE && DATA_PROMISE.exKey === key) return DATA_PROMISE;
    var p = fetch(EXHIBITS[key].file, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { DATA_CACHE[key] = j; if (EXHIBIT === key) DATA = j; return j; })
      .catch(function (e) { if (DATA_PROMISE === p) DATA_PROMISE = null; throw e; });
    p.exKey = key;
    DATA_PROMISE = p;
    return p;
  }

  function resolveExhibit() {
    var q;
    try { q = new URL(location.href).searchParams; } catch (e) { q = null; }
    var tab = q && (q.get('tab') || q.get('ex'));
    if (tab && /^(archive|han|old)$/i.test(tab)) return 'han';
    if (tab && /^(current|light|new)$/i.test(tab)) return 'light';
    var art = q && q.get('art');
    if (art) {
      if (/^w\d+$/i.test(art)) return 'han';
      if (/^f\d+$/i.test(art)) return 'light';
    }
    return 'light';
  }

  function applyExhibitMode() {
    root.classList.toggle('ex-mode-light', EXHIBIT === 'light');
    root.classList.toggle('ex-mode-han', EXHIBIT === 'han');
  }

  /* switch the active exhibition; DATA is loaded lazily and cached */
  function setExhibit(key, opts) {
    opts = opts || {};
    if (!EXHIBITS[key]) key = 'light';
    EXHIBIT = key;
    applyExhibitMode();
    DATA = DATA_CACHE[key] || null;
    currentNo = 0;
    docentOpen = false;
    if (dom.viewer) dom.viewer.classList.remove('open');
    if (!opts.keepContent && dom.scroll) {
      dom.scroll.innerHTML = '<div class="ex-wrap"><div class="ex-load">' + esc(T('loading')) + '</div></div>';
      dom.scroll.scrollTop = 0;
    }
    syncChrome();
    return DATA;
  }

  function switchExhibit(key, from) {
    if (!EXHIBITS[key] || key === EXHIBIT) return;
    ga('exhibition_tab', { tab: key, from: from || 'tab', lang: LANG });
    setExhibit(key);
    try {
      var u = new URL(location.href);
      u.searchParams.set('view', 'exhibition');
      if (key === 'han') u.searchParams.set('tab', 'archive'); else u.searchParams.delete('tab');
      u.searchParams.delete('ex');
      u.searchParams.delete('art');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    loadData(key).then(function () {
      if (EXHIBIT !== key) return;
      renderAll();
      if (dom.scroll) dom.scroll.scrollTop = 0;
    }).catch(function () {
      if (EXHIBIT !== key) return;
      dom.scroll.innerHTML = '<div class="ex-wrap"><div class="ex-load">' + esc(T('loadFail')) + '</div></div>';
    });
  }

  function themeById(id) {
    if (!DATA) return null;
    for (var i = 0; i < DATA.themes.length; i++) if (DATA.themes[i].id === id) return DATA.themes[i];
    return null;
  }
  function workByNo(n) {
    if (!DATA) return null;
    for (var i = 0; i < DATA.works.length; i++) if (DATA.works[i].no === n) return DATA.works[i];
    return null;
  }

  function buildTabs() {
    var nav = el('nav', 'ex-tabs');
    nav.setAttribute('role', 'tablist');
    nav.setAttribute('aria-label', LANG === 'ko' ? '전시 선택' : 'Choose an exhibition');
    var inner = el('div', 'in');
    EX_ORDER.forEach(function (k) {
      var b = el('button', 'ex-tab' + (EXHIBIT === k ? ' on' : ''));
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', EXHIBIT === k ? 'true' : 'false');
      b.setAttribute('data-ex', k);
      b.innerHTML = '<span class="k">' + esc(exTabLabel(k)) + '</span><span class="t">' + esc(exName(k)) + '</span>';
      b.addEventListener('click', function () { switchExhibit(k, 'tab'); });
      inner.appendChild(b);
    });
    nav.appendChild(inner);
    return nav;
  }

  function renderAll() {
    if (!DATA) return;
    var scrollTop = dom.scroll.scrollTop;
    var scroll = dom.scroll;
    scroll.innerHTML = '';
    scroll.appendChild(buildTabs());
    var wrap = el('div', 'ex-wrap');

    /* hero (texts come from the exhibition JSON; the old archive keeps its own warm copy) */
    var metaItems = (DATA.meta && DATA.meta.length) ? DATA.meta : [
      { ko: '오리지널 작품 30점', en: '30 original works' },
      { ko: '5부 · AI 도슨트 해설', en: '5 parts · AI docent' },
      { ko: '한지 · 먹 · 쪽빛 · 금박', en: 'Hanji · ink · indigo · gold leaf' }
    ];
    var note = DATA.note || {
      label: { ko: '온라인 특별전시', en: 'ONLINE SPECIAL EXHIBITION' },
      text: { ko: '한지와 먹, 쪽빛과 금박. 전통의 재료로 다시 쓴 마음의 기록.', en: 'Hanji and ink, indigo and gold leaf — a record of the heart, rewritten in traditional materials.' },
      foot: { ko: '30점 · 상설 온라인 전시', en: '30 works · online, always open' }
    };
    var titleTxt = L(DATA.title);
    var comma = titleTxt.indexOf(',');
    var titleHtml = esc(titleTxt.split(',')[0]) + (comma >= 0 ? '<em>,' + esc(titleTxt.split(',').slice(1).join(',')) + '</em>' : '');
    var hero = el('header', 'ex-hero');
    hero.innerHTML =
      '<div class="ex-hero-grid"><div class="ex-hero-main">' +
      '<p class="ex-eyebrow">' + esc(L(DATA.kicker)) + '</p>' +
      '<h1>' + titleHtml + '</h1>' +
      (DATA.subtitle ? '<p class="ex-sub">' + esc(L(DATA.subtitle)) + '</p>' : '') +
      '<p class="ex-lead">' + esc(L(DATA.lead)) + '</p>' +
      '<div class="ex-meta">' + metaItems.map(function (m) { return '<span><i></i>' + esc(L(m)) + '</span>'; }).join('') + '</div>' +
      '</div><aside class="ex-hero-note"><span class="nlab">' + esc(L(note.label)) + '</span>' +
      '<p>' + esc(L(note.text)) + '</p>' +
      '<span class="nfoot">' + esc(L(note.foot)) + '</span></aside></div>' +
      '<div class="ex-hero-rule"></div>';
    wrap.appendChild(hero);

    /* nav */
    var nav = el('nav', 'ex-nav');
    nav.setAttribute('aria-label', LANG === 'ko' ? '전시 부 이동' : 'Exhibition parts');
    var navIn = el('div', 'in');
    DATA.themes.forEach(function (th, i) {
      var b = el('button');
      b.type = 'button';
      b.innerHTML = '<span class="n">' + esc(T('part', { n: i + 1 })) + '</span>' + esc(L(th));
      b.setAttribute('data-theme', th.id);
      b.addEventListener('click', function () {
        var sec = document.getElementById('ex-' + th.id);
        if (sec) {
          var top = sec.getBoundingClientRect().top - scroll.getBoundingClientRect().top + scroll.scrollTop - (nav.offsetHeight + 10);
          scroll.scrollTop = top;
        }
      });
      navIn.appendChild(b);
    });
    nav.appendChild(navIn);
    wrap.appendChild(nav);

    /* sections */
    DATA.themes.forEach(function (th, i) {
      var sec = el('section', 'ex-sec');
      sec.id = 'ex-' + th.id;
      var works = DATA.works.filter(function (w) { return w.theme === th.id; });
      var head = el('div', 'ex-sec-head');
      head.innerHTML =
        '<span class="ex-part">' + esc(T('part', { n: i + 1 })) + '</span>' +
        '<h2>' + esc(L(th)) + '</h2>' +
        '<p>' + esc(L(th.sub)) + '</p>' +
        '<span class="cnt">' + esc(T('works', { n: works.length })) + '</span>';
      sec.appendChild(head);

      var grid = el('div', 'ex-grid');
      works.forEach(function (w) {
        var card = el('button', 'ex-card');
        card.type = 'button';
        card.setAttribute('data-art', w.id);
        card.setAttribute('aria-label', L(w).title + ' — ' + T('view'));
        card.innerHTML =
          '<span class="ex-thumb"><span class="ex-no">' + String(w.no).padStart(2, '0') + '</span>' +
          '<img src="' + esc(w.img) + '" alt="' + esc(L(w).title) + ' — ' + esc(L(w).medium) + '" loading="lazy" decoding="async" width="1000" height="1250">' +
          '<span class="ex-go">' + esc(T('view')) + '</span></span>' +
          '<span class="ex-cap"><span class="t">' + esc(L(w).title) + '</span><span class="m">' + esc(L(w).medium) + '</span></span>';
        card.addEventListener('click', function () { openViewer(w.no, 'grid'); });
        grid.appendChild(card);
      });
      sec.appendChild(grid);
      wrap.appendChild(sec);
    });

    /* footer */
    var foot = el('footer', 'ex-foot');
    foot.innerHTML =
      '<p class="notice">' + esc(L(DATA.notice)) + '</p>' +
      '<div class="sig"><b>' + esc(L(DATA.title)) + '</b><span>' + esc(LANG === 'ko' ? '대한민국 시간여행 1795 · 특별전시' : 'Time Travel Korea 1795 · Special Exhibition') + '</span></div>' +
      '<button class="back" type="button">← ' + esc(LANG === 'ko' ? '시간여행으로 돌아가기' : 'Return to the walk') + '</button>' +
      '<button class="jn-link" type="button"><span>✍️</span>' + esc(LANG === 'ko' ? '사색의 방에서 오늘의 일기 쓰기' : 'Write today’s page in the journal') + '</button>';
    foot.querySelector('.back').addEventListener('click', function () { close(); });
    foot.querySelector('.jn-link').addEventListener('click', function () { openJournal(); });
    wrap.appendChild(foot);

    scroll.appendChild(wrap);
    scroll.scrollTop = scrollTop;

    /* nav highlight on scroll */
    if (dom.navObserver && dom.navObserver.disconnect) dom.navObserver.disconnect();
    if ('IntersectionObserver' in window) {
      dom.navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var id = en.target.id.replace('ex-', '');
          navIn.querySelectorAll('button').forEach(function (b) {
            b.classList.toggle('on', b.getAttribute('data-theme') === id);
          });
          if (navIn.scrollWidth > navIn.clientWidth + 4) {
            var onB = navIn.querySelector('button.on');
            if (onB) {
              var l = onB.offsetLeft - (navIn.clientWidth - onB.offsetWidth) / 2;
              navIn.scrollTo({ left: Math.max(0, l), behavior: 'smooth' });
            }
          }
        });
      }, { root: scroll, rootMargin: '-20% 0px -70% 0px' });
      DATA.themes.forEach(function (th) { var s = document.getElementById('ex-' + th.id); if (s) dom.navObserver.observe(s); });
    }
    var first = navIn.querySelector('button');
    if (first) first.classList.add('on');

    syncChrome();
    prefetchFirst();
  }

  function prefetchFirst() {
    if (!DATA) return;
    [0, 1].forEach(function (i) {
      if (DATA.works[i]) { var im = new Image(); im.src = DATA.works[i].img; }
    });
  }

  /* ============================================================
     VIEWER + DOCENT
     ============================================================ */
  function openViewer(no, from) {
    var w = workByNo(no);
    if (!w) return;
    currentNo = no;
    docentOpen = false;
    dom.viewer.classList.add('open');
    dom.viewer.querySelector('.ex-vscroll').scrollTop = 0;
    renderViewer();
    try {
      var u = new URL(location.href);
      u.searchParams.set('view', 'exhibition');
      u.searchParams.set('art', w.id);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    ga('art_view', { art_id: w.id, theme: w.theme, no: w.no, from: from || 'grid' });
    prefetchNear(no);
    var c = dom.viewer.querySelector('.ex-vclose');
    if (c) try { c.focus({ preventScroll: true }); } catch (e) {}
  }

  function prefetchNear(no) {
    [no - 1, no + 1].forEach(function (n) {
      var w = workByNo(n);
      if (w) { var im = new Image(); im.src = w.img; }
    });
  }

  function renderViewer() {
    var w = workByNo(currentNo);
    if (!w || !DATA) return;
    var th = themeById(w.theme);
    var idx = DATA.works.indexOf(w);
    var d = L(w).docent || {};
    var media = L(w);

    dom.viewCrumb.textContent = T('crumb') + ' · ' + (idx + 1) + ' / ' + DATA.works.length;
    dom.viewBody.innerHTML = '';

    var art = el('div', 'ex-vart');
    art.innerHTML =
      '<div class="frame"><img src="' + esc(w.img) + '" alt="' + esc(media.title) + ' — ' + esc(media.medium) + '" width="1000" height="1250" decoding="async"></div>' +
      '<div class="mat"><span>' + esc(LANG === 'ko' ? 'AI 오리지널 작품' : 'Original AI work') + '</span><span>' + esc('No. ' + String(w.no).padStart(2, '0')) + '</span></div>';
    dom.viewBody.appendChild(art);

    var info = el('div', 'ex-vinfo');
    info.innerHTML =
      '<div class="part">' + esc(T('part', { n: DATA.themes.indexOf(th) + 1 })) + ' · ' + esc(L(th)) + '</div>' +
      '<h2>' + esc(media.title) + '</h2>' +
      '<p class="line">' + esc(media.line || '') + '</p>' +
      '<p class="med">' + esc(media.medium) + '</p>' +
      '<div class="rule"></div>' +
      '<button class="ex-docbtn" type="button" aria-expanded="false"><span class="ic">🎧</span><span class="tx">' + esc(T('docent')) + '</span></button>' +
      '<p class="ex-docnote">' + esc(T('docNote')) + '</p>' +
      '<div class="ex-docent" aria-live="polite"></div>' +
      '<div class="ex-vnav">' +
      '<button class="prev" type="button"' + (idx === 0 ? ' disabled' : '') + '>' + esc(T('prev')) + '</button>' +
      '<span class="idx">' + esc(T('of', { a: idx + 1, b: DATA.works.length })) + '</span>' +
      '<button class="next" type="button"' + (idx === DATA.works.length - 1 ? ' disabled' : '') + '>' + esc(T('next')) + '</button>' +
      '</div>';

    var dpanel = info.querySelector('.ex-docent');
    var labels = (DATA.labels && (DATA.labels[LANG] || DATA.labels.ko)) || {};
    var dk = DATA.docKeys || ['symbol', 'joseon', 'modern', 'message'];
    var lab = [labels.s1 || T('s1'), labels.s2 || T('s2'), labels.s3 || T('s3'), labels.s4 || T('s4')];
    dpanel.innerHTML =
      '<div class="dh">🎧 ' + esc(T('docHead')) + '</div>' +
      '<dl>' +
      '<div class="row"><dt><i>1</i>' + esc(lab[0]) + '</dt><dd>' + esc(d[dk[0]] || '') + '</dd></div>' +
      '<div class="row"><dt><i>2</i>' + esc(lab[1]) + '</dt><dd>' + esc(d[dk[1]] || '') + '</dd></div>' +
      '<div class="row"><dt><i>3</i>' + esc(lab[2]) + '</dt><dd>' + esc(d[dk[2]] || '') + '</dd></div>' +
      '<div class="row"><dt><i>4</i>' + esc(lab[3]) + '</dt><dd>' + esc(d[dk[3]] || '') + '</dd></div>' +
      '</dl>';

    var btn = info.querySelector('.ex-docbtn');
    btn.addEventListener('click', function () {
      if (docentOpen) {
        docentOpen = false;
        dpanel.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.querySelector('.tx').textContent = T('docent');
      } else {
        docentOpen = true;
        dpanel.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.tx').textContent = T('docentOn');
        ga('docent_open', { art_id: w.id, theme: w.theme, lang: LANG, no: w.no });
      }
    });
    if (docentOpen) {
      dpanel.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      btn.querySelector('.tx').textContent = T('docentOn');
    }

    info.querySelector('.ex-vnav .prev').addEventListener('click', function () { step(-1); });
    info.querySelector('.ex-vnav .next').addEventListener('click', function () { step(1); });

    dom.viewBody.appendChild(info);
    dom.viewer.querySelector('.ex-vprevtop').style.display = idx === 0 ? 'none' : '';
    dom.viewer.querySelector('.ex-vnexttop').style.display = idx === DATA.works.length - 1 ? 'none' : '';
  }

  function step(dir) {
    var w = workByNo(currentNo);
    if (!w || !DATA) return;
    var i = DATA.works.indexOf(w) + dir;
    if (i < 0 || i >= DATA.works.length) return;
    currentNo = DATA.works[i].no;
    docentOpen = false;
    dom.viewer.querySelector('.ex-vscroll').scrollTop = 0;
    renderViewer();
    prefetchNear(currentNo);
    try {
      var u = new URL(location.href);
      u.searchParams.set('art', DATA.works[i].id);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    ga('art_view', { art_id: DATA.works[i].id, theme: DATA.works[i].theme, no: DATA.works[i].no, from: 'nav' });
  }

  function closeViewer() {
    dom.viewer.classList.remove('open');
    currentNo = 0;
    docentOpen = false;
    try {
      var u = new URL(location.href);
      u.searchParams.delete('art');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
  }

  /* ============================================================
     OPEN / CLOSE
     ============================================================ */
  var openSeq = 0;

  function primeAudio() {
    /* must run inside the user's tap/click so iOS lets the context start */
    var ctx = buildAudio();
    if (ctx && ctx.state === 'suspended' && ctx.resume) { try { ctx.resume(); } catch (e) {} }
  }

  function open(opts) {
    opts = opts || {};
    openSeq++;
    lastFocus = document.activeElement;
    buildShell();
    LANG = pageLang();
    if (opts.exhibit && EXHIBITS[opts.exhibit]) EXHIBIT = opts.exhibit;
    else EXHIBIT = resolveExhibit();
    setExhibit(EXHIBIT);
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    var st0 = document.getElementById('start');
    if (st0) st0.classList.add('hidden');
    if (dom.hint) {
      dom.hint.classList.remove('on');
      dom.hint.querySelector('span').textContent = T('soundHint');
      dom.hint.querySelector('button').textContent = T('soundHintBtn');
    }

    var loadKey = EXHIBIT;
    var p = loadData(EXHIBIT).then(function () {
      if (EXHIBIT !== loadKey) return;
      renderAll();
      var m = /[?&]art=([a-z0-9]+)/i.exec(location.search);
      if (m) {
        var w = null;
        for (var i = 0; i < DATA.works.length; i++) if (DATA.works[i].id === m[1]) w = DATA.works[i];
        if (w) openViewer(w.no, 'deeplink');
      }
      if (opts.gesture && soundPref() === 'on') startSound();
      else if (!opts.gesture && soundPref() === 'on') showSoundHint();
    }).catch(function () {
      dom.scroll.innerHTML = '<div class="ex-wrap"><div class="ex-load">' + esc(T('loadFail')) + '</div></div>';
    });

    try {
      var u = new URL(location.href);
      u.searchParams.set('view', 'exhibition');
      if (EXHIBIT === 'han') u.searchParams.set('tab', 'archive'); else u.searchParams.delete('tab');
      u.searchParams.delete('ex');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}

    ga('exhibition_open', { entry: opts.gesture ? 'button' : 'url', lang: LANG, exhibit: EXHIBIT });
    return p;
  }

  function close() {
    if (!root.classList.contains('open')) return;
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    if (dom.viewer) dom.viewer.classList.remove('open');
    currentNo = 0;
    docentOpen = false;
    hideSoundHint();
    if (audio.on) stopSound();
    try {
      var u = new URL(location.href);
      u.searchParams.delete('view');
      u.searchParams.delete('art');
      u.searchParams.delete('tab');
      u.searchParams.delete('ex');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    var st = document.getElementById('start');
    if (st && !document.body.classList.contains('playing')) st.classList.remove('hidden');
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }

  var hintTimer = null;
  function showSoundHint() {
    if (!dom.hint) return;
    dom.hint.classList.add('on');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { if (dom.hint) dom.hint.classList.remove('on'); }, 9000);
  }
  function hideSoundHint() {
    clearTimeout(hintTimer);
    if (dom.hint) dom.hint.classList.remove('on');
  }

  /* direct entry: first touch anywhere starts the quiet ambience */
  root.addEventListener('pointerdown', function (e) {
    if (!root.classList.contains('open')) return;
    if (e.target.closest('.ex-sound')) return;
    if (audio.on) return;
    if (soundPref() !== 'on') return;
    if (!dom.hint || !dom.hint.classList.contains('on')) return;
    startSound();
  }, true);

  var GAME_KEYS = /^(ArrowUp|ArrowDown|ArrowLeft|ArrowRight|w|a|s|d|e|W|A|S|D|E| )$/;
  document.addEventListener('keydown', function (e) {
    if (!root.classList.contains('open')) return;
    var jn = document.getElementById('journal');
    if (jn && jn.classList.contains('open')) return;
    /* the walking game also listens for these on window; keep it still while the gallery is open */
    if (GAME_KEYS.test(e.key)) e.stopPropagation();
    if (e.key === 'Escape') {
      if (currentNo) { closeViewer(); } else { close(); }
    } else if (currentNo && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      step(e.key === 'ArrowLeft' ? -1 : 1);
    }
  }, true);

  /* ============================================================
     BOOT
     ============================================================ */
  function boot() {
    LANG = pageLang();
    EXHIBIT = resolveExhibit();
    applyExhibitMode();
    buildShell();
    syncChrome();
    var q;
    try { q = new URL(location.href).searchParams; } catch (e) { q = null; }
    if (q && q.get('view') === 'exhibition') {
      open({ gesture: false });
    } else {
      /* prefetch quietly so the room opens instantly */
      var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 1800); };
      idle(function () { loadData('light').catch(function () {}); });
    }

    ['#exEntryStart', '#exEntryMap'].forEach(function (sel) {
      var b = document.querySelector(sel);
      if (b) b.addEventListener('click', function (e) {
        e.preventDefault();
        primeAudio();
        if (currentNo) closeViewer();
        open({ gesture: true });
      });
    });
  }

  window.__exhibit = { open: open, close: close, lang: function () { return LANG; }, setLang: setLang, viewer: openViewer,
    exhibit: function () { return EXHIBIT; }, switchTo: switchExhibit,
    sound: function () { return { on: audio.on, state: audio.ctx ? audio.ctx.state : null, gain: audio.master ? audio.master.gain.value : 0, plucks: audio.plucks || 0 }; } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
