/* ============================================================
   사색의 방 · 여백의 일기  (index.html?view=journal)
   - four traditional backgrounds, drawn procedurally on canvas
   - 1080×1350 keepsake card for Instagram, save & share
   - entries kept only in this browser (localStorage, max 30)
   ============================================================ */
(function () {
  'use strict';

  var root = document.getElementById('journal');
  if (!root) return;

  var SERIF = '"AppleMyungjo","NanumMyeongjo","Nanum Myeongjo","Noto Serif CJK KR","Noto Serif KR","Batang","바탕",serif';
  var SANS = '"Apple SD Gothic Neo","Pretendard","Noto Sans KR","Malgun Gothic","맑은 고딕",system-ui,sans-serif';
  var W = 1080, H = 1350;

  /* ============================================================
     THEMES
     ============================================================ */
  var THEMES = [
    { id: 'maehwa', ko: '한지 매화', en: 'Plum on hanji',
      ink: '#382c22', soft: '#7a6852', accent: '#a8453a', gold: '#a9843c', petal: '#b05a52', dark: false },
    { id: 'dalbam', ko: '쪽빛 달밤', en: 'Indigo moonlit night',
      ink: '#efe7d4', soft: '#aeb9cc', accent: '#dfcc93', gold: '#c7b278', petal: '#d8c48e', dark: true },
    { id: 'changsal', ko: '창살 햇살', en: 'Lattice sunlight',
      ink: '#3a2c20', soft: '#8a7761', accent: '#a8613a', gold: '#b08c4e', petal: '#b07040', dark: false },
    { id: 'yeonji', ko: '연지 금박', en: 'Yeonji & gold leaf',
      ink: '#33261c', soft: '#7d6a52', accent: '#a3423a', gold: '#b08a3c', petal: '#a3423a', dark: false }
  ];
  function themeOf(id) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
    return THEMES[0];
  }

  /* ============================================================
     LANGUAGE
     ============================================================ */
  var LANG = 'ko';
  function pageLang() { return document.documentElement.lang === 'en' ? 'en' : 'ko'; }

  var UI = {
    ko: {
      brand: '사색의 방', sub: '여백의 일기', lang: 'EN', langTitle: 'View in English',
      mine: '내 사색첩', mineShort: '사색첩', close: '돌아가기', closeTitle: '사색의 방 닫기',
      snd: '국악 배경음', sndShort: '국악', sndOn: '국악 배경음 켜짐',
      sndAriaOff: '국악 배경음 켜기', sndAriaOn: '국악 배경음 끄기',
      sndHint: '🎶 국악 배경음을 켜 보세요 · 가야금 다섯 음, 대금의 여운',
      kicker: '전통 배경 위에 남기는 하루', h1: '사색의 방',
      lead: '오늘 본 것과 남은 마음을 한지 위에 적어 보세요. 1080×1350 기념품 카드로 저장해 인스타그램에 올릴 수 있습니다.',
      themeLabel: '배경', themeHint: '네 가지 전통 배경',
      tagLabel: '어디서, 무엇을 보며', titleLabel: '사색 · 일기', signLabel: '서명 · 날짜',
      titlePh: '제목 · 한 줄 (선택)', bodyPh: '오늘 이 자리에서 본 것, 떠오른 생각을 적어 보세요.',
      customPh: '직접 쓰기 (예: 경복궁 근정전)', dateLb: '날짜', nickLb: '서명 (선택)', nickPh: '예: 여백',
      note: '이 일기는 이 브라우저에만 조용히 보관됩니다. 서버로 보내지 않아요.',
      save: '📥 이미지로 저장', share: '📤 공유하기', keep: '🪷 사색첩에 담기', newOne: '새 일기',
      prev: '미리보기', prevCap: '인스타그램 4:5 · 1080×1350',
      ios: '아이폰에서는 아래 미리보기 이미지를 길게 눌러 ‘사진에 추가’할 수 있어요.',
      sample: '예시로 채워 보기',
      count: '{n}자', countHint: '200~300자 내외가 가장 예쁘게 들어갑니다',
      busy: '카드를 만드는 중…', saved: '이미지를 저장했어요.', shared: '공유 창을 열었어요.',
      shareFallback: '이 브라우저에서는 바로 공유할 수 없어 이미지로 저장했어요.',
      kept: '사색첩에 담았어요.', limit: '사색첩은 30장까지라 가장 오래된 장을 비웠어요.',
      emptyBody: '먼저 오늘의 사색을 한 줄이라도 적어 주세요.',
      delConfirm: '이 일기를 사색첩에서 지울까요?',
      sheetTitle: '내 사색첩', sheetCount: '{n}/30',
      empty: '아직 담긴 일기가 없어요. 첫 장을 적어 보세요.',
      open: '열기', del: '지우기', untitled: '제목 없는 사색',
      cardEyebrow: '대한민국 시간여행 1795', watermark: '대한민국 시간여행 1795 · gguumi-sk.github.io/joseon',
      shareTitle: '대한민국 시간여행 1795 · 사색의 방',
      sampleTitle: '창호지 문 너머의 오후',
      sampleBody: '종이문을 통과한 볕이 방바닥에 내려앉았다.\n오늘은 이 자리에 오래 앉아 있었다. 아무 일도 일어나지 않았고, 그래서 더 오래 남았다.',
      signDefault: '여백'
    },
    en: {
      brand: 'Journal', sub: 'A page of quiet', lang: 'KO', langTitle: '한국어로 보기',
      mine: 'My journal', mineShort: 'Journal', close: 'Back', closeTitle: 'Close the journal',
      snd: 'Gayageum music', sndShort: 'Music', sndOn: 'Music playing',
      sndAriaOff: 'Play the gayageum music', sndAriaOn: 'Stop the gayageum music',
      sndHint: '🎶 Turn on the gayageum music · five notes, a daegeum hush',
      kicker: 'A day kept on traditional paper', h1: 'The Room of Quiet',
      lead: 'Write what you saw and what stayed with you. Save it as a 1080×1350 keepsake card for Instagram.',
      themeLabel: 'Paper', themeHint: 'Four traditional grounds',
      tagLabel: 'Where, and what you saw', titleLabel: 'Reflection · diary', signLabel: 'Signature · date',
      titlePh: 'Title · one line (optional)', bodyPh: 'What you saw here today, and what came to mind.',
      customPh: 'Write your own (e.g. Geunjeongjeon)', dateLb: 'Date', nickLb: 'Signature (optional)', nickPh: 'e.g. Yeobaek',
      note: 'This entry is kept quietly in this browser only. Nothing is sent to a server.',
      save: '📥 Save image', share: '📤 Share', keep: '🪷 Keep in my journal', newOne: 'New page',
      prev: 'Preview', prevCap: 'Instagram 4:5 · 1080×1350',
      ios: 'On iPhone, press and hold the preview image to add it to Photos.',
      sample: 'Fill with an example',
      count: '{n} characters', countHint: 'Around 200–300 characters sits most beautifully.',
      busy: 'Making your card…', saved: 'Image saved.', shared: 'Share sheet opened.',
      shareFallback: 'This browser cannot share files directly, so the image was saved.',
      kept: 'Kept in your journal.', limit: 'Your journal holds 30 pages, so the oldest page was cleared.',
      emptyBody: 'Write at least a line before saving.',
      delConfirm: 'Delete this entry from your journal?',
      sheetTitle: 'My journal', sheetCount: '{n}/30',
      empty: 'No pages yet. Write your first one.',
      open: 'Open', del: 'Delete', untitled: 'Untitled reflection',
      cardEyebrow: 'KOREA TIME TRAVEL 1795', watermark: 'KOREA TIME TRAVEL 1795 · gguumi-sk.github.io/joseon',
      shareTitle: 'Korea Time Travel 1795 · The Room of Quiet',
      sampleTitle: 'An afternoon through the paper door',
      sampleBody: 'The light came through the paper door and settled on the floor.\nI sat here a long while. Nothing happened, and that is why it stayed.',
      signDefault: 'Yeobaek'
    }
  };
  function T(k, vars) {
    var s = (UI[LANG] && UI[LANG][k] != null) ? UI[LANG][k] : (UI.ko[k] || '');
    if (vars) Object.keys(vars).forEach(function (key) { s = s.split('{' + key + '}').join(vars[key]); });
    return s;
  }
  function otherLang() { return LANG === 'ko' ? 'en' : 'ko'; }

  var TAGS = [
    { id: 'hanyang', ko: '한양 · 서울', en: 'Hanyang · Seoul' },
    { id: 'gwangju', ko: '광주목 · 광주', en: 'Gwangju-mok · Gwangju' },
    { id: 'suwon', ko: '화성유수부 · 수원', en: 'Hwaseong Yusubu · Suwon' },
    { id: 'jeonju', ko: '전주부 · 전주', en: 'Jeonju-bu · Jeonju' },
    { id: 'busan', ko: '동래부 · 부산', en: 'Dongnae-bu · Busan' },
    { id: 'exhibit', ko: '특별전시관', en: 'Special exhibition' },
    { id: 'today', ko: '오늘의 사색', en: 'Today’s reflection' }
  ];
  function tagObj(id) {
    for (var i = 0; i < TAGS.length; i++) if (TAGS[i].id === id) return TAGS[i];
    return null;
  }

  /* ============================================================
     SMALL HELPERS
     ============================================================ */
  function $(s, r) { return (r || root).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); }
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
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function parseISO(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(d.getTime()) ? null : d;
  }
  var MON_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MON_SHORT_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDate(iso, lang) {
    var d = parseISO(iso) || new Date();
    if (lang === 'en') return d.getDate() + ' ' + MON_SHORT_EN[d.getMonth()] + ' ' + d.getFullYear();
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }
  function hexA(hex, a) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ga(name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    } catch (e) {}
  }
  function toast(msg, ms) {
    var n = dom.toast;
    if (!n) return;
    n.textContent = msg;
    n.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.remove('on'); }, ms || 2400);
  }
  var toastTimer = null;

  /* ============================================================
     PAINTING — the four traditional grounds
     ============================================================ */
  function hanjiBase(ctx, w, h, rand, tint) {
    var g = ctx.createRadialGradient(w * 0.44, h * 0.3, Math.min(w, h) * 0.08, w * 0.5, h * 0.52, Math.max(w, h) * 0.82);
    g.addColorStop(0, tint ? '#fdf8ea' : '#fbf5e6');
    g.addColorStop(0.55, '#f6eeda');
    g.addColorStop(1, '#ecdcbe');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    /* age clouds */
    for (var c = 0; c < 14; c++) {
      var cx = rand() * w, cy = rand() * h, cr = (0.12 + rand() * 0.24) * Math.max(w, h);
      var cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
      cg.addColorStop(0, 'rgba(150,118,74,' + (0.012 + rand() * 0.018) + ')');
      cg.addColorStop(1, 'rgba(150,118,74,0)');
      ctx.fillStyle = cg;
      ctx.fillRect(cx - cr, cy - cr, cr * 2, cr * 2);
    }
    /* hanji fibres */
    var n = Math.round(w * h / 1500);
    for (var i = 0; i < n; i++) {
      var x = rand() * w, y = rand() * h;
      var len = (6 + rand() * 46) * (w / 1080);
      var ang = (rand() - 0.5) * 0.5 + (rand() < 0.22 ? Math.PI / 2 : 0);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.strokeStyle = 'rgba(120,92,52,' + (0.014 + rand() * 0.028) + ')';
      ctx.lineWidth = Math.max(0.5, (0.6 + rand() * 1.1) * (w / 1080));
      ctx.stroke();
    }
    /* lighter silk flecks */
    for (var k = 0; k < n * 0.35; k++) {
      var fx = rand() * w, fy = rand() * h;
      ctx.fillStyle = 'rgba(255,253,246,' + (0.05 + rand() * 0.12) + ')';
      ctx.fillRect(fx, fy, 1 + rand() * 2.2, 1 + rand() * 1.4);
    }
  }

  function vignette(ctx, w, h, dark) {
    var g = ctx.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.36, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, dark ? 'rgba(3,7,15,.55)' : 'rgba(74,52,28,.14)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function smooth(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length - 1; i++) {
      var xc = (pts[i][0] + pts[i + 1][0]) / 2, yc = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], xc, yc);
    }
    var last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
  }

  function blossom(ctx, x, y, r, rot, petal, center, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    for (var i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate(i * Math.PI * 2 / 5);
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.6, r * 0.42, r * 0.58, 0, 0, Math.PI * 2);
      ctx.fillStyle = petal;
      ctx.globalAlpha = alpha;
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = alpha * 0.85;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.15, 0, Math.PI * 2);
    ctx.fillStyle = center;
    ctx.fill();
    ctx.lineWidth = Math.max(0.7, r * 0.04);
    ctx.strokeStyle = center;
    for (var k = 0; k < 7; k++) {
      var a = k * Math.PI * 2 / 7 + 0.3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawMaehwa(ctx, w, h, rand) {
    var u = w / 1080;
    var ink = 'rgba(62,46,32,';
    /* a plum branch entering from the upper right corner, kept clear of the text column */
    var main = [[w * 1.06, h * 0.018], [w * 0.95, h * 0.042], [w * 0.87, h * 0.024], [w * 0.77, h * 0.062], [w * 0.69, h * 0.108], [w * 0.655, h * 0.168]];
    var twigA = [[w * 0.93, h * 0.036], [w * 0.905, h * 0.075], [w * 0.855, h * 0.104], [w * 0.815, h * 0.145]];
    var twigB = [[w * 0.80, h * 0.05], [w * 0.765, h * 0.028], [w * 0.72, h * 0.012]];
    var twigC = [[w * 0.735, h * 0.088], [w * 0.70, h * 0.082], [w * 0.662, h * 0.098]];

    [[main, 14, 0.11], [twigA, 6.5, 0.10], [twigB, 5.5, 0.09], [twigC, 5, 0.08]].forEach(function (b) {
      var pts = b[0], wid = b[1] * u, al = b[2];
      smooth(ctx, pts);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = ink + (al * 0.3) + ')';
      ctx.lineWidth = wid * 2.4;
      ctx.stroke();
      ctx.strokeStyle = ink + al + ')';
      ctx.lineWidth = wid;
      ctx.stroke();
      ctx.strokeStyle = ink + (al * 1.35) + ')';
      ctx.lineWidth = Math.max(0.8, wid * 0.3);
      ctx.stroke();
    });

    var spots = [
      [0.955, 0.055, 1.0, 0.3], [0.905, 0.098, 0.8, 1.9], [0.862, 0.128, 0.92, 0.7],
      [0.818, 0.148, 0.72, 2.4], [0.762, 0.055, 0.86, 1.2], [0.708, 0.098, 0.66, 0.4],
      [0.668, 0.155, 0.8, 2.1], [0.996, 0.098, 0.62, 1.0], [0.782, 0.03, 0.55, 1.6],
      [0.723, 0.018, 0.48, 0.2], [0.936, 0.075, 0.5, 2.7]
    ];
    spots.forEach(function (s) {
      blossom(ctx, w * s[0], h * s[1], 16 * s[2] * u, s[3],
        'rgba(176,90,82,0.38)', 'rgba(138,74,54,0.66)', 0.8);
    });
    /* buds */
    for (var i = 0; i < 7; i++) {
      var bx = w * (0.64 + rand() * 0.34), by = h * (0.02 + rand() * 0.13);
      ctx.beginPath();
      ctx.ellipse(bx, by, 4 * u, 6 * u, rand() * 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(160,84,76,' + (0.2 + rand() * 0.14) + ')';
      ctx.fill();
    }
  }

  function drawDalbam(ctx, w, h, rand) {
    var g = ctx.createLinearGradient(0, 0, w * 0.25, h);
    g.addColorStop(0, '#22344f');
    g.addColorStop(0.42, '#18273f');
    g.addColorStop(1, '#0c1524');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    /* moon, kept above and right of the centred text */
    var mx = w * 0.80, my = h * 0.088, mr = w * 0.058;
    var glow = ctx.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 4.4);
    glow.addColorStop(0, 'rgba(246,232,190,.38)');
    glow.addColorStop(0.35, 'rgba(226,212,166,.12)');
    glow.addColorStop(1, 'rgba(226,212,166,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(mx - mr * 4.4, my - mr * 4.4, mr * 8.8, mr * 8.8);
    var mg = ctx.createRadialGradient(mx - mr * 0.25, my - mr * 0.3, mr * 0.1, mx, my, mr);
    mg.addColorStop(0, '#fdf6df');
    mg.addColorStop(0.7, '#f2e5bd');
    mg.addColorStop(1, '#e2d1a4');
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fillStyle = mg;
    ctx.fill();

    /* stars */
    for (var i = 0; i < 150; i++) {
      var sx = rand() * w, sy = rand() * h * 0.72;
      var sr = (0.5 + rand() * 1.7) * (w / 1080);
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(240,236,220,' + (0.12 + rand() * 0.5) + ')';
      ctx.fill();
      if (rand() < 0.1) {
        ctx.strokeStyle = 'rgba(240,236,220,' + (0.10 + rand() * 0.14) + ')';
        ctx.lineWidth = Math.max(0.5, 0.7 * (w / 1080));
        ctx.beginPath();
        ctx.moveTo(sx - sr * 3.6, sy); ctx.lineTo(sx + sr * 3.6, sy);
        ctx.moveTo(sx, sy - sr * 3.6); ctx.lineTo(sx, sy + sr * 3.6);
        ctx.stroke();
      }
    }

    /* thin clouds across the moon */
    for (var c = 0; c < 4; c++) {
      var cy = h * (0.10 + c * 0.045) + rand() * h * 0.02;
      var cw = w * (0.42 + rand() * 0.4);
      var cx = w * (0.36 + rand() * 0.34);
      ctx.beginPath();
      ctx.ellipse(cx, cy, cw / 2, (9 + rand() * 12) * (h / 1350), rand() * 0.06, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(232,226,206,' + (0.035 + rand() * 0.045) + ')';
      ctx.fill();
    }

    /* far ridge */
    ctx.beginPath();
    ctx.moveTo(0, h * 0.80);
    for (var x = 0; x <= w; x += w / 12) {
      ctx.quadraticCurveTo(x + w / 24, h * (0.765 + rand() * 0.03), x + w / 12, h * (0.80 + rand() * 0.012));
    }
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
    ctx.fillStyle = 'rgba(9,16,28,.55)';
    ctx.fill();

    /* horizon haze */
    var hg = ctx.createLinearGradient(0, h * 0.60, 0, h);
    hg.addColorStop(0, 'rgba(12,21,36,0)');
    hg.addColorStop(1, 'rgba(8,14,26,.6)');
    ctx.fillStyle = hg;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);
  }

  function drawChangsal(ctx, w, h, rand) {
    hanjiBase(ctx, w, h, rand, true);

    /* warm sun wash from the upper right */
    var sg = ctx.createRadialGradient(w * 0.86, h * 0.06, 0, w * 0.86, h * 0.06, Math.max(w, h) * 0.85);
    sg.addColorStop(0, 'rgba(255,226,164,.55)');
    sg.addColorStop(0.45, 'rgba(255,230,180,.18)');
    sg.addColorStop(1, 'rgba(255,232,190,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, w, h);

    /* lattice window shadow, upper right, soft and fading before the text body */
    var ww = w * 0.58, hh = h * 0.36;
    ctx.save();
    ctx.translate(w * 0.50, -h * 0.06);
    ctx.rotate(-0.17);

    var panel = ctx.createLinearGradient(0, 0, ww, hh);
    panel.addColorStop(0, 'rgba(255,240,205,.22)');
    panel.addColorStop(1, 'rgba(255,236,196,.06)');
    ctx.fillStyle = panel;
    ctx.fillRect(0, 0, ww, hh);

    function bar(x, y, bw, bh) {
      [[4.2, 0.016], [2.1, 0.024], [1.0, 0.034]].forEach(function (p) {
        ctx.fillStyle = 'rgba(104,70,36,' + p[1] + ')';
        ctx.fillRect(x - bw * (p[0] - 1) / 2, y - bh * (p[0] - 1) / 2, bw * p[0], bh * p[0]);
      });
    }
    var vn = 4, hn = 3, thick = 8 * (w / 1080);
    for (var i = 1; i < vn; i++) bar(ww * i / vn - thick / 2, 0, thick, hh);
    for (var j = 1; j < hn; j++) bar(0, hh * j / hn - thick / 2, ww, thick);
    bar(0, 0, thick * 1.8, hh);
    bar(ww - thick * 0.9, 0, thick * 1.8, hh);
    bar(0, 0, ww, thick * 1.5);
    bar(0, hh - thick * 0.75, ww, thick * 1.5);
    ctx.restore();

    /* let the shadow dissolve into the paper below the upper third */
    var fade = ctx.createLinearGradient(0, h * 0.20, 0, h * 0.56);
    fade.addColorStop(0, 'rgba(247,238,222,0)');
    fade.addColorStop(1, 'rgba(247,238,222,.72)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, h * 0.20, w, h * 0.36);

    /* dust motes in the light */
    for (var k = 0; k < 80; k++) {
      var dx = w * (0.3 + rand() * 0.66), dy = h * (0.02 + rand() * 0.34);
      ctx.beginPath();
      ctx.arc(dx, dy, (0.5 + rand() * 1.3) * (w / 1080), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,246,214,' + (0.15 + rand() * 0.38) + ')';
      ctx.fill();
    }
  }

  function drawYeonji(ctx, w, h, rand, opts) {
    opts = opts || {};
    hanjiBase(ctx, w, h, rand, false);

    /* soft yeonji wash at the corners */
    [[0, 0], [w, 0], [0, h], [w, h]].forEach(function (p) {
      var rg = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], Math.max(w, h) * 0.34);
      rg.addColorStop(0, 'rgba(163,66,58,.13)');
      rg.addColorStop(1, 'rgba(163,66,58,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    });

    var u = w / 1080;
    var m = (opts.inset != null ? opts.inset : 30) * u;
    if (opts.frame !== false) {
      ctx.strokeStyle = 'rgba(176,138,60,.55)';
      ctx.lineWidth = Math.max(1, 2.4 * u);
      ctx.strokeRect(m, m, w - 2 * m, h - 2 * m);
      ctx.strokeStyle = 'rgba(176,138,60,.3)';
      ctx.lineWidth = Math.max(0.6, 1 * u);
      ctx.strokeRect(m + 9 * u, m + 9 * u, w - 2 * m - 18 * u, h - 2 * m - 18 * u);
    }

    /* repeated dancheong dots along the top and bottom bands */
    var step = 24 * u;
    var dy = opts.frame === false ? m - 7 * u : m + 4.5 * u;
    for (var x = m + step; x < w - m - step / 2; x += step) {
      [dy, h - dy].forEach(function (yy) {
        ctx.beginPath();
        ctx.arc(x, yy, 2.1 * u, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(163,66,58,.45)';
        ctx.fill();
      });
    }
    for (var y = m + step; y < h - m - step / 2; y += step) {
      [dy, w - dy].forEach(function (xx) {
        ctx.beginPath();
        ctx.arc(xx, y, 2.1 * u, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(176,138,60,.5)';
        ctx.fill();
      });
    }

    /* corner flower ornaments */
    function corner(cx, cy, sx, sy) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sx, sy);
      for (var i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate(i * Math.PI * 2 / 5);
        ctx.beginPath();
        ctx.ellipse(0, -22 * (w / 1080), 8 * (w / 1080), 11 * (w / 1080), 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(163,66,58,.34)';
        ctx.fill();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 5 * (w / 1080), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(176,138,60,.75)';
      ctx.fill();
      /* leafy scroll */
      ctx.strokeStyle = 'rgba(105,124,96,.35)';
      ctx.lineWidth = Math.max(0.9, 1.6 * (w / 1080));
      ctx.beginPath();
      ctx.moveTo(-34 * (w / 1080), -34 * (w / 1080));
      ctx.quadraticCurveTo(-14 * (w / 1080), -30 * (w / 1080), -6 * (w / 1080), -18 * (w / 1080));
      ctx.stroke();
      ctx.restore();
    }
    var d = 62 * u;
    corner(m + d, m + d, 1, 1);
    corner(w - m - d, m + d, -1, 1);
    corner(m + d, h - m - d, 1, -1);
    corner(w - m - d, h - m - d, -1, -1);
  }

  function paintTheme(ctx, w, h, id, strength, opts) {
    var th = themeOf(id);
    var rand = rng(id === 'maehwa' ? 17950 : id === 'dalbam' ? 1795 : id === 'changsal' ? 2026 : 17951);
    ctx.save();
    ctx.globalAlpha = strength == null ? 1 : strength;
    if (id === 'dalbam') drawDalbam(ctx, w, h, rand);
    else if (id === 'changsal') drawChangsal(ctx, w, h, rand);
    else if (id === 'yeonji') drawYeonji(ctx, w, h, rand, opts);
    else { hanjiBase(ctx, w, h, rand, false); drawMaehwa(ctx, w, h, rand); }
    if (id !== 'dalbam') vignette(ctx, w, h, false);
    else vignette(ctx, w, h, true);
    ctx.restore();
  }

  /* ---------- cached backgrounds (kept small: at most two full cards) ---------- */
  var cardBg = {}, bgOrder = [];
  function cardBackground(id) {
    if (cardBg[id]) return cardBg[id];
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    paintTheme(cv.getContext('2d'), W, H, id, 1, { frame: false, inset: 52 });
    cardBg[id] = cv;
    bgOrder.push(id);
    while (bgOrder.length > 2) delete cardBg[bgOrder.shift()];
    return cv;
  }
  var thumbCache = {};
  function thumbOf(id) {
    if (thumbCache[id]) return thumbCache[id];
    var src = document.createElement('canvas');
    src.width = 216; src.height = 270;
    paintTheme(src.getContext('2d'), 216, 270, id, 1, { frame: false, inset: 10 });
    var cv = document.createElement('canvas');
    cv.width = 108; cv.height = 135;
    var c2 = cv.getContext('2d');
    c2.imageSmoothingQuality = 'high';
    c2.drawImage(src, 0, 0, 108, 135);
    thumbCache[id] = cv.toDataURL('image/jpeg', 0.85);
    return thumbCache[id];
  }

  /* ============================================================
     CARD (1080 × 1350)
     ============================================================ */
  function measureSpaced(ctx, text, spacing) {
    var chars = Array.from(String(text));
    var total = 0;
    for (var i = 0; i < chars.length; i++) total += ctx.measureText(chars[i]).width + spacing;
    return Math.max(0, total - spacing);
  }
  function drawSpaced(ctx, text, x, y, spacing) {
    var chars = Array.from(String(text));
    var cx = x;
    ctx.textAlign = 'left';
    for (var i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], cx, y);
      cx += ctx.measureText(chars[i]).width + spacing;
    }
    ctx.textAlign = 'center';
  }
  function wrapText(ctx, text, maxW) {
    var out = [];
    var paras = String(text == null ? '' : text).replace(/\r/g, '').split('\n');
    for (var p = 0; p < paras.length; p++) {
      var para = paras[p];
      if (para === '') { out.push(''); continue; }
      var words = para.split(' ');
      var line = '';
      for (var i = 0; i < words.length; i++) {
        var word = words[i];
        if (word === '') continue;
        var cand = line ? line + ' ' + word : word;
        if (ctx.measureText(cand).width <= maxW) { line = cand; continue; }
        if (line) { out.push(line); line = ''; }
        var chars = Array.from(word);
        var buf = '';
        for (var k = 0; k < chars.length; k++) {
          var c2 = buf + chars[k];
          if (ctx.measureText(c2).width <= maxW) buf = c2;
          else { if (buf) out.push(buf); buf = chars[k]; }
        }
        line = buf;
      }
      out.push(line);
    }
    /* collapse trailing empty line */
    while (out.length && out[out.length - 1] === '') out.pop();
    return out;
  }
  function ellipsize(ctx, line, maxW) {
    var chars = Array.from(line);
    while (chars.length && ctx.measureText(chars.join('') + '…').width > maxW) chars.pop();
    return chars.join('') + '…';
  }

  function drawCardFrame(ctx, th) {
    var m = 40, m2 = 48;
    ctx.strokeStyle = hexA(th.gold, 0.55);
    ctx.lineWidth = 1.6;
    ctx.strokeRect(m, m, W - 2 * m, H - 2 * m);
    ctx.strokeStyle = hexA(th.gold, 0.28);
    ctx.lineWidth = 1;
    ctx.strokeRect(m2, m2, W - 2 * m2, H - 2 * m2);
    /* corner ticks */
    ctx.strokeStyle = hexA(th.gold, 0.7);
    ctx.lineWidth = 1.4;
    var t = 14;
    [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(function (c) {
      ctx.beginPath();
      ctx.moveTo(c[0] + c[2] * t, c[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(c[0], c[1] + c[3] * t);
      ctx.stroke();
    });
  }

  function drawSeal(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x + size / 2, y + size / 2);
    ctx.rotate(-0.045);
    ctx.globalAlpha = 0.93;
    ctx.fillStyle = '#a3423a';
    rr(ctx, -size / 2, -size / 2, size, size, size * 0.07);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,232,.5)';
    ctx.lineWidth = 1.8;
    rr(ctx, -size / 2 + 7, -size / 2 + 7, size - 14, size - 14, 3);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,248,238,.96)';
    ctx.font = '600 ' + Math.round(size * 0.34) + 'px ' + SERIF;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('餘', 0, -size * 0.2);
    ctx.fillText('白', 0, size * 0.22);
    ctx.restore();
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'center';
  }

  function makeCard(e) {
    var th = themeOf(e.theme);
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d');
    ctx.drawImage(cardBackground(th.id), 0, 0);
    drawCardFrame(ctx, th);

    var cx = W / 2;
    var ink = th.ink, soft = th.soft, accent = th.accent;
    var lang = e.lang || LANG;

    /* eyebrow with side rules */
    ctx.fillStyle = hexA(ink, 0.60);
    ctx.font = '600 19px ' + SANS;
    var eb = lang === 'en' ? 'KOREA TIME TRAVEL 1795' : '대한민국 시간여행 1795';
    var ebw = measureSpaced(ctx, eb, 7.2);
    drawSpaced(ctx, eb, cx - ebw / 2, 126, 7.2);
    ctx.strokeStyle = hexA(ink, 0.26);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - ebw / 2 - 26, 120); ctx.lineTo(cx - ebw / 2 - 78, 120);
    ctx.moveTo(cx + ebw / 2 + 26, 120); ctx.lineTo(cx + ebw / 2 + 78, 120);
    ctx.stroke();

    /* place tag */
    var tagText = e.tagKey ? (function () {
      var tg = tagObj(e.tagKey); return tg ? tg[lang] : '';
    })() : (e.tagText || '');
    if (!tagText) { var td = tagObj('today'); tagText = td ? td[lang] : ''; }
    ctx.fillStyle = hexA(accent, 0.92);
    ctx.font = '500 24px ' + SANS;
    ctx.textAlign = 'center';
    ctx.fillText(tagText, cx, 196);
    /* tiny diamond under the tag */
    ctx.fillStyle = hexA(accent, 0.55);
    ctx.beginPath();
    ctx.moveTo(cx, 214); ctx.lineTo(cx + 4, 219); ctx.lineTo(cx, 224); ctx.lineTo(cx - 4, 219);
    ctx.closePath();
    ctx.fill();

    /* title */
    var titleTop = 306, titleLH = 78, titleSize = 56;
    var titleLines = [];
    if (e.title && e.title.trim()) {
      ctx.font = '500 ' + titleSize + 'px ' + SERIF;
      titleLines = wrapText(ctx, e.title.trim(), 850);
      if (titleLines.length > 2) {
        titleLines = titleLines.slice(0, 2);
        titleLines[1] = ellipsize(ctx, titleLines[1], 850);
      }
      ctx.fillStyle = ink;
      ctx.font = '500 ' + titleSize + 'px ' + SERIF;
      titleLines.forEach(function (ln, i) {
        ctx.fillText(ln, cx, titleTop + i * titleLH);
      });
    }

    /* body */
    var bodyTopLimit = titleLines.length ? titleTop + (titleLines.length - 1) * titleLH + 66 : 330;
    var bodyBottom = 1000;
    var bodyMaxW = 872;
    var sizes = [41, 38, 35, 33, 31, 29];
    var chosen = null;
    for (var si = 0; si < sizes.length; si++) {
      var sz = sizes[si], lh = Math.round(sz * 1.62);
      ctx.font = '400 ' + sz + 'px ' + SERIF;
      var lines = wrapText(ctx, e.body || '', bodyMaxW);
      var maxLines = Math.floor((bodyBottom - bodyTopLimit) / lh);
      if (lines.length <= maxLines) { chosen = { size: sz, lh: lh, lines: lines, max: maxLines }; break; }
      if (si === sizes.length - 1) {
        var fit = Math.max(1, maxLines);
        lines = lines.slice(0, fit);
        lines[fit - 1] = ellipsize(ctx, lines[fit - 1], bodyMaxW);
        chosen = { size: sz, lh: lh, lines: lines, max: fit };
      }
    }
    /* body, balanced in the free space above the seal line */
    var blockH = chosen.lines.length * chosen.lh;
    var startY = bodyTopLimit + Math.max(0, (bodyBottom - bodyTopLimit - blockH) / 2) + chosen.lh;
    ctx.font = '400 ' + chosen.size + 'px ' + SERIF;
    ctx.fillStyle = hexA(ink, 0.93);
    chosen.lines.forEach(function (ln, i) {
      ctx.fillText(ln, cx, startY + i * chosen.lh);
    });

    /* divider */
    ctx.strokeStyle = hexA(accent, 0.42);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - 70, 1032); ctx.lineTo(cx + 70, 1032);
    ctx.stroke();
    ctx.fillStyle = hexA(accent, 0.5);
    ctx.beginPath();
    ctx.moveTo(cx, 1027); ctx.lineTo(cx + 4.5, 1032); ctx.lineTo(cx, 1037); ctx.lineTo(cx - 4.5, 1032);
    ctx.closePath();
    ctx.fill();

    /* date · signature */
    var sig = (e.nick || '').trim();
    var dateStr = fmtDate(e.date, lang);
    var line = sig ? dateStr + '   ·   ' + sig : dateStr;
    ctx.font = '400 25px ' + SERIF;
    var lw = ctx.measureText(line).width;
    ctx.fillStyle = hexA(ink, 0.85);
    ctx.fillText(line, cx - (sig ? 30 : 0), 1102);
    if (!sig) {
      ctx.font = '400 22px ' + SERIF;
      ctx.fillStyle = hexA(soft, 0.7);
    }

    /* seal */
    drawSeal(ctx, W - 168, 1058, 92);

    /* watermark */
    ctx.font = '400 18px ' + SANS;
    ctx.fillStyle = hexA(ink, 0.4);
    var wm = lang === 'en' ? 'KOREA TIME TRAVEL 1795 · gguumi-sk.github.io/joseon' : '대한민국 시간여행 1795 · gguumi-sk.github.io/joseon';
    drawSpaced(ctx, wm, cx - measureSpaced(ctx, wm, 1.6) / 2, 1284, 1.6);

    return cv;
  }

  /* ============================================================
     STORAGE
     ============================================================ */
  var KEY = 'joseon.journal.entries';
  var TKEY = 'joseon.journal.theme';
  var MAX = 30;

  function loadEntries() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return [];
      var j = JSON.parse(raw);
      if (!Array.isArray(j)) return [];
      return j.filter(function (x) { return x && typeof x === 'object'; }).slice(0, MAX);
    } catch (e) { return []; }
  }
  function saveEntries(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch (e) {}
  }
  function saveTheme(id) {
    try { localStorage.setItem(TKEY, id); } catch (e) {}
  }
  function loadTheme() {
    try {
      var t = localStorage.getItem(TKEY);
      for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === t) return t;
    } catch (e) {}
    return 'maehwa';
  }

  /* ============================================================
     STATE + DOM
     ============================================================ */
  var st = {
    theme: loadTheme(), tagKey: 'today', tagText: '',
    title: '', body: '', nick: '', date: todayISO(), id: null
  };
  var dom = {};
  var built = false, returnView = '', renderTimer = null, lastCanvas = null;
  var screenCache = { key: '', canvas: null };

  var SHELL =
    '<canvas class="jn-bg" id="jnBg" aria-hidden="true"></canvas>' +
    '<div class="jn-veil" aria-hidden="true"></div>' +
    '<header class="jn-bar">' +
      '<div class="jn-brand"><span class="mk">✍️ <span data-jn="brand">사색의 방</span></span>' +
      '<span class="rule"></span><span class="sb" data-jn="sub">여백의 일기</span></div>' +
      '<div class="jn-tools">' +
        '<button class="jn-btn jn-lang" type="button" data-testid="jnLang"><span data-jn="lang">EN</span></button>' +
        '<button class="jn-btn jn-snd" type="button" data-testid="jnSound" aria-pressed="false" aria-label="국악 배경음 켜기"><span class="ic" aria-hidden="true">🔇</span><span class="tx" data-jn="sndShort">국악</span><span class="st">OFF</span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span></button>' +
        '<button class="jn-btn jn-mine" type="button" data-testid="jnMine"><span data-jn="mine">내 사색첩</span> <b class="jn-count">0</b></button>' +
        '<button class="jn-btn jn-close" type="button" data-testid="jnClose" aria-label="닫기"><span class="ic">✕</span><span class="tx" data-jn="close">돌아가기</span></button>' +
      '</div>' +
    '</header>' +
    '<div class="jn-scroll" id="jnScroll"><div class="jn-wrap">' +
      '<div class="jn-head">' +
        '<p class="jn-kicker" data-jn="kicker">전통 배경 위에 남기는 하루</p>' +
        '<h1 class="jn-title" data-jn="h1">사색의 방</h1>' +
        '<p class="jn-lead" data-jn="lead"></p>' +
      '</div>' +
      '<div class="jn-grid">' +
          '<section class="jn-paper jn-paper-main">' +
            '<div class="jn-sec">' +
              '<div class="jn-sec-head"><span class="n">一</span><b data-jn="themeLabel">배경</b>' +
              '<span class="hint" data-jn="themeHint">네 가지 전통 배경</span></div>' +
              '<div class="jn-themes" id="jnThemes" role="group"></div>' +
            '</div>' +
            '<div class="jn-sec">' +
              '<div class="jn-sec-head"><span class="n">二</span><b data-jn="tagLabel">어디서, 무엇을 보며</b></div>' +
              '<div class="jn-tags" id="jnTags" role="group"></div>' +
              '<input class="jn-input" id="jnTagCustom" type="text" maxlength="40" data-jnp="customPh" aria-label="custom place">' +
            '</div>' +
            '<div class="jn-sec">' +
              '<div class="jn-sec-head"><span class="n">三</span><b data-jn="titleLabel">사색 · 일기</b></div>' +
              '<input class="jn-input jn-title-in" id="jnTitleIn" type="text" maxlength="60" data-jnp="titlePh" data-testid="jnTitle">' +
              '<textarea class="jn-body" id="jnBody" maxlength="420" data-jnp="bodyPh" data-testid="jnBody" aria-label="body"></textarea>' +
              '<div class="jn-meta"><span class="jn-counter" id="jnCounter"></span>' +
              '<button class="jn-sample" id="jnSample" type="button" data-jn="sample">예시로 채워 보기</button></div>' +
              '<p class="jn-ghint" data-jn="countHint">200~300자 내외가 가장 예쁘게 들어갑니다</p>' +
            '</div>' +
          '</section>' +
          '<div class="jn-col jn-prev-col">' +
            '<div class="jn-prev-head"><span class="lbl" data-jn="prev">미리보기</span><span class="cap" data-jn="prevCap"></span></div>' +
            '<div class="jn-prev-frame"><img id="jnPreview" alt="keepsake card preview" width="1080" height="1350"></div>' +
            '<p class="jn-ios" data-jn="ios"></p>' +
            '<div class="jn-keep"><button class="jn-btn" id="jnKeepBtn" type="button" data-testid="jnKeep" data-jn="keep" style="width:100%">🪷 사색첩에 담기</button></div>' +
          '</div>' +
          '<section class="jn-paper jn-paper-sign">' +
            '<div class="jn-sec" style="padding-top:4px">' +
              '<div class="jn-sec-head"><span class="n">四</span><b data-jn="signLabel">서명 · 날짜</b></div>' +
              '<div class="jn-row">' +
                '<label class="jn-field"><span data-jn="dateLb">날짜</span><input class="jn-input" id="jnDate" type="date"></label>' +
                '<label class="jn-field"><span data-jn="nickLb">서명 (선택)</span><input class="jn-input" id="jnNick" type="text" maxlength="16" data-jnp="nickPh"></label>' +
              '</div>' +
              '<p class="jn-note" data-jn="note"></p>' +
              '<div class="jn-actions">' +
                '<button class="jn-btn primary" id="jnSaveBtn" type="button" data-testid="jnSave" data-jn="save">📥 이미지로 저장</button>' +
                '<button class="jn-btn" id="jnShareBtn" type="button" data-testid="jnShare" data-jn="share">📤 공유하기</button>' +
                '<button class="jn-btn ghost" id="jnNewBtn" type="button" data-testid="jnNew" data-jn="newOne">새 일기</button>' +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>' +
    '</div></div>' +
    '<div class="jn-sheet" id="jnSheet" hidden><div class="jn-sheet-card" role="dialog" aria-modal="true">' +
      '<div class="jn-sheet-head"><b data-jn="sheetTitle">내 사색첩</b><span class="cnt" id="jnSheetCount"></span>' +
      '<button class="x" type="button" id="jnSheetClose" aria-label="close">×</button></div>' +
      '<div class="jn-list" id="jnList"></div>' +
    '</div></div>' +
    '<div class="jn-toast" id="jnToast" role="status" aria-live="polite"></div>';

  function build() {
    if (built) return;
    built = true;
    root.innerHTML = SHELL;
    dom.bg = $('#jnBg');
    dom.scroll = $('#jnScroll');
    dom.themes = $('#jnThemes');
    dom.tags = $('#jnTags');
    dom.tagCustom = $('#jnTagCustom');
    dom.title = $('#jnTitleIn');
    dom.body = $('#jnBody');
    dom.counter = $('#jnCounter');
    dom.date = $('#jnDate');
    dom.nick = $('#jnNick');
    dom.preview = $('#jnPreview');
    dom.toast = $('#jnToast');
    dom.sheet = $('#jnSheet');
    dom.list = $('#jnList');
    dom.sheetCount = $('#jnSheetCount');
    dom.mineCount = $('.jn-count');
    dom.snd = $('.jn-snd');

    bind();
    renderThemes();
    renderTagButtons();
    dom.date.value = st.date;
  }

  function syncTexts() {
    $$('[data-jn]').forEach(function (n) { n.textContent = T(n.getAttribute('data-jn')); });
    $$('[data-jnp]').forEach(function (n) { n.placeholder = T(n.getAttribute('data-jnp')); });
    $$('.jn-lang').forEach(function (b) { b.querySelector('span').textContent = T('lang'); b.title = T('langTitle'); });
    $$('.jn-mine').forEach(function (b) {
      var sp = b.querySelector('span');
      if (sp) sp.textContent = window.innerWidth < 480 ? T('mineShort') : T('mine');
    });
    $$('.jn-close').forEach(function (b) {
      b.querySelector('.tx').textContent = T('close');
      b.setAttribute('aria-label', T('closeTitle'));
      b.title = T('closeTitle');
    });
    dom.tagCustom.setAttribute('aria-label', T('customPh'));
    renderThemeLabels();
    renderTagButtons();
    updateCounter();
    syncSoundBtn();
    dom.sheetCount.textContent = T('sheetCount', { n: loadEntries().length });
    if (!dom.sheet.hidden) renderList();
    root.setAttribute('aria-label', LANG === 'en' ? 'Journal — a page of quiet' : '사색의 방 · 여백의 일기');
  }

  /* ---------- themes UI ---------- */
  function renderThemes() {
    dom.themes.innerHTML = '';
    THEMES.forEach(function (th) {
      var b = el('button', 'jn-theme');
      b.type = 'button';
      b.setAttribute('data-theme-id', th.id);
      b.setAttribute('data-testid', 'jnTheme-' + th.id);
      b.setAttribute('aria-pressed', th.id === st.theme ? 'true' : 'false');
      b.innerHTML = '<span class="th"></span><span class="lb"></span>';
      b.addEventListener('click', function () { setTheme(th.id); });
      dom.themes.appendChild(b);
    });
    renderThemeLabels();
  }
  function renderThemeLabels() {
    $$('.jn-theme').forEach(function (b) {
      var id = b.getAttribute('data-theme-id');
      var th = themeOf(id);
      b.setAttribute('aria-label', LANG === 'en' ? th.en : th.ko);
      b.querySelector('.lb').textContent = LANG === 'en' ? th.en : th.ko;
      var sw = b.querySelector('.th');
      try { sw.style.backgroundImage = 'url("' + thumbOf(id) + '")'; } catch (e) {}
      b.setAttribute('aria-pressed', id === st.theme ? 'true' : 'false');
    });
  }
  function renderTagButtons() {
    dom.tags.innerHTML = '';
    TAGS.forEach(function (tg) {
      var b = el('button', 'jn-tag');
      b.type = 'button';
      b.setAttribute('data-testid', 'jnTag-' + tg.id);
      b.textContent = tg[LANG];
      b.setAttribute('aria-pressed', st.tagKey === tg.id && !st.tagText ? 'true' : 'false');
      b.addEventListener('click', function () {
        st.tagKey = tg.id; st.tagText = '';
        dom.tagCustom.value = '';
        renderTagButtons();
        scheduleRender(true);
      });
      dom.tags.appendChild(b);
    });
  }
  function setTheme(id) {
    st.theme = id;
    saveTheme(id);
    root.setAttribute('data-theme', id);
    $$('.jn-theme').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-theme-id') === id ? 'true' : 'false'); });
    paintScreen();
    scheduleRender(true);
  }

  /* ---------- background for the writing room ---------- */
  function paintScreen() {
    if (!dom.bg) return;
    var rect = root.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width || window.innerWidth));
    var h = Math.max(480, Math.round(rect.height || window.innerHeight));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var key = st.theme + '|' + w + 'x' + h + '|' + dpr;
    if (screenCache.key === key && screenCache.canvas) {
      dom.bg.width = screenCache.canvas.width;
      dom.bg.height = screenCache.canvas.height;
      var g0 = dom.bg.getContext('2d');
      g0.clearRect(0, 0, dom.bg.width, dom.bg.height);
      g0.drawImage(screenCache.canvas, 0, 0);
      return;
    }
    var cv = document.createElement('canvas');
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    paintTheme(ctx, w, h, st.theme, st.theme === 'dalbam' ? 1 : 0.92);
    /* soft veil so the writing panel and headings sit calmly on the pattern */
    var vg = ctx.createRadialGradient(w * 0.42, h * 0.30, Math.min(w, h) * 0.06, w * 0.42, h * 0.30, Math.max(w, h) * 0.95);
    if (st.theme === 'dalbam') {
      vg.addColorStop(0, 'rgba(14,23,39,.62)');
      vg.addColorStop(0.6, 'rgba(14,23,39,.40)');
      vg.addColorStop(1, 'rgba(14,23,39,.20)');
    } else {
      vg.addColorStop(0, 'rgba(249,244,233,.70)');
      vg.addColorStop(0.6, 'rgba(249,244,233,.46)');
      vg.addColorStop(1, 'rgba(249,244,233,.16)');
    }
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
    screenCache = { key: key, canvas: cv };
    dom.bg.width = cv.width;
    dom.bg.height = cv.height;
    var g = dom.bg.getContext('2d');
    g.drawImage(cv, 0, 0);
  }

  /* ---------- entry <-> form ---------- */
  function collect() {
    return {
      theme: st.theme,
      tagKey: st.tagText ? '' : st.tagKey,
      tagText: st.tagText,
      title: st.title.trim(),
      body: st.body,
      nick: st.nick.trim(),
      date: st.date,
      lang: LANG
    };
  }
  function updateCounter() {
    var n = (st.body || '').length;
    dom.counter.textContent = T('count', { n: n });
    dom.counter.classList.toggle('over', n > 340);
  }

  /* ---------- card preview ---------- */
  function scheduleRender(now) {
    clearTimeout(renderTimer);
    if (now) renderPreview();
    else renderTimer = setTimeout(renderPreview, 380);
  }
  function previewEntry() {
    var e = collect();
    if (!e.body.trim()) {
      e.body = T('sampleBody');
      if (!e.title) e.title = T('sampleTitle');
    }
    if (!e.tagKey && !e.tagText) e.tagKey = 'today';
    return e;
  }
  var previewUrl = null;
  function renderPreview() {
    if (!built) return;
    var cv = makeCard(previewEntry());
    lastCanvas = cv;
    /* a blob URL keeps iOS Safari's press-and-hold "Add to Photos" available */
    try {
      cv.toBlob(function (blob) {
        if (!blob) {
          try { dom.preview.src = cv.toDataURL('image/jpeg', 0.92); } catch (e) {}
          return;
        }
        var u = URL.createObjectURL(blob);
        dom.preview.src = u;
        var old = previewUrl;
        previewUrl = u;
        if (old) setTimeout(function () { try { URL.revokeObjectURL(old); } catch (e) {} }, 1200);
      }, 'image/jpeg', 0.92);
    } catch (e) {
      try { dom.preview.src = cv.toDataURL('image/jpeg', 0.92); } catch (e2) {}
    }
    var real = collect();
    if (real.body.trim().length >= 8) autoKeep(real);
  }

  /* ---------- keep in my journal ---------- */
  function autoKeep(e) {
    var list = loadEntries();
    if (!st.id) st.id = 'j' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    var entry = {
      id: st.id, ts: Date.now(), theme: e.theme, tagKey: e.tagKey, tagText: e.tagText,
      title: e.title, body: e.body, nick: e.nick, date: e.date, lang: e.lang
    };
    var i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].id === st.id) { i = k; break; }
    if (i >= 0) list[i] = entry; else list.unshift(entry);
    var trimmed = false;
    if (list.length > MAX) { list.length = MAX; trimmed = true; }
    saveEntries(list);
    updateMineCount();
    return trimmed;
  }
  function updateMineCount() {
    if (dom.mineCount) dom.mineCount.textContent = loadEntries().length;
    if (dom.sheetCount) dom.sheetCount.textContent = T('sheetCount', { n: loadEntries().length });
  }

  /* ---------- my journal list ---------- */
  function openSheet() {
    renderList();
    dom.sheet.hidden = false;
    requestAnimationFrame(function () { dom.sheet.classList.add('on'); });
  }
  function closeSheet() {
    if (dom.sheet.hidden) return;
    dom.sheet.classList.remove('on');
    setTimeout(function () { dom.sheet.hidden = true; }, 220);
  }
  function renderList() {
    var list = loadEntries();
    dom.list.innerHTML = '';
    dom.sheetCount.textContent = T('sheetCount', { n: list.length });
    if (!list.length) {
      dom.list.appendChild(el('div', 'jn-empty', esc(T('empty'))));
      return;
    }
    list.forEach(function (en) {
      var row = el('div', 'jn-item');
      var sw = el('span', 'sw');
      try { sw.style.backgroundImage = 'url("' + thumbOf(en.theme) + '")'; } catch (e) {}
      var tx = el('div', 'tx');
      var b = el('b');
      var label = (en.title || '').trim() || (en.body || '').trim().split('\n')[0] || T('untitled');
      b.textContent = label.length > 42 ? label.slice(0, 42) + '…' : label;
      var meta = el('span');
      var tg = en.tagKey ? tagObj(en.tagKey) : null;
      var tagLabel = tg ? tg[LANG] : (en.tagText || '');
      meta.textContent = fmtDate(en.date, LANG) + (tagLabel ? ' · ' + tagLabel : '');
      tx.appendChild(b); tx.appendChild(meta);
      var go = el('button', 'go');
      go.type = 'button';
      go.textContent = T('open');
      go.addEventListener('click', function () { loadEntry(en.id); });
      var del = el('button', 'del');
      del.type = 'button';
      del.setAttribute('aria-label', T('del'));
      del.innerHTML = '🗑';
      del.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (!window.confirm(T('delConfirm'))) return;
        removeEntry(en.id);
      });
      row.appendChild(sw); row.appendChild(tx); row.appendChild(go); row.appendChild(del);
      dom.list.appendChild(row);
    });
  }
  function loadEntry(id) {
    var list = loadEntries();
    var en = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) { en = list[i]; break; }
    if (!en) return;
    st.id = en.id;
    st.theme = themeOf(en.theme).id;
    st.tagKey = en.tagKey || '';
    st.tagText = en.tagText || '';
    st.title = en.title || '';
    st.body = en.body || '';
    st.nick = en.nick || '';
    st.date = en.date || todayISO();
    root.setAttribute('data-theme', st.theme);
    dom.title.value = st.title;
    dom.body.value = st.body;
    dom.nick.value = st.nick;
    dom.date.value = st.date;
    dom.tagCustom.value = st.tagText;
    renderTagButtons();
    updateCounter();
    paintScreen();
    renderThemeLabels();
    scheduleRender(true);
    closeSheet();
    dom.scroll.scrollTo({ top: 0, behavior: 'smooth' });
    toast(T('open') + ' · ' + fmtDate(st.date, LANG), 1600);
  }
  function removeEntry(id) {
    var list = loadEntries().filter(function (x) { return x.id !== id; });
    saveEntries(list);
    if (st.id === id) st.id = null;
    updateMineCount();
    renderList();
  }

  /* ---------- saving & sharing ---------- */
  function ensureCard() {
    return makeCard(previewEntry());
  }
  function guardEmpty() {
    if (!collect().body.trim()) { toast(T('emptyBody'), 2400); return false; }
    return true;
  }
  function doSave(quiet) {
    if (!guardEmpty()) return;
    toast(T('busy'), 1100);
    var cv = ensureCard();
    lastCanvas = cv;
    autoKeep(collect());
    cv.toBlob(function (blob) {
      if (!blob) { toast(T('shareFallback'), 2600); return; }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'joseon-journal-' + (st.date || todayISO()) + '-' + st.theme + '.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      ga('journal_save', { theme: st.theme, chars: collect().body.length, lang: LANG });
      if (!quiet) toast(T('saved'), 2200);
    }, 'image/png');
  }
  function doShare() {
    if (!guardEmpty()) return;
    var cv = ensureCard();
    lastCanvas = cv;
    autoKeep(collect());
    var name = 'joseon-journal-' + (st.date || todayISO()) + '-' + st.theme + '.png';
    cv.toBlob(function (blob) {
      if (!blob) { doSave(true); return; }
      var file = null;
      try { file = new File([blob], name, { type: 'image/png' }); } catch (e) { file = null; }
      var text = T('shareTitle');
      if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: text, text: text }).then(function () {
          ga('journal_share', { theme: st.theme, method: 'share', lang: LANG });
          toast(T('shared'), 1800);
        }, function (err) {
          if (err && err.name === 'AbortError') return;
          doSave(true);
          toast(T('shareFallback'), 3000);
        });
      } else {
        doSave(true);
        ga('journal_share', { theme: st.theme, method: 'fallback', lang: LANG });
        toast(T('shareFallback'), 3000);
      }
    }, 'image/png');
  }

  /* ---------- bindings ---------- */
  function bind() {
    dom.title.addEventListener('input', function () { st.title = this.value; scheduleRender(); });
    dom.body.addEventListener('input', function () { st.body = this.value; updateCounter(); scheduleRender(); });
    dom.nick.addEventListener('input', function () { st.nick = this.value; scheduleRender(); });
    dom.date.addEventListener('change', function () { st.date = this.value || todayISO(); scheduleRender(true); });
    dom.tagCustom.addEventListener('input', function () {
      st.tagText = this.value.trim();
      st.tagKey = st.tagText ? '' : 'today';
      $$('.jn-tag').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      scheduleRender();
    });
    $('#jnSample').addEventListener('click', function () {
      st.title = T('sampleTitle');
      st.body = T('sampleBody');
      st.tagKey = 'today'; st.tagText = '';
      st.nick = st.nick || T('signDefault');
      dom.title.value = st.title;
      dom.body.value = st.body;
      dom.nick.value = st.nick;
      dom.tagCustom.value = '';
      renderTagButtons();
      updateCounter();
      scheduleRender(true);
    });
    $('#jnSaveBtn').addEventListener('click', function () { doSave(false); });
    $('#jnShareBtn').addEventListener('click', function () { doShare(); });
    $('#jnKeepBtn').addEventListener('click', function () {
      if (!guardEmpty()) return;
      var trimmed = autoKeep(collect());
      ga('journal_keep', { theme: st.theme, lang: LANG });
      toast(trimmed ? T('limit') : T('kept'), 2200);
    });
    $('#jnNewBtn').addEventListener('click', function () {
      autoKeepIfAny();
      st.id = null;
      st.title = ''; st.body = ''; st.nick = ''; st.tagKey = 'today'; st.tagText = '';
      st.date = todayISO();
      dom.title.value = ''; dom.body.value = ''; dom.nick.value = ''; dom.tagCustom.value = '';
      dom.date.value = st.date;
      renderTagButtons();
      updateCounter();
      scheduleRender(true);
      dom.scroll.scrollTo({ top: 0, behavior: 'smooth' });
      try { dom.body.focus({ preventScroll: true }); } catch (e) {}
    });
    $('.jn-close').addEventListener('click', function () { close(); });
    $$('.jn-lang').forEach(function (b) { b.addEventListener('click', function () { toggleLang(); }); });
    if (dom.snd) dom.snd.addEventListener('click', function (e) { e.stopPropagation(); toggleSound(); });
    $('.jn-mine').addEventListener('click', function () { openSheet(); });
    $('#jnSheetClose').addEventListener('click', function () { closeSheet(); });
    dom.sheet.addEventListener('click', function (e) { if (e.target === dom.sheet) closeSheet(); });

    window.addEventListener('resize', function () {
      if (!root.classList.contains('open')) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { paintScreen(); }, 220);
    });
  }
  var resizeTimer = null;
  function autoKeepIfAny() {
    var e = collect();
    if (e.body.trim().length >= 8) autoKeep(e);
  }

  function toggleLang() {
    var next = otherLang();
    LANG = next;
    try { document.documentElement.lang = LANG; } catch (e) {}
    if (window.__hanyang && typeof window.__hanyang.setLang === 'function') {
      try { window.__hanyang.setLang(LANG); } catch (e) {}
    }
    syncTexts();
    scheduleRender(true);
  }

  /* ============================================================
     국악 배경음 — 황·태·중·임·남 다섯 음을 실시간 합성한다
     가야금 뜯는 선율 + 대금의 숨결 + 풍경의 여운. 외부 음원 0.
     ============================================================ */
  var SKEY = 'joseon.journal.music';
  var HKEY = 'joseon.journal.musicHint';
  var SND = {
    ctx: null, master: null, bus: null, analyser: null,
    on: false, built: false, timer: null, notes: 0, want: false, armed: false, trace: [], lastMotif: -1, hintTimer: null
  };

  function soundPref() { try { return localStorage.getItem(SKEY) === 'on'; } catch (e) { return false; } }
  function setSoundPref(v) { try { localStorage.setItem(SKEY, v ? 'on' : 'off'); } catch (e) {} }

  /* 황종(C)을 으뜸음으로 한 다섯 음. 순정률이라 겹치는 음이 맑게 울린다. */
  var HWANG = 261.63;
  var YUL = [1, 9 / 8, 4 / 3, 3 / 2, 5 / 3];   /* 황 · 태 · 중 · 임 · 남 */
  function degFreq(d) {
    var o = Math.floor(d / 5), i = d - o * 5;
    return HWANG * YUL[i] * Math.pow(2, o);
  }

  var NOISE_BUF = null;
  function noiseBuf(ctx) {
    if (NOISE_BUF) return NOISE_BUF;
    var n = Math.floor(ctx.sampleRate * 0.4);
    var b = ctx.createBuffer(1, n, ctx.sampleRate);
    var d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    NOISE_BUF = b;
    return b;
  }

  /* 방의 잔향 — 감쇠하는 노이즈로 만든 짧은 리버브 */
  function impulse(ctx, sec, decay) {
    var rate = ctx.sampleRate, len = Math.floor(rate * sec);
    var buf = ctx.createBuffer(2, len, rate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) {
        var fade = i < rate * 0.012 ? i / (rate * 0.012) : 1;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * fade;
      }
    }
    return buf;
  }

  function buildSound() {
    if (SND.built) return SND.ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      var ctx = new AC();

      var master = ctx.createGain();
      master.gain.value = 0.0001;
      var analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      master.connect(analyser);
      analyser.connect(ctx.destination);

      var low = ctx.createBiquadFilter();
      low.type = 'lowpass'; low.frequency.value = 2300; low.Q.value = 0.5;
      var shelf = ctx.createBiquadFilter();
      shelf.type = 'highshelf'; shelf.frequency.value = 4800; shelf.gain.value = -5;
      low.connect(shelf);

      var dry = ctx.createGain(); dry.gain.value = 0.72;
      shelf.connect(dry); dry.connect(master);

      var conv = ctx.createConvolver();
      conv.buffer = impulse(ctx, 4.4, 2.6);
      var wet = ctx.createGain(); wet.gain.value = 0.34;
      shelf.connect(conv); conv.connect(wet); wet.connect(master);

      var bus = ctx.createGain(); bus.gain.value = 1;
      bus.connect(low);

      /* 방의 공기처럼 낮게 깔리는 황종·임종 — 아주 느리게 숨쉰다 */
      var drone = ctx.createGain(); drone.gain.value = 0.016;
      drone.connect(low);
      [[65.41, 0.55], [98.0, 0.30], [130.81, 0.13]].forEach(function (p) {
        var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = p[0];
        var g = ctx.createGain(); g.gain.value = p[1];
        o.connect(g); g.connect(drone); o.start();
        var o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = p[0] * 1.0035;
        var g2 = ctx.createGain(); g2.gain.value = p[1] * 0.55;
        o2.connect(g2); g2.connect(drone); o2.start();
      });
      var lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.026;
      var lfoGain = ctx.createGain(); lfoGain.gain.value = 0.005;
      lfo.connect(lfoGain); lfoGain.connect(drone.gain); lfo.start();

      SND.ctx = ctx; SND.master = master; SND.bus = bus; SND.analyser = analyser;
      SND.built = true;
      return ctx;
    } catch (e) { return null; }
  }

  function pannedOut(panValue) {
    var ctx = SND.ctx;
    var out = ctx.createGain(); out.gain.value = 1;
    if (ctx.createStereoPanner) {
      var p = ctx.createStereoPanner();
      p.pan.value = panValue;
      out.connect(p); p.connect(SND.bus);
    } else {
      out.connect(SND.bus);
    }
    return out;
  }

  /* 가야금 — 손톱으로 뜯는 순간의 마찰음 + 명주실이 길게 우는 몸통 */
  function playPluck(deg, at, level, long) {
    var ctx = SND.ctx;
    if (!ctx || !SND.bus) return;
    var f = degFreq(deg);
    var t = (at != null) ? at : ctx.currentTime + 0.02;
    var dur = long ? 4.8 : 2.9;
    var amp = level * (deg >= 5 ? 0.88 : 1);
    var out = pannedOut((Math.random() * 2 - 1) * 0.30);

    var env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(amp, t + 0.014);
    env.gain.exponentialRampToValueAtTime(amp * 0.30, t + 0.34);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    env.connect(out);

    var o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 1.0007;
    var g2 = ctx.createGain(); g2.gain.value = 0.66;
    o2.connect(g2); g2.connect(env);
    o1.connect(env);

    /* 전성 — 줄을 눌러 살짝 올렸다가 제자리로, 끝음은 퇴성으로 내려앉는다 */
    [o1, o2].forEach(function (o) {
      o.detune.setValueAtTime(20, t);
      o.detune.linearRampToValueAtTime(0, t + 0.17);
      if (long) {
        o.detune.setValueAtTime(0, t + 0.55);
        o.detune.linearRampToValueAtTime(-32, t + 1.6);
      }
    });

    [[2.004, 0.14, 0.55], [3.01, 0.055, 0.34], [4.03, 0.022, 0.22]].forEach(function (p) {
      var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * p[0];
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(amp * p[1], t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + p[2] * 1.4);
      o.connect(g); g.connect(out);
      o.start(t); o.stop(t + p[2] * 1.5);
    });

    var nb = ctx.createBufferSource(); nb.buffer = noiseBuf(ctx);
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = Math.min(5600, f * 3.2); bp.Q.value = 0.9;
    var ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(amp * 0.09, t + 0.004);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    nb.connect(bp); bp.connect(ng); ng.connect(out);
    nb.start(t); nb.stop(t + 0.3);

    o1.start(t); o1.stop(t + dur + 0.2);
    o2.start(t); o2.stop(t + dur + 0.2);
    SND.notes++;
    SND.trace.push({ deg: deg, at: Math.round((t - ctx.currentTime) * 100) / 100, hz: Math.round(f) });
    if (SND.trace.length > 80) SND.trace.shift();
  }

  /* 대금 — 숨이 섞인 낮은 울림, 느린 요성(떨림)으로 길게 남는다 */
  function playDaegeum(deg, at, level, dur) {
    var ctx = SND.ctx;
    if (!ctx || !SND.bus) return;
    var f = degFreq(deg);
    var t = (at != null) ? at : ctx.currentTime + 0.3;
    var len = dur || 5.2;
    var out = pannedOut(-0.12);
    var env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.9);
    env.gain.setValueAtTime(level, t + Math.max(1.0, len - 1.7));
    env.gain.exponentialRampToValueAtTime(0.0001, t + len);
    env.connect(out);

    var o1 = ctx.createOscillator(); o1.type = 'triangle'; o1.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2.002;
    var g2 = ctx.createGain(); g2.gain.value = 0.10;
    o2.connect(g2); g2.connect(env);
    o1.connect(env);

    var vib = ctx.createOscillator(); vib.type = 'sine'; vib.frequency.value = 5.0 + Math.random() * 0.6;
    var vg = ctx.createGain(); vg.gain.value = 9;
    vib.connect(vg); vg.connect(o1.detune); vg.connect(o2.detune);

    var nb = ctx.createBufferSource(); nb.buffer = noiseBuf(ctx); nb.loop = true;
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = Math.min(3600, f * 1.8); bp.Q.value = 0.55;
    var ng = ctx.createGain(); ng.gain.value = 0.42;
    nb.connect(bp); bp.connect(ng); ng.connect(env);

    o1.start(t); o1.stop(t + len + 0.2);
    o2.start(t); o2.stop(t + len + 0.2);
    vib.start(t); vib.stop(t + len + 0.2);
    nb.start(t); nb.stop(t + len + 0.2);
    SND.notes++;
  }

  /* 풍경 — 처마 끝에서 아주 가끔, 멀리 */
  function playChime(at, level) {
    var ctx = SND.ctx;
    if (!ctx || !SND.bus) return;
    var t = (at != null) ? at : ctx.currentTime + 0.1;
    var base = 1046.5 * (Math.random() < 0.5 ? 1 : 9 / 8);
    var out = pannedOut((Math.random() < 0.5 ? -1 : 1) * 0.45);
    var env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(level, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 7.2);
    env.connect(out);
    [[1, 1, 7.4], [2.76, 0.38, 4.2], [5.4, 0.15, 2.4], [8.94, 0.06, 1.3]].forEach(function (p) {
      var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = base * p[0];
      var g = ctx.createGain(); g.gain.value = p[1];
      o.connect(g); g.connect(env);
      o.start(t); o.stop(t + p[2]);
    });
  }

  /* 한 마디 = 세에서 다섯 음, 그 사이는 쉼. 마디 끝에 5~8초의 여백. */
  var MOTIFS = [
    [1, 2, 3, 2, 1],
    [0, 1, 2, 1, 0],
    [2, 3, 4, 3, 2],
    [0, 2, 3, 2, 0],
    [3, 4, 3, 1, 0],
    [1, 3, 2, 0],
    [0, 1, 0]
  ];

  function nextPhrase() {
    if (!SND.on || !SND.ctx) return;
    var ctx = SND.ctx;
    var t0 = ctx.currentTime + 0.2;
    var mi = Math.floor(Math.random() * MOTIFS.length);
    if (mi === SND.lastMotif) mi = (mi + 1 + Math.floor(Math.random() * (MOTIFS.length - 1))) % MOTIFS.length;
    SND.lastMotif = mi;
    var m = MOTIFS[mi];
    var shift = Math.random() < 0.16 ? 5 : 0;   /* 드물게 한 옥타브 위 청을 섞는다 */
    var at = 0, lastAt = 0, lastDeg = 0;

    for (var i = 0; i < m.length; i++) {
      var last = (i === m.length - 1);
      var deg = m[i] + shift;
      if (!last && at > 0.4 && Math.random() < 0.2) {
        playPluck(Math.min(9, deg + 1), t0 + at - 0.17, 0.09, false);
      }
      playPluck(deg, t0 + at, last ? 0.24 : 0.15 + Math.random() * 0.06, last);
      lastAt = at; lastDeg = deg;
      at += last ? 0 : (1.05 + Math.random() * 0.8);
    }

    if (Math.random() < 0.42) {
      playDaegeum(Math.max(0, lastDeg - (Math.random() < 0.5 ? 1 : 0)),
        t0 + lastAt + 0.5, 0.072, 5.2 + Math.random() * 1.4);
    }
    if (Math.random() < 0.28) {
      playChime(t0 + lastAt + 1.5 + Math.random() * 1.2, 0.032);
    }

    var rest = 5000 + Math.random() * 2800;
    clearTimeout(SND.timer);
    SND.timer = setTimeout(nextPhrase, lastAt * 1000 + rest);
  }

  function fadeIn(seconds) {
    if (!SND.ctx || !SND.master) return;
    var t = SND.ctx.currentTime, g = SND.master.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(Math.max(0.0001, g.value), t);
    g.exponentialRampToValueAtTime(0.5, t + (seconds || 3.6));
  }
  function fadeOut(seconds) {
    if (!SND.ctx || !SND.master) return;
    var t = SND.ctx.currentTime, g = SND.master.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(Math.max(0.0001, g.value), t);
    g.exponentialRampToValueAtTime(0.0001, t + (seconds || 1.9));
  }

  function begin() {
    if (SND.on) return;
    SND.on = true;
    SND.notes = 0;
    fadeIn(3.6);
    clearTimeout(SND.timer);
    SND.timer = setTimeout(nextPhrase, 1100);
    syncSoundBtn();
  }

  function stopSound() {
    SND.want = false;
    if (!SND.on) { syncSoundBtn(); return; }
    SND.on = false;
    clearTimeout(SND.timer);
    fadeOut(1.9);
    syncSoundBtn();
    var ctx = SND.ctx;
    setTimeout(function () {
      if (!SND.on && ctx && ctx.state === 'running' && ctx.suspend) {
        try { ctx.suspend(); } catch (e) {}
      }
    }, 2200);
  }

  /* 처음 켜는 순간이 사용자의 손짓이어야 iOS Safari가 소리를 열어 준다 */
  function startSound() {
    var ctx = buildSound();
    if (!ctx) return false;
    var go = function () { if (ctx.state === 'running') begin(); };
    if (ctx.state === 'suspended' && ctx.resume) {
      ctx.resume().then(go, function () { syncSoundBtn(); });
    } else { go(); }
    return true;
  }

  function toggleSound() {
    if (SND.on || SND.want) {
      setSoundPref(false);
      stopSound();
      ga('journal_music', { state: 'off', lang: LANG });
      return;
    }
    setSoundPref(true);
    SND.want = true;
    clearTimeout(SND.hintTimer);
    if (dom.toast && dom.toast.classList.contains('on')) {
      dom.toast.classList.remove('on');
      clearTimeout(toastTimer);
    }
    if (!startSound()) { SND.want = false; return; }
    ga('journal_music', { state: 'on', lang: LANG });
  }

  function syncSoundBtn() {
    var b = dom.snd;
    if (!b) return;
    var on = SND.on;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.setAttribute('aria-label', on ? T('sndAriaOn') : T('sndAriaOff'));
    b.title = on ? T('sndOn') : T('sndAriaOff');
    b.querySelector('.ic').textContent = on ? '🎶' : '🔇';
    b.querySelector('.st').textContent = on ? 'ON' : 'OFF';
  }

  /* 다시 들어온 사람이 지난번에 켜 두었다면, 첫 손짓에 이어서 울린다 */
  function armSound() {
    if (!soundPref()) return;
    SND.want = true;
    var kick = function () {
      if (!SND.want || SND.on) return;
      startSound();
    };
    if (!SND.armed) {
      SND.armed = true;
      root.addEventListener('pointerdown', kick);
      root.addEventListener('keydown', kick);
      document.addEventListener('visibilitychange', function () {
        if (!SND.ctx) return;
        if (document.hidden) {
          if (SND.on) { clearTimeout(SND.timer); try { SND.ctx.suspend(); } catch (e) {} }
        } else if (SND.on && SND.ctx.state === 'suspended') {
          SND.ctx.resume().then(function () {
            clearTimeout(SND.timer);
            SND.timer = setTimeout(nextPhrase, 1300);
          }, function () {});
        }
      });
    }
    kick();
  }

  function maybeSoundHint() {
    var shown = '';
    try { shown = localStorage.getItem(HKEY) || ''; } catch (e) {}
    if (shown === '1') return;
    clearTimeout(SND.hintTimer);
    SND.hintTimer = setTimeout(function () {
      if (!root.classList.contains('open') || SND.on) return;
      try { localStorage.setItem(HKEY, '1'); } catch (e) {}
      toast(T('sndHint'), 4600);
    }, 1700);
  }

  function peakLevel() {
    if (!SND.analyser) return 0;
    var b = new Float32Array(SND.analyser.fftSize);
    SND.analyser.getFloatTimeDomainData(b);
    var p = 0;
    for (var i = 0; i < b.length; i++) { var v = Math.abs(b[i]); if (v > p) p = v; }
    return p;
  }

  /* ============================================================
     OPEN / CLOSE
     ============================================================ */
  function open(opts) {
    opts = opts || {};
    build();
    LANG = pageLang();
    root.setAttribute('data-theme', st.theme);
    returnView = (document.getElementById('exhibit') && document.getElementById('exhibit').classList.contains('open')) ? 'exhibition' : '';
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    syncTexts();
    updateMineCount();
    paintScreen();
    scheduleRender(true);
    try {
      var u = new URL(location.href);
      u.searchParams.set('view', 'journal');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    armSound();
    maybeSoundHint();
    ga('journal_open', { entry: opts.entry || (opts.gesture ? 'button' : 'url'), lang: LANG });
  }

  function close() {
    if (!root.classList.contains('open')) return;
    autoKeepIfAny();
    closeSheet();
    stopSound();
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    try {
      var u = new URL(location.href);
      if (returnView === 'exhibition') u.searchParams.set('view', 'exhibition');
      else u.searchParams.delete('view');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
    returnView = '';
  }

  /* ---------- entry labels on the main app ---------- */
  function syncEntryLabels() {
    var l = pageLang();
    var a = document.getElementById('journalEntryStart');
    if (a) a.textContent = l === 'en' ? '✍️ Journal · a page of quiet' : '✍️ 사색의 방 · 여백의 일기';
    var b = document.getElementById('journalEntryMap');
    if (b) {
      var lab = b.querySelector('[data-jn-label]');
      if (lab) lab.textContent = l === 'en' ? 'Journal' : '사색의 방';
      b.setAttribute('aria-label', l === 'en' ? 'Open the journal' : '사색의 방 열기');
      b.title = l === 'en' ? 'A page of quiet · write and keep a card' : '여백의 일기 · 오늘의 사색을 카드로';
    }
  }

  /* ============================================================
     BOOT
     ============================================================ */
  function boot() {
    LANG = pageLang();
    build();
    syncTexts();
    syncEntryLabels();
    root.setAttribute('data-theme', st.theme);

    ['#journalEntryStart', '#journalEntryMap'].forEach(function (sel) {
      var b = document.querySelector(sel);
      if (b) b.addEventListener('click', function (e) {
        e.preventDefault();
        open({ gesture: true, entry: sel === '#journalEntryStart' ? 'start' : 'map' });
      });
    });

    /* keep the entry labels in step with the app's own language switch */
    try {
      new MutationObserver(function () { syncEntryLabels(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    } catch (e) {}

    var q = null;
    try { q = new URL(location.href).searchParams; } catch (e) {}
    if (q && q.get('view') === 'journal') open({ entry: 'url' });

    document.addEventListener('keydown', function (e) {
      if (!root.classList.contains('open')) return;
      if (/^(ArrowUp|ArrowDown|ArrowLeft|ArrowRight|w|a|s|d|W|A|S|D|E| )$/.test(e.key)) e.stopPropagation();
      if (e.key === 'Escape') {
        if (!dom.sheet.hidden) closeSheet();
        else close();
      }
    }, true);
  }

  window.__journal = {
    open: open, close: close, theme: function () { return st.theme; }, setTheme: setTheme,
    card: function () { return lastCanvas || makeCard(previewEntry()); },
    entry: function () { return collect(); },
    load: function (data) {
      if (!data) return;
      if (data.theme) { st.theme = themeOf(data.theme).id; root.setAttribute('data-theme', st.theme); }
      if (data.body != null) { st.body = String(data.body); dom.body.value = st.body; }
      if (data.title != null) { st.title = String(data.title); dom.title.value = st.title; }
      if (data.nick != null) { st.nick = String(data.nick); dom.nick.value = st.nick; }
      if (data.tagKey) { st.tagKey = data.tagKey; st.tagText = ''; renderTagButtons(); }
      st.id = null;
      updateCounter(); paintScreen(); scheduleRender(true);
    },
    entries: loadEntries,
    lang: function () { return LANG; },
    sound: function () {
      return {
        on: SND.on, want: SND.want, notes: SND.notes,
        state: SND.ctx ? SND.ctx.state : 'none',
        gain: SND.master ? SND.master.gain.value : 0,
        peak: peakLevel(), time: SND.ctx ? SND.ctx.currentTime : 0, trace: SND.trace.slice()
      };
    },
    toggleSound: toggleSound
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
