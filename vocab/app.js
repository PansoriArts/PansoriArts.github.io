/* 그림으로 배우는 중학 영단어 — 앱 로직
   모든 기록(선택한 단어·외운 표시·내 문장·퀴즈 점수)은 브라우저 localStorage에만 저장합니다. */
(function () {
  'use strict';

  var WORDS = window.VOCAB_WORDS || [];
  var ART = window.VOCAB_ART || {};
  var FONT = "'Pretendard','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif";

  var byId = {}, byWord = {};
  WORDS.forEach(function (w) { byId[w.id] = w; byWord[w.word.toLowerCase()] = w; });

  var CATS = [
    { id: 'polysemy', name: '다의어·동작', color: '#4F46E5' },
    { id: 'emotion', name: '감정·태도', color: '#E11D48' },
    { id: 'thought', name: '생각·판단', color: '#0284C7' },
    { id: 'relation', name: '관계·소통', color: '#D97706' },
    { id: 'growth', name: '변화·성장', color: '#059669' },
    { id: 'society', name: '사회·환경', color: '#7C3AED' }
  ];
  var catById = {};
  CATS.forEach(function (c) { catById[c.id] = c; });
  var LEVELS = ['중1', '중2', '중3'];
  var RECOMMEND = ['break', 'curious', 'predict', 'support', 'adapt'];
  var STORE = 'vocab-image-v1';

  var STAGES = {
    image: { name: '1단계 · 핵심 이미지 보고 맞히기', short: '핵심 이미지' },
    context: { name: '2단계 · 문맥 빈칸에 알맞은 단어', short: '문맥 빈칸' },
    colloc: { name: '3단계 · 짝꿍 표현 연결하기', short: '짝꿍 표현' }
  };
  var NTYPES = {
    syn: { name: '유사어', fill: '#DBEAFE', text: '#1D4ED8', edge: '#60A5FA' },
    ant: { name: '반의어', fill: '#FEE2E2', text: '#B91C1C', edge: '#F87171' },
    rel: { name: '연상 단어', fill: '#EDE9FE', text: '#6D28D9', edge: '#A78BFA' },
    col: { name: '짝꿍 표현', fill: '#FEF3C7', text: '#92400E', edge: '#F59E0B' }
  };

  /* ── 저장소 ── */
  function defaults() {
    return { selected: [], mastered: [], sentences: {}, stats: { correct: 0, total: 0, byWord: {} }, lastId: null };
  }
  function load() {
    var d = defaults();
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return d;
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object') return d;
      d.selected = Array.isArray(o.selected) ? o.selected.filter(function (id) { return !!byId[id]; }) : [];
      d.mastered = Array.isArray(o.mastered) ? o.mastered.filter(function (id) { return !!byId[id]; }) : [];
      d.sentences = (o.sentences && typeof o.sentences === 'object') ? o.sentences : {};
      d.stats = (o.stats && typeof o.stats === 'object') ? o.stats : d.stats;
      if (!d.stats.byWord || typeof d.stats.byWord !== 'object') d.stats.byWord = {};
      d.lastId = byId[o.lastId] ? o.lastId : null;
      return d;
    } catch (e) { return d; }
  }
  var state = load();
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* 저장 공간이 없으면 조용히 넘어감 */ } }

  /* ── UI 상태(저장하지 않음) ── */
  var ui = { cat: 'all', level: 'all', q: '', onlyMine: false };
  var current = { tab: 'select', id: null };
  var learnCur = null;     /* { id } */
  var graphCur = null;     /* { g, sel } */
  var quiz = null;
  var sentTimer = null;
  var toastTimer = null;

  var topbar = document.getElementById('topbar');
  var view = document.getElementById('view');
  var tabbar = document.getElementById('tabbar');
  var toastEl = document.getElementById('toast');
  var modalRoot = document.getElementById('modal-root');

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function $(id) { return document.getElementById(id); }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function catName(id) { return catById[id] ? catById[id].name : id; }

  /* ── 상단바 · 탭바 ── */
  function renderTopbar() {
    topbar.innerHTML =
      '<div class="brand"><span class="logo">A</span><b>단어그림</b><span class="bsub">중학 영단어 60</span></div>' +
      '<button class="mychip" data-go="my">내 단어 <b>' + state.selected.length + '</b></button>';
  }

  var ICONS = {
    select: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8 9.5l1.6 1.6L12.4 8"/><path d="M15 9.5h2.2"/><path d="M8 15h2.2"/><path d="M13 15h3.6"/></svg>',
    learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a6 6 0 0 0-4.2 10.3c.7.7 1.2 1.5 1.2 2.7h6c0-1.2.5-2 1.2-2.7A6 6 0 0 0 12 4z"/><path d="M10 20h4"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.9"/><circle cx="12" cy="17.2" r="1" fill="currentColor" stroke="none"/></svg>',
    my: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v17l-6-4.2L6 21z"/></svg>'
  };
  var TABS = [
    { id: 'select', label: '단어 고르기' },
    { id: 'learn', label: '학습하기' },
    { id: 'quiz', label: '퀴즈' },
    { id: 'my', label: '내 단어장' }
  ];
  function renderTabbar(active) {
    tabbar.innerHTML = TABS.map(function (t) {
      var badge = (t.id === 'my' && state.selected.length) ? '<span class="tbadge">' + state.selected.length + '</span>' : '';
      return '<button class="tab' + (t.id === active ? ' on' : '') + '" data-go="' + t.id + '" aria-current="' + (t.id === active ? 'page' : 'false') + '"><span class="ticon">' + ICONS[t.id] + badge + '</span><span>' + t.label + '</span></button>';
    }).join('');
  }

  /* ── 라우팅 ── */
  function parseHash() {
    var h = (location.hash || '#/select').replace(/^#\/?/, '');
    var seg = h.split('/');
    var tab = seg[0] || 'select';
    if (['select', 'learn', 'quiz', 'my'].indexOf(tab) < 0) tab = 'select';
    return { tab: tab, id: seg[1] ? decodeURIComponent(seg[1]) : null };
  }
  function go(hash) {
    if (location.hash === hash) route(); else location.hash = hash;
  }
  function flushSentence() {
    if (learnCur && current.tab === 'learn') {
      var ta = $('mysent');
      if (ta) saveSentence(learnCur.id, ta.value, true);
    }
  }
  function route() {
    flushSentence();
    current = parseHash();
    renderTopbar();
    renderTabbar(current.tab);
    window.scrollTo(0, 0);
    if (current.tab === 'select') renderSelect();
    else if (current.tab === 'learn') renderLearn(current.id);
    else if (current.tab === 'quiz') renderQuiz();
    else renderMy();
  }

  /* ══════════ 1. 단어 고르기 ══════════ */
  function filteredWords() {
    var q = ui.q.trim().toLowerCase();
    return WORDS.filter(function (w) {
      if (ui.cat !== 'all' && w.cat !== ui.cat) return false;
      if (ui.level !== 'all' && w.level !== ui.level) return false;
      if (ui.onlyMine && state.selected.indexOf(w.id) < 0) return false;
      if (q) {
        var hay = (w.word + ' ' + w.pos + ' ' + w.coreTitle + ' ' + w.coreDesc + ' ' + w.meanings.map(function (m) { return m.ko; }).join(' ')).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
  }
  function wcardHtml(w) {
    var on = state.selected.indexOf(w.id) >= 0;
    return '<div class="wcard' + (on ? ' on' : '') + '" data-cat="' + w.cat + '">' +
      '<button class="wcheck" data-act="toggle" data-id="' + w.id + '" aria-pressed="' + on + '" aria-label="' + esc(w.word) + ' ' + (on ? '선택 해제' : '선택') + '"><i>✓</i></button>' +
      '<button class="wmain" data-act="open" data-id="' + w.id + '">' +
      '<div class="wrow"><span class="wword">' + esc(w.word) + '</span><span class="wipa">' + esc(w.ipa) + '</span><span class="lvl">' + w.level + '</span></div>' +
      '<div class="wsub"><span class="catdot"></span>' + catName(w.cat) + ' · ' + esc(w.pos) + '</div>' +
      '<div class="wtitle"><b>' + esc(w.coreTitle) + '</b> — ' + esc(w.meanings[0].ko) + '</div>' +
      '</button></div>';
  }
  function renderSelect() {
    var catsHtml = '<button class="chip' + (ui.cat === 'all' ? ' on' : '') + '" data-act="f-cat" data-v="all">전체</button>' +
      CATS.map(function (c) {
        return '<button class="chip' + (ui.cat === c.id ? ' on' : '') + '" data-act="f-cat" data-v="' + c.id + '"><span class="cd" style="background:' + c.color + '"></span>' + c.name + '</button>';
      }).join('');
    var lvlHtml = '<button class="chip' + (ui.level === 'all' ? ' on' : '') + '" data-act="f-level" data-v="all">난이도 전체</button>' +
      LEVELS.map(function (l) {
        return '<button class="chip' + (ui.level === l ? ' on' : '') + '" data-act="f-level" data-v="' + l + '">' + l + '</button>';
      }).join('');
    view.innerHTML =
      '<section class="page">' +
      '<div class="selectbar">' +
      '<div class="selcount">선택한 단어 <b id="selN">' + state.selected.length + '</b>개<em id="selHint"></em></div>' +
      '<button class="btn primary" data-act="start-learn">선택한 단어로 학습 시작</button>' +
      '</div>' +
      '<div class="searchwrap"><input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="영어·한글 검색 (예: break, 약속)" value="' + esc(ui.q) + '"><button class="clear" data-act="clear-q" aria-label="검색어 지우기">×</button></div>' +
      '<div class="chips" aria-label="카테고리">' + catsHtml + '</div>' +
      '<div class="chips" aria-label="난이도">' + lvlHtml + '</div>' +
      '<div class="tools">' +
      '<button class="tool' + (ui.onlyMine ? ' on' : '') + '" id="onlyMineBtn" data-act="only-mine">내 단어장만 보기</button>' +
      '<button class="tool accent" data-act="recommend">추천 5개 담기</button>' +
      '<button class="tool" data-act="clear-sel">선택 초기화</button>' +
      '<button class="tool" id="catAllBtn" data-act="cat-all"></button>' +
      '</div>' +
      '<p class="hint" id="selHintText"></p>' +
      '<div class="wlist" id="wlist"></div>' +
      '</section>';
    updateSelectDynamic();
  }
  function updateSelectDynamic() {
    var n = state.selected.length;
    var selN = $('selN'); if (selN) selN.textContent = n;
    var em = $('selHint');
    if (em) em.textContent = n ? '학습하기에서 하나씩 깊이 배워요' : '단어 옆 ○를 눌러 담아 보세요';
    var hint = $('selHintText');
    if (hint) {
      if (n === 0) hint.textContent = '아직 고른 단어가 없어요. 마음에 드는 단어의 ○를 누르거나 ‘추천 5개 담기’로 바로 시작해 보세요. 카드 본문을 누르면 미리 볼 수 있어요.';
      else hint.textContent = '담은 단어 ' + n + '개. 위의 ‘선택한 단어로 학습 시작’을 누르면 담은 순서대로 배워요.';
    }
    var mine = $('onlyMineBtn'); if (mine) mine.classList.toggle('on', ui.onlyMine);
    var catBtn = $('catAllBtn');
    if (catBtn) {
      if (ui.cat === 'all') { catBtn.style.display = 'none'; }
      else {
        catBtn.style.display = '';
        var ids = WORDS.filter(function (w) { return w.cat === ui.cat; }).map(function (w) { return w.id; });
        var allOn = ids.every(function (id) { return state.selected.indexOf(id) >= 0; });
        catBtn.textContent = allOn ? catName(ui.cat) + ' 전체 해제' : catName(ui.cat) + ' 전체 선택';
        catBtn.classList.toggle('on', allOn);
      }
    }
    renderSelectList();
  }
  function renderSelectList() {
    var list = $('wlist'); if (!list) return;
    var words = filteredWords();
    if (!words.length) {
      if (ui.onlyMine && state.selected.length === 0) {
        list.innerHTML = '<div class="empty"><b>아직 담은 단어가 없어요</b>‘내 단어장만 보기’를 끄고 마음에 드는 단어를 담아 보세요.<br><button class="btn primary" data-act="only-mine">전체 단어 보기</button></div>';
      } else {
        list.innerHTML = '<div class="empty"><b>조건에 맞는 단어가 없어요</b>검색어나 필터를 바꿔 보세요.<br><button class="btn" data-act="reset-filters">필터 초기화</button></div>';
      }
      return;
    }
    list.innerHTML = words.map(wcardHtml).join('');
  }

  /* ══════════ 2. 학습하기 ══════════ */
  function spectrumHtml(w) {
    var pts = w.spectrum.points, idx = w.spectrum.idx;
    var pos = ['16%', '50%', '84%'];
    var dots = pts.map(function (p, i) {
      return '<span class="specdot' + (i === idx ? ' cur' : '') + '" style="left:' + pos[i] + '">' + (i === idx ? '<span class="flag">' + esc(w.word) + ' · 현재 단어</span>' : '') + '</span>';
    }).join('');
    var rows = pts.map(function (p, i) {
      return '<div class="specrow' + (i === idx ? ' cur' : '') + '"><span class="sw">' + esc(p.w) + ' <span class="sk">' + esc(p.ko) + '</span></span><span class="sd">' + esc(p.d) + '</span></div>';
    }).join('');
    return '<div class="spectrum"><div class="specbar">' + dots + '</div>' +
      '<div class="specdots-labels"><span>← 덜한 느낌</span><span>더한 느낌 →</span></div>' +
      '<div class="speclist">' + rows + '</div></div>';
  }
  function partsHtml(w) {
    var parts = w.parts || [];
    var chips;
    if (parts.length) {
      chips = parts.map(function (p, i) {
        return (i ? '<span class="partplus">+</span>' : '') +
          '<span class="part"><span class="pk">' + esc(p.k) + '</span><span class="pt">' + esc(p.t) + '</span><span class="pm">' + esc(p.m) + '</span></span>';
      }).join('');
    } else {
      chips = '<span class="part"><span class="pk">어원</span><span class="pt">단일 어근</span><span class="pm">억지로 쪼개지 않아요</span></span>';
    }
    return '<div class="partchips">' + chips + '</div><p class="originnote"><span class="ono">어원 이야기</span>' + esc(w.originNote) + '</p>';
  }

  function buildGraph(w) {
    var raw = [];
    (w.network.syn || []).forEach(function (n) { raw.push({ type: 'syn', label: n.w, desc: n.d }); });
    (w.network.ant || []).forEach(function (n) { raw.push({ type: 'ant', label: n.w, desc: n.d }); });
    (w.network.rel || []).forEach(function (n) { raw.push({ type: 'rel', label: n.w, desc: n.d }); });
    (w.network.col || []).forEach(function (n) { raw.push({ type: 'col', label: n.p, desc: n.ko + (n.d ? ' — ' + n.d : '') }); });
    var W = 360, H = 360, cx = 180, cy = 178;
    function textW(s, fs) {
      var t = 0;
      for (var i = 0; i < s.length; i++) t += s.charCodeAt(i) > 0x2E80 ? fs : fs * 0.56;
      return t;
    }
    var cfs = w.word.length > 8 ? 18 : 21;
    var cw = Math.max(96, Math.round(textW(w.word, cfs) + 48)), ch = 58;
    var nodes = raw.map(function (n, i) {
      var fs = 12, tw = textW(n.label, fs);
      if (tw > 96) { fs = 11; tw = textW(n.label, fs); }
      if (tw > 124) { fs = 10; tw = textW(n.label, fs); }
      var nw = Math.min(186, Math.round(tw + 22)), nh = 26;
      var a = (-90 + i * (360 / raw.length)) * Math.PI / 180;
      var x = cx + 130 * Math.cos(a), y = cy + 118 * Math.sin(a);
      return { type: n.type, label: n.label, desc: n.desc, fs: fs, w: nw, h: nh, x: x, y: y, ax: x, ay: y };
    });
    function clamp(n) {
      n.x = Math.max(n.w / 2 + 3, Math.min(W - n.w / 2 - 3, n.x));
      n.y = Math.max(n.h / 2 + 3, Math.min(H - n.h / 2 - 3, n.y));
    }
    nodes.forEach(clamp);
    for (var it = 0; it < 150; it++) {
      var i, j, n, dx, dy, ox, oy, s;
      for (i = 0; i < nodes.length; i++) {
        n = nodes[i]; dx = n.x - cx; dy = n.y - cy;
        ox = (n.w / 2 + cw / 2 + 8) - Math.abs(dx);
        oy = (n.h / 2 + ch / 2 + 8) - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy) n.x += (dx >= 0 ? 1 : -1) * ox * 0.5;
          else n.y += (dy >= 0 ? 1 : -1) * oy * 0.5;
        }
      }
      for (i = 0; i < nodes.length; i++) {
        for (j = i + 1; j < nodes.length; j++) {
          var a = nodes[i], b = nodes[j];
          var ox2 = (a.w + b.w) / 2 + 5 - Math.abs(a.x - b.x);
          var oy2 = (a.h + b.h) / 2 + 5 - Math.abs(a.y - b.y);
          if (ox2 > 0 && oy2 > 0) {
            if (ox2 < oy2) { s = (a.x <= b.x ? -1 : 1) * ox2 / 2; a.x += s; b.x -= s; }
            else { s = (a.y <= b.y ? -1 : 1) * oy2 / 2; a.y += s; b.y -= s; }
          }
        }
      }
      for (i = 0; i < nodes.length; i++) {
        n = nodes[i];
        n.x += (n.ax - n.x) * 0.015; n.y += (n.ay - n.y) * 0.015;
        clamp(n);
      }
    }
    return { nodes: nodes, cx: cx, cy: cy, cw: cw, ch: ch, word: w.word, cfs: cfs };
  }
  function graphSvg(g, sel) {
    var out = [];
    g.nodes.forEach(function (n, i) {
      var t = NTYPES[n.type];
      out.push('<line x1="' + g.cx + '" y1="' + g.cy + '" x2="' + n.x.toFixed(1) + '" y2="' + n.y.toFixed(1) + '" stroke="' + t.edge + '" stroke-width="' + (sel === i ? 3.6 : 2.2) + '" stroke-opacity="' + (sel === i ? 0.95 : 0.5) + '" stroke-linecap="round"/>');
    });
    out.push('<rect x="' + (g.cx - g.cw / 2) + '" y="' + (g.cy - g.ch / 2) + '" width="' + g.cw + '" height="' + g.ch + '" rx="' + (g.ch / 2) + '" fill="#4F46E5" stroke="#312E81" stroke-width="3"/>');
    out.push('<text x="' + g.cx + '" y="' + g.cy + '" text-anchor="middle" dominant-baseline="central" font-size="' + g.cfs + '" font-weight="900" fill="#fff" font-family="' + FONT + '">' + esc(g.word) + '</text>');
    g.nodes.forEach(function (n, i) {
      var t = NTYPES[n.type];
      var x = n.x - n.w / 2, y = n.y - n.h / 2;
      var isDb = n.type !== 'col' && !!byWord[String(n.label).toLowerCase()];
      out.push('<g data-node="' + i + '" data-type="' + n.type + '">' +
        '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + n.w + '" height="' + n.h + '" rx="13" fill="' + t.fill + '" stroke="' + (sel === i ? '#111827' : t.text) + '" stroke-width="' + (sel === i ? 3 : 1.6) + '"/>' +
        '<text x="' + n.x.toFixed(1) + '" y="' + n.y.toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-size="' + n.fs + '" font-weight="800" fill="' + t.text + '" font-family="' + FONT + '">' + esc(n.label) + '</text>' +
        (isDb ? '<circle cx="' + (x + n.w - 7).toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" r="3.6" fill="#4F46E5" stroke="#fff" stroke-width="1.2"/>' : '') +
        '</g>');
    });
    return '<svg viewBox="0 0 360 360" role="img" aria-label="' + esc(g.word) + ' 의미 연결망">' + out.join('') + '</svg>';
  }
  function netDetailHtml(idx) {
    if (!graphCur) return '';
    var g = graphCur.g, n = g.nodes[idx];
    if (!n) return '';
    var t = NTYPES[n.type];
    var html = '<div class="ntype">' + t.name + '</div><div class="nname">' + esc(n.label) + '</div><div class="ndesc">' + esc(n.desc) + '</div>';
    var dbw = n.type !== 'col' ? byWord[String(n.label).toLowerCase()] : null;
    if (dbw) {
      var inSel = state.selected.indexOf(dbw.id) >= 0;
      html += '<div class="nacts"><button class="btn primary" data-act="net-open" data-id="' + dbw.id + '">이 단어 보기 →</button>' +
        '<button class="btn" data-act="net-add" data-id="' + dbw.id + '">' + (inSel ? '내 단어장에서 빼기' : '내 단어장에 담기') + '</button></div>';
    } else if (n.type === 'col') {
      html += '<div class="nacts"><span class="nhint">실제로 자주 붙어 다니는 짝꿍 표현이에요.</span></div>';
    } else {
      html += '<div class="nacts"><span class="nhint">핵심 이미지가 가까운 말이에요. 이 단어와 나란히 기억해 두면 좋아요.</span></div>';
    }
    return html;
  }
  function selectNetNode(idx) {
    if (!graphCur) return;
    graphCur.sel = idx;
    var wrap = $('netwrap'); if (wrap) wrap.innerHTML = graphSvg(graphCur.g, idx);
    var d = $('netdetail'); if (d) d.innerHTML = netDetailHtml(idx);
  }

  function renderLearn(routeId) {
    var ids = state.selected;
    var curId = null, preview = false;
    if (routeId && byId[routeId]) {
      curId = routeId;
      preview = ids.indexOf(curId) < 0;
    } else if (ids.length) {
      curId = (state.lastId && ids.indexOf(state.lastId) >= 0) ? state.lastId : ids[0];
    }
    if (!curId) {
      learnCur = null;
      view.innerHTML = '<section class="page"><div class="empty"><b>아직 학습할 단어를 고르지 않았어요</b>단어 고르기 화면에서 마음에 드는 단어를 골라 보세요.<br><button class="btn primary" data-act="recommend-start">추천 5개 담고 바로 시작</button><br><button class="btn" data-act="go-select">단어 고르기로 가기</button></div></section>';
      return;
    }
    var w = byId[curId];
    learnCur = { id: curId };
    state.lastId = curId; save();

    var idx = ids.indexOf(curId);
    var prevId = preview ? null : (idx > 0 ? ids[idx - 1] : null);
    var nextId = preview ? (ids.length ? ids[0] : null) : (idx < ids.length - 1 ? ids[idx + 1] : null);
    var masteredCount = ids.filter(function (id) { return state.mastered.indexOf(id) >= 0; }).length;
    var posText = preview ? '미리보기' : ((idx + 1) + ' / ' + ids.length + (masteredCount ? ' · 외움 ' + masteredCount + '개' : ''));
    var barW = preview ? 0 : Math.round(((idx + 1) / ids.length) * 100);
    var isMastered = state.mastered.indexOf(curId) >= 0;
    var sent = state.sentences[curId] || '';

    graphCur = { g: buildGraph(w), sel: -1 };

    var meaningsHtml = w.meanings.map(function (m, i) {
      return '<li><div class="mnum">' + (i + 1) + '</div><div class="mbody">' +
        '<div class="mko">' + esc(m.ko) + '</div>' +
        '<div class="mwhy">' + esc(m.why) + '</div>' +
        '<div class="mex"><span class="en">' + esc(m.ex) + '</span><button class="exspeak" data-act="speak-ex" data-text="' + esc(m.ex) + '" aria-label="예문 듣기">🔊</button><span class="mexko">' + esc(m.exKo) + '</span></div>' +
        '</div></li>';
    }).join('');

    var artInner = ART[w.id] ? ART[w.id](w.id) : '';
    var artSvg = '<svg viewBox="0 0 320 200" role="img" aria-label="' + esc(w.coreTitle) + ' 그림">' + artInner + '</svg>';

    view.innerHTML =
      '<section class="page learn">' +
      '<div class="learn-top">' +
      '<button class="iconbtn" data-act="prev" aria-label="이전 단어"' + (prevId ? '' : ' disabled') + '>‹</button>' +
      '<div class="learn-pos"><div>' + posText + '</div><div class="pbar"><i style="width:' + barW + '%"></i></div></div>' +
      '<button class="iconbtn" data-act="next" aria-label="다음 단어"' + (nextId ? '' : ' disabled') + '>›</button>' +
      '</div>' +
      (preview ? '<div class="previewbar"><span>내 단어장에 없는 단어를 미리 보는 중이에요</span><button class="btn" data-act="add-preview" data-id="' + w.id + '">' + (state.selected.indexOf(w.id) >= 0 ? '담김 ✓' : '단어장에 담기') + '</button></div>' : '') +
      '<article class="word-hero" data-cat="' + w.cat + '">' +
      '<div class="hero-meta"><span class="hero-cat">' + catName(w.cat) + '</span><span class="lvl">' + w.level + '</span><span class="hero-pos">' + esc(w.pos) + '</span></div>' +
      '<div class="hero-word"><h1>' + esc(w.word) + '</h1><button class="speak" data-act="speak-word" data-word="' + esc(w.word) + '">🔊 발음 듣기</button></div>' +
      '<div class="hero-ipa">' + esc(w.ipa) + '</div>' +
      '</article>' +
      '<section class="card">' +
      '<div class="artwrap">' + artSvg + '</div>' +
      '<div class="coretitle">' + esc(w.coreTitle) + '</div>' +
      '<div class="coredesc">' + esc(w.coreDesc) + '</div>' +
      '</section>' +
      '<section class="card">' +
      '<h2 class="sectitle">핵심 이미지에서 뻗어 나온 뜻</h2>' +
      '<ol class="meanlist">' + meaningsHtml + '</ol>' +
      '</section>' +
      '<section class="card">' +
      '<h2 class="sectitle">의미 연결망</h2>' +
      '<p class="hint" style="margin-top:6px">가운데 단어 둘레의 노드를 눌러 차이를 확인해 보세요. 점이 찍힌 단어는 이 앱의 60단어 안에 있어요.</p>' +
      '<div class="netwrap" id="netwrap">' + graphSvg(graphCur.g, -1) + '</div>' +
      '<div class="legend"><span><i style="background:#60A5FA"></i>유사어</span><span><i style="background:#F87171"></i>반의어</span><span><i style="background:#A78BFA"></i>연상</span><span><i style="background:#F59E0B"></i>짝꿍 표현</span><span class="dbmark"><i style="background:#4F46E5"></i>점 = 60단어 안의 단어</span></div>' +
      '<div class="ndetail" id="netdetail"><div class="nhint">노드를 눌러 두 단어의 차이와 느낌을 확인해 보세요.</div></div>' +
      '</section>' +
      '<section class="card">' +
      '<h2 class="sectitle">어원 · 형태소</h2>' +
      partsHtml(w) +
      '</section>' +
      '<section class="card">' +
      '<h2 class="sectitle">뉘앙스 스펙트럼</h2>' +
      '<p class="hint" style="margin-top:6px">비슷한 말들이 얼마나 센 느낌인지 눈금으로 견줘 봐요.</p>' +
      spectrumHtml(w) +
      '</section>' +
      '<section class="card sentbox">' +
      '<h2 class="sectitle">내 문장 써 보기</h2>' +
      '<p class="hint" style="margin:6px 0 0">이 단어를 넣어 나만의 문장을 써 보세요. 입력하면 자동으로 이 기기에 저장돼요.</p>' +
      '<div style="height:10px"></div>' +
      '<textarea id="mysent" maxlength="300" placeholder="예) I will not break my promise again.">' + esc(sent) + '</textarea>' +
      '<div class="sentfoot"><span>' + esc(w.word) + ' 로 쓴 문장은 ‘내 단어장’에서 모아 볼 수 있어요.</span><span class="saved" id="savedNote">저장됨 ✓</span></div>' +
      '</section>' +
      '<div class="learn-actions">' +
      '<button class="btn" data-act="prev"' + (prevId ? '' : ' disabled') + '>← 이전</button>' +
      '<button class="btn master' + (isMastered ? ' on' : '') + '" data-act="master" data-id="' + w.id + '">' + (isMastered ? '외웠어요 ✓' : '외웠어요') + '</button>' +
      '<button class="btn" data-act="next"' + (nextId ? '' : ' disabled') + '>다음 →</button>' +
      '</div>' +
      '</section>';

    /* 이전/다음 목적지를 버튼에 숨겨 둠 */
    view._prevId = prevId;
    view._nextId = nextId;
  }

  function saveSentence(id, val, silent) {
    var v = String(val || '').replace(/\s+$/, '');
    if (v.trim()) state.sentences[id] = v; else delete state.sentences[id];
    save();
    if (!silent) {
      var n = $('savedNote');
      if (n) { n.classList.add('show'); setTimeout(function () { if (n) n.classList.remove('show'); }, 1500); }
      if (graphCur) { /* keep */ }
      renderTabbar(current.tab);
    }
  }
  function toggleMaster(id, force) {
    var i = state.mastered.indexOf(id);
    var on = force != null ? !!force : i < 0;
    if (on && i < 0) state.mastered.push(id);
    if (!on && i >= 0) state.mastered.splice(i, 1);
    save();
    return on;
  }
  function toggleSelect(id) {
    var i = state.selected.indexOf(id);
    if (i < 0) { state.selected.push(id); save(); return true; }
    state.selected.splice(i, 1);
    var m = state.mastered.indexOf(id); if (m >= 0) state.mastered.splice(m, 1);
    save();
    return false;
  }

  /* ══════════ 3. 퀴즈 ══════════ */
  function quizPoolInfo() {
    var sel = state.selected.length;
    if (sel === 0) return { warn: true, text: '고른 단어가 없어서 전체 60개 단어 중에서 4개를 골라 출제할게요. [단어 고르기]에서 담은 단어가 있으면 담은 단어로 출제돼요.' };
    if (sel === 1) return { warn: true, text: '고른 단어가 1개뿐이라 전체 단어에서 3개를 보충해 4개 단어(12문제)로 출제할게요. 2개 이상 담으면 담은 단어로만 출제돼요.' };
    var n = Math.min(sel, 4);
    return { warn: false, text: '내가 고른 단어 ' + sel + '개 중 ' + n + '개를 뽑아 3단계씩, 모두 ' + (n * 3) + '문제를 풀어요.' };
  }
  function startQuiz(fixedIds) {
    var ids;
    if (fixedIds && fixedIds.length) ids = fixedIds.slice();
    else {
      var pool = state.selected.slice();
      if (pool.length === 0) pool = WORDS.map(function (w) { return w.id; });
      else if (pool.length === 1) {
        var extra = shuffle(WORDS.map(function (w) { return w.id; }).filter(function (x) { return x !== pool[0]; })).slice(0, 3);
        pool = pool.concat(extra);
      }
      ids = shuffle(pool).slice(0, 4);
    }
    var qs = [];
    ['image', 'context', 'colloc'].forEach(function (stage) {
      shuffle(ids).forEach(function (id) { qs.push({ wordId: id, stage: stage }); });
    });
    quiz = { phase: 'playing', ids: ids, qs: qs, i: 0, correct: 0, answered: false, picked: null, wrong: [], wrongIds: [] };
  }
  function renderQuiz() {
    if (!quiz || quiz.phase === 'intro') { renderQuizIntro(); return; }
    if (quiz.phase === 'result') { renderQuizResult(); return; }
    renderQuizQuestion();
  }
  function renderQuizIntro() {
    var info = quizPoolInfo();
    var nPool = state.selected.length <= 1 ? 4 : Math.min(state.selected.length, 4);
    var nQ = nPool * 3;
    view.innerHTML =
      '<section class="page">' +
      '<div class="card quizintro">' +
      '<span class="qbadge">3단계 문맥 퀴즈</span>' +
      '<h2>고른 단어로 실력을 확인해 봐요</h2>' +
      '<ul class="stageintro">' +
      '<li><b>1단계</b><span>핵심 이미지 상황 설명을 보고 알맞은 단어 고르기</span></li>' +
      '<li><b>2단계</b><span>문맥 빈칸에 가장 자연스러운 단어·뉘앙스 고르기</span></li>' +
      '<li><b>3단계</b><span>짝꿍 표현(collocation)에 알맞은 말 연결하기</span></li>' +
      '</ul>' +
      '<p class="poolnote' + (info.warn ? ' warn' : '') + '">' + esc(info.text) + '</p>' +
      '<button class="btn primary big" data-act="quiz-start">퀴즈 시작 · ' + nQ + '문제</button>' +
      '</div>' +
      '</section>';
  }
  function renderQuizQuestion() {
    var q = quiz.qs[quiz.i], w = byId[q.wordId], d = w.quiz[q.stage];
    var total = quiz.qs.length;
    var letters = ['A', 'B', 'C', 'D'];
    var head, body;
    if (q.stage === 'image') {
      head = '<div class="qart">' + '<svg viewBox="0 0 320 200" role="img" aria-label="핵심 이미지 그림">' + (ART[w.id] ? ART[w.id](w.id) : '') + '</svg></div>';
      body = '<p class="qtext">' + esc(d.q) + '</p>';
    } else if (q.stage === 'context') {
      head = '';
      body = '<p class="qcontext">' + esc(d.q).replace(/_{3,}/g, '<span class="blank">?</span>') + '</p>';
    } else {
      head = '';
      body = '<p class="qtext">' + esc(d.q) + '</p>';
    }
    var choices = d.c.map(function (c, i) {
      var cls = 'qchoice';
      if (quiz.answered) {
        if (i === d.a) cls += ' correct';
        else if (i === quiz.picked) cls += ' wrong';
        else cls += ' dim';
      }
      return '<button class="' + cls + '" data-act="answer" data-i="' + i + '"' + (quiz.answered ? ' disabled' : '') + '><span class="k">' + letters[i] + '</span>' + esc(c) + '</button>';
    }).join('');
    var feed = '';
    if (quiz.answered) {
      var ok = quiz.picked === d.a;
      feed = '<div class="qfeed ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ 정답이에요!' : '✗ 아쉬워요 — 정답: ' + esc(d.c[d.a])) + '</b>' + esc(d.why) +
        '<div class="qi">핵심 이미지: ' + esc(w.coreTitle) + ' — ' + esc(w.coreDesc) + '</div></div>' +
        '<button class="btn primary big" data-act="qnext">' + (quiz.i === total - 1 ? '결과 보기 →' : '다음 문제 →') + '</button>';
    }
    view.innerHTML =
      '<section class="page">' +
      '<div class="qtop"><span class="qstage">' + STAGES[q.stage].name + '</span><span class="qcount">' + (quiz.i + 1) + ' / ' + total + '</span></div>' +
      '<div class="qprog"><i style="width:' + Math.round(((quiz.i + (quiz.answered ? 1 : 0)) / total) * 100) + '%"></i></div>' +
      '<div class="card qcard">' + head + body + '<div class="qchoices">' + choices + '</div>' + feed + '</div>' +
      '</section>';
  }
  function answerQuiz(i) {
    if (!quiz || quiz.phase !== 'playing' || quiz.answered) return;
    var q = quiz.qs[quiz.i], w = byId[q.wordId], d = w.quiz[q.stage];
    quiz.answered = true; quiz.picked = i;
    var ok = i === d.a;
    if (ok) quiz.correct++;
    state.stats.total = (state.stats.total || 0) + 1;
    if (ok) state.stats.correct = (state.stats.correct || 0) + 1;
    var bw = state.stats.byWord[q.wordId] || { c: 0, t: 0 };
    bw.t++; if (ok) bw.c++;
    state.stats.byWord[q.wordId] = bw;
    if (!ok) {
      quiz.wrong.push({ wordId: q.wordId, stage: q.stage, picked: i, d: d });
      if (quiz.wrongIds.indexOf(q.wordId) < 0) quiz.wrongIds.push(q.wordId);
    }
    save();
    renderQuizQuestion();
  }
  function nextQuiz() {
    if (!quiz || !quiz.answered) return;
    if (quiz.i >= quiz.qs.length - 1) { quiz.phase = 'result'; renderQuiz(); return; }
    quiz.i++; quiz.answered = false; quiz.picked = null;
    renderQuizQuestion();
    window.scrollTo(0, 0);
  }
  function renderQuizResult() {
    var total = quiz.qs.length, c = quiz.correct;
    var rate = total ? Math.round((c / total) * 100) : 0;
    var msg = rate >= 90 ? '완벽해요! 이 단어들은 이제 내 것이에요.' : rate >= 70 ? '잘했어요! 틀린 단어만 한 번 더 보면 완벽해요.' : rate >= 50 ? '좋아요! 틀린 단어를 다시 풀어 봐요.' : '괜찮아요. 핵심 이미지를 떠올리며 다시 도전해 봐요.';
    var wrongHtml = '';
    if (quiz.wrongIds.length) {
      wrongHtml = '<div class="qwrong"><div class="qwl">틀린 단어 ' + quiz.wrongIds.length + '개</div>' + quiz.wrongIds.map(function (id) {
        var ww = byId[id];
        return '<div class="qw"><b>' + esc(ww.word) + '</b><span>' + esc(ww.coreTitle) + ' — ' + esc(ww.meanings[0].ko) + '</span></div>';
      }).join('') + '</div>';
    }
    view.innerHTML =
      '<section class="page">' +
      '<div class="card qresult">' +
      '<div class="qscore">' + c + ' <small>/ ' + total + '</small></div>' +
      '<span class="qrate">정답률 ' + rate + '%</span>' +
      '<p class="qmsg">' + msg + '</p>' +
      wrongHtml +
      '<div class="qbtns">' +
      (quiz.wrongIds.length ? '<button class="btn primary big" data-act="quiz-retry-wrong">틀린 ' + quiz.wrongIds.length + '개 단어 다시 풀기</button>' : '') +
      '<button class="btn' + (quiz.wrongIds.length ? '' : ' primary') + ' big" data-act="quiz-start">새 퀴즈 풀기</button>' +
      '<button class="btn big" data-go="learn">학습하러 가기</button>' +
      '</div>' +
      '</div>' +
      '</section>';
  }

  /* ══════════ 4. 내 단어장 ══════════ */
  function renderMy() {
    var sel = state.selected;
    var mastered = sel.filter(function (id) { return state.mastered.indexOf(id) >= 0; }).length;
    var sentIds = Object.keys(state.sentences).filter(function (id) { return byId[id] && String(state.sentences[id]).trim(); });
    var acc = state.stats.total ? Math.round((state.stats.correct / state.stats.total) * 100) + '%' : '–';
    var listHtml;
    if (!sel.length) {
      listHtml = '<div class="empty"><b>아직 담은 단어가 없어요</b>단어 고르기에서 마음에 드는 단어를 담아 보세요.<br><button class="btn primary" data-go="select">단어 고르러 가기</button></div>';
    } else {
      listHtml = '<div class="mylist">' + sel.map(function (id) {
        var w = byId[id];
        var on = state.mastered.indexOf(id) >= 0;
        var bw = state.stats.byWord[id];
        var sent = state.sentences[id];
        return '<div class="myitem" data-cat="' + w.cat + '">' +
          '<button class="wcheck' + (on ? ' on' : '') + '" data-act="master-toggle" data-id="' + id + '" aria-pressed="' + on + '" aria-label="' + esc(w.word) + ' 외움 표시"><i>✓</i></button>' +
          '<div class="myinfo">' +
          '<div class="myword">' + esc(w.word) + ' <span class="lvl">' + w.level + '</span><span class="wipa">' + esc(w.ipa) + '</span></div>' +
          '<div class="mymean">' + esc(w.meanings[0].ko) + '</div>' +
          (sent ? '<div class="mysent">“' + esc(sent) + '”</div>' : '') +
          '<div class="myquiz">' + (on ? '외웠어요 ✓ · ' : '') + (bw && bw.t ? '퀴즈 ' + bw.c + '/' + bw.t + ' 맞힘' : '퀴즈 기록 없음') + '</div>' +
          '</div>' +
          '<button class="rm" data-act="remove" data-id="' + id + '">빼기</button>' +
          '</div>';
      }).join('') + '</div>';
    }
    var sentHtml;
    if (!sentIds.length) {
      sentHtml = '<p class="hint">아직 쓴 문장이 없어요. ‘학습하기’에서 단어마다 나만의 문장을 써 보세요.</p>';
    } else {
      sentHtml = '<div class="sentlist">' + sentIds.map(function (id) {
        return '<div class="sentitem"><b>' + esc(byId[id].word) + '</b><span>' + esc(state.sentences[id]) + '</span></div>';
      }).join('') + '</div>';
    }
    view.innerHTML =
      '<section class="page">' +
      '<div class="statgrid">' +
      '<div class="stat"><b>' + sel.length + '</b><span>담은 단어</span></div>' +
      '<div class="stat"><b>' + mastered + '</b><span>외운 단어</span></div>' +
      '<div class="stat"><b>' + sentIds.length + '</b><span>쓴 문장</span></div>' +
      '<div class="stat"><b>' + acc + '</b><span>퀴즈 정답률</span></div>' +
      '</div>' +
      '<h2 class="sectitle">내가 담은 단어</h2>' +
      listHtml +
      '<h2 class="sectitle">내가 쓴 문장</h2>' +
      sentHtml +
      '<div class="dangerzone"><button class="btn ghostdanger" data-act="reset-ask">학습 데이터 초기화</button></div>' +
      '</section>';
  }

  function openModal(html) { modalRoot.innerHTML = html; }
  function closeModal() { modalRoot.innerHTML = ''; }

  /* ── 발음 듣기 ── */
  function speak(text) {
    try {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
        toast('이 브라우저에서는 발음 듣기를 쓸 수 없어요.');
        return;
      }
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = 0.88; u.pitch = 1;
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('en-us') === 0) { u.voice = voices[i]; break; }
      }
      window.speechSynthesis.speak(u);
    } catch (e) { toast('발음 듣기를 재생할 수 없어요.'); }
  }

  /* ── 클릭 처리 ── */
  function onClick(e) {
    if (e.target && e.target.classList && e.target.classList.contains('modal-back')) { closeModal(); return; }
    var el = e.target && e.target.closest ? e.target.closest('[data-act],[data-go],[data-node]') : null;
    if (!el) return;
    if (el.hasAttribute('data-node')) {
      var ni = parseInt(el.getAttribute('data-node'), 10);
      if (!isNaN(ni)) selectNetNode(ni);
      return;
    }
    if (el.hasAttribute('data-go')) {
      var g = el.getAttribute('data-go');
      go(g === 'learn' ? '#/learn' : '#/' + g);
      return;
    }
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');
    switch (act) {
      /* 단어 고르기 */
      case 'f-cat': ui.cat = el.getAttribute('data-v'); route(); break;
      case 'f-level': ui.level = el.getAttribute('data-v'); route(); break;
      case 'only-mine': ui.onlyMine = !ui.onlyMine; updateSelectDynamic(); break;
      case 'reset-filters': ui.cat = 'all'; ui.level = 'all'; ui.q = ''; ui.onlyMine = false; route(); break;
      case 'clear-q': ui.q = ''; route(); break;
      case 'recommend':
        var added = 0;
        RECOMMEND.forEach(function (rid) { if (state.selected.indexOf(rid) < 0) { state.selected.push(rid); added++; } });
        save(); renderTopbar(); renderTabbar('select'); updateSelectDynamic();
        toast(added ? '추천 단어 ' + added + '개를 담았어요. [학습하기]에서 시작해 보세요.' : '추천 단어가 이미 내 단어장에 있어요.');
        break;
      case 'clear-sel':
        if (!state.selected.length) { toast('선택한 단어가 없어요.'); break; }
        state.selected = []; state.mastered = []; save(); renderTopbar(); renderTabbar('select'); updateSelectDynamic();
        toast('선택을 모두 비웠어요.');
        break;
      case 'cat-all':
        if (ui.cat === 'all') break;
        var cids = WORDS.filter(function (w) { return w.cat === ui.cat; }).map(function (w) { return w.id; });
        var allOn = cids.every(function (cid) { return state.selected.indexOf(cid) >= 0; });
        if (allOn) { state.selected = state.selected.filter(function (x) { return cids.indexOf(x) < 0; }); }
        else { cids.forEach(function (cid) { if (state.selected.indexOf(cid) < 0) state.selected.push(cid); }); }
        save(); renderTopbar(); renderTabbar('select'); updateSelectDynamic();
        toast(allOn ? catName(ui.cat) + ' 단어를 모두 뺐어요.' : catName(ui.cat) + ' 10개를 모두 담았어요.');
        break;
      case 'toggle':
      case 'net-add':
        var on = toggleSelect(id);
        if (current.tab === 'select') { renderTopbar(); renderTabbar('select'); updateSelectDynamic(); }
        if (current.tab === 'learn' && act === 'net-add' && graphCur) {
          renderTopbar(); renderTabbar('learn');
          var d = $('netdetail'); if (d) d.innerHTML = netDetailHtml(graphCur.sel);
        }
        toast((on ? '내 단어장에 담았어요: ' : '내 단어장에서 뺐어요: ') + byId[id].word);
        break;
      case 'open': go('#/learn/' + id); break;
      case 'start-learn':
        if (!state.selected.length) { toast('먼저 학습할 단어를 골라 주세요. 단어 옆 ○를 누르거나 ‘추천 5개 담기’를 눌러 보세요.'); break; }
        go('#/learn');
        break;
      case 'recommend-start':
        RECOMMEND.forEach(function (rid) { if (state.selected.indexOf(rid) < 0) state.selected.push(rid); });
        save(); go('#/learn'); break;
      case 'go-select': go('#/select'); break;
      case 'add-preview':
        if (state.selected.indexOf(id) < 0) { state.selected.push(id); save(); toast('내 단어장에 담았어요: ' + byId[id].word); go('#/learn/' + id); }
        break;
      /* 학습하기 */
      case 'speak-word': speak(el.getAttribute('data-word')); break;
      case 'speak-ex': speak(el.getAttribute('data-text')); break;
      case 'prev': if (view._prevId) go('#/learn/' + view._prevId); break;
      case 'next': if (view._nextId) go('#/learn/' + view._nextId); break;
      case 'master':
        var mOn = toggleMaster(id);
        el.classList.toggle('on', mOn);
        el.textContent = mOn ? '외웠어요 ✓' : '외웠어요';
        toast(mOn ? '외운 단어로 표시했어요 ✓' : '외움 표시를 풀었어요.');
        break;
      case 'net-open':
        if (state.selected.indexOf(id) < 0) { state.selected.push(id); save(); renderTopbar(); renderTabbar('learn'); }
        go('#/learn/' + id);
        break;
      /* 퀴즈 */
      case 'quiz-start': startQuiz(null); renderQuiz(); window.scrollTo(0, 0); break;
      case 'answer': answerQuiz(parseInt(el.getAttribute('data-i'), 10)); break;
      case 'qnext': nextQuiz(); break;
      case 'quiz-retry-wrong':
        if (quiz && quiz.wrongIds.length) { startQuiz(quiz.wrongIds); renderQuiz(); window.scrollTo(0, 0); }
        break;
      /* 내 단어장 */
      case 'master-toggle':
        var t = toggleMaster(id);
        el.classList.toggle('on', t);
        el.setAttribute('aria-pressed', String(t));
        renderMy();
        toast(t ? byId[id].word + ' — 외운 단어로 표시했어요 ✓' : byId[id].word + ' — 외움 표시를 풀었어요.');
        break;
      case 'remove':
        toggleSelect(id);
        save(); renderTopbar(); renderTabbar('my'); renderMy();
        toast(byId[id].word + ' 을(를) 내 단어장에서 뺐어요.');
        break;
      case 'reset-ask':
        openModal('<div class="modal-back"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mtitle"><h3 id="mtitle">학습 데이터를 초기화할까요?</h3><p>담은 단어, 외운 표시, 내가 쓴 문장, 퀴즈 기록이 모두 지워져요. 이 기기에서만 저장된 내용이라 되돌릴 수 없어요.</p><div class="mbtns"><button class="btn" data-act="modal-cancel">취소</button><button class="btn danger" data-act="modal-ok">초기화</button></div></div></div>');
        break;
      case 'modal-cancel': closeModal(); break;
      case 'modal-ok':
        state = defaults(); quiz = null; save(); closeModal();
        renderTopbar(); renderTabbar(current.tab); renderMy();
        toast('학습 데이터를 초기화했어요.');
        break;
    }
  }

  function onInput(e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'q') { ui.q = t.value; renderSelectList(); return; }
    if (t.id === 'mysent' && learnCur) {
      clearTimeout(sentTimer);
      var id = learnCur.id, val = t.value;
      sentTimer = setTimeout(function () { saveSentence(id, val, false); }, 400);
    }
  }
  function onKey(e) {
    if (e.key === 'Enter' && e.target && e.target.id === 'q') { e.preventDefault(); e.target.blur(); }
  }

  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', route);

  route();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* 오프라인 캐시가 없어도 앱은 그대로 동작 */ });
    });
  }
})();
