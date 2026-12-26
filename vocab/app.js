/* 그림으로 배우는 초·중등 영단어 v3 — 1,600+ 단어(초등 필수 843 + 중학 769) · 짝꿍 표현 연결망 · 반복 연습 · 교과서 사진 OCR
   모든 기록(선택한 단어·학습 상태·내 문장)은 브라우저 localStorage에만 저장합니다. */
(function () {
  'use strict';

  var META = null;
  var byId = {}, byWord = {}, FULL = {}, chunkState = {}, chunkWaiters = {};
  var CATS = [], catById = {}, LEVELS = (META && META.levels) ? META.levels : ['초등', '중1', '중2', '중3'];
  var LVCLS = { '초등': 'elem', '중1': 'm1', '중2': 'm2', '중3': 'm3' };
  var RECOMMEND = ['break', 'curious', 'predict', 'support', 'adapt', 'protect', 'improve', 'imagine', 'respect', 'create'];
  var STORE = 'vocab-image-v2', V1 = 'vocab-image-v1';
  var DAY = 24 * 60 * 60 * 1000;
  var ART = window.VOCAB_ART || {};
  var MNAMES = ['새 단어', '익히는 중', '거의 외움', '숙달 완료'];
  var STATUSES = [
    { id: 'all', name: '전체' }, { id: 'mine', name: '내 단어장' },
    { id: 'review', name: '복습 필요' }, { id: 'mastered', name: '숙달 완료' }
  ];

  var state;
  var ui = { cat: 'all', level: 'all', status: 'all', q: '', shown: 50 };
  var current = { tab: 'select', id: null };
  var routeToken = 0;
  var learnCur = null, graphCur = null;
  var quiz = null, fc = null, match = null, matchTimer = null;
  var ocr = null;
  var sentTimer = null, toastTimer = null;

  var topbar = document.getElementById('topbar');
  var view = document.getElementById('view');
  var tabbar = document.getElementById('tabbar');
  var toastEl = document.getElementById('toast');
  var modalRoot = document.getElementById('modal-root');

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(id) { return document.getElementById(id); }
  function toast(msg) { toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2600); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function catName(id) { return catById[id] ? catById[id].name : id; }
  function lvlBadge(level) { return '<span class="lvl lv-' + (LVCLS[level] || 'm1') + '">' + esc(level) + '</span>'; }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* ── 데이터 로딩 ── */
  function ensureChunk(n) {
    if (chunkState[n] === 'ok') return Promise.resolve();
    if (chunkState[n] === 'loading') return new Promise(function (res) { (chunkWaiters[n] = chunkWaiters[n] || []).push(res); });
    chunkState[n] = 'loading';
    return fetch('data/chunk-' + pad2(n) + '.json', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      (j.words || []).forEach(function (w) { FULL[w.id] = w; });
      chunkState[n] = 'ok';
      (chunkWaiters[n] || []).forEach(function (f) { f(); });
      chunkWaiters[n] = [];
    }).catch(function (e) {
      chunkState[n] = null;
      throw e;
    });
  }
  function ensureWord(id) {
    var m = byId[id];
    if (!m) return Promise.reject(new Error('no word'));
    return ensureChunk(m.chunk).then(function () { return FULL[id]; });
  }
  function ensureWords(ids) {
    var set = {};
    ids.forEach(function (id) { if (byId[id]) set[byId[id].chunk] = 1; });
    return Promise.all(Object.keys(set).map(function (n) { return ensureChunk(+n); }));
  }

  /* ── 저장소 v2 (+ v1 자동 이전) ── */
  function defaults() {
    return { v: 2, selected: [], sentences: {}, stats: { correct: 0, total: 0, byWord: {} }, lastId: null, study: {} };
  }
  function newSt() { return { attempts: 0, correct: 0, wrong: 0, streak: 0, mastery: 0, lastSeen: 0, nextReviewAt: 0 }; }
  function normalize(o) {
    var d = defaults();
    if (!o || typeof o !== 'object') return d;
    d.selected = Array.isArray(o.selected) ? o.selected.filter(function (id) { return !!byId[id]; }) : [];
    d.sentences = (o.sentences && typeof o.sentences === 'object') ? o.sentences : {};
    d.stats = (o.stats && typeof o.stats === 'object') ? o.stats : d.stats;
    if (!d.stats.byWord || typeof d.stats.byWord !== 'object') d.stats.byWord = {};
    d.lastId = o.lastId && byId[o.lastId] ? o.lastId : null;
    var st = (o.study && typeof o.study === 'object') ? o.study : {};
    Object.keys(st).forEach(function (id) {
      if (!byId[id]) return;
      var x = st[id] || {};
      d.study[id] = {
        attempts: +x.attempts || 0, correct: +x.correct || 0, wrong: +x.wrong || 0, streak: +x.streak || 0,
        mastery: Math.max(0, Math.min(3, +x.mastery || 0)), lastSeen: +x.lastSeen || 0, nextReviewAt: +x.nextReviewAt || 0
      };
    });
    return d;
  }
  function loadState() {
    var raw = null;
    try { raw = localStorage.getItem(STORE); } catch (e) { /* 무시 */ }
    if (raw) {
      try { return normalize(JSON.parse(raw)); } catch (e) { /* 무시하고 아래로 */ }
    }
    var s = defaults();
    var v1raw = null;
    try { v1raw = localStorage.getItem(V1); } catch (e) { /* 무시 */ }
    if (v1raw) {
      try {
        var o = JSON.parse(v1raw);
        s.selected = Array.isArray(o.selected) ? o.selected.filter(function (id) { return !!byId[id]; }) : [];
        s.sentences = (o.sentences && typeof o.sentences === 'object') ? o.sentences : {};
        s.stats = (o.stats && typeof o.stats === 'object') ? o.stats : s.stats;
        if (!s.stats.byWord) s.stats.byWord = {};
        s.lastId = o.lastId && byId[o.lastId] ? o.lastId : null;
        var now = Date.now();
        (o.mastered || []).forEach(function (id) {
          if (!byId[id]) return;
          var bw = s.stats.byWord[id] || { c: 0, t: 0 };
          s.study[id] = { attempts: bw.t || 1, correct: bw.c || 0, wrong: Math.max(0, (bw.t || 0) - (bw.c || 0)), streak: 1, mastery: 2, lastSeen: now, nextReviewAt: now + DAY };
        });
        Object.keys(s.stats.byWord).forEach(function (id) {
          if (!byId[id] || s.study[id]) return;
          var bw = s.stats.byWord[id] || { c: 0, t: 0 };
          s.study[id] = { attempts: bw.t || 0, correct: bw.c || 0, wrong: Math.max(0, (bw.t || 0) - (bw.c || 0)), streak: 0, mastery: (bw.c >= 2 ? 1 : 0), lastSeen: now, nextReviewAt: now };
        });
      } catch (e) { /* 무시 */ }
    }
    try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) { /* 무시 */ }
    return s;
  }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* 저장 공간이 없으면 조용히 넘어감 */ } }

  function masteryOf(id) { var x = state.study[id]; return x ? x.mastery : 0; }
  function stOf(id) { return state.study[id] || null; }
  function mark(id, ok, withStats) {
    var x = state.study[id] || newSt();
    var before = x.mastery, now = Date.now();
    x.attempts++; x.lastSeen = now;
    if (ok) {
      x.correct++; x.streak++;
      if (x.streak >= 3) x.mastery = 3;
      else if (x.streak === 2) x.mastery = Math.max(x.mastery, 2);
      else x.mastery = Math.max(x.mastery, 1);
      var iv = [10 * 60 * 1000, DAY, 3 * DAY];
      x.nextReviewAt = now + iv[Math.min(x.streak, 3) - 1];
    } else {
      x.wrong++; x.streak = 0;
      x.mastery = Math.max(0, x.mastery - 1);
      x.nextReviewAt = now;
    }
    state.study[id] = x;
    if (withStats) {
      state.stats.total = (state.stats.total || 0) + 1;
      if (ok) state.stats.correct = (state.stats.correct || 0) + 1;
      var bw = state.stats.byWord[id] || { c: 0, t: 0 };
      bw.t++; if (ok) bw.c++;
      state.stats.byWord[id] = bw;
    }
    save();
    return { before: before, after: x.mastery, s: x };
  }
  function toggleSelect(id) {
    var i = state.selected.indexOf(id);
    if (i < 0) { state.selected.push(id); save(); return true; }
    state.selected.splice(i, 1); save(); return false;
  }
  function isReview(id) {
    var s = state.study[id]; if (!s || !s.attempts) return false;
    if (s.mastery >= 3) return false;
    if (s.wrong > 0 || s.mastery < 2) return true;
    return !!(s.nextReviewAt && s.nextReviewAt <= Date.now());
  }
  function reviewPool() {
    return META.words.filter(function (m) { return isReview(m.id); }).map(function (m) { return m.id; });
  }
  function wrongPool() {
    return META.words.filter(function (m) {
      var s = state.study[m.id];
      return !!(s && (s.wrong > 0 || (s.attempts > 0 && s.mastery < 2)));
    }).map(function (m) { return m.id; });
  }

  /* ── 상단바 · 탭바 ── */
  function renderTopbar() {
    if (!META) return;
    topbar.innerHTML =
      '<div class="brand"><span class="logo">A</span><b>단어그림</b><span class="bsub">초·중등 영단어 ' + META.total.toLocaleString() + '</span></div>' +
      '<button class="mychip" data-go="my">내 단어 <b>' + state.selected.length + '</b></button>';
  }
  var ICONS = {
    select: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8 9.5l1.6 1.6L12.4 8"/><path d="M15 9.5h2.2"/><path d="M8 15h2.2"/><path d="M13 15h3.6"/></svg>',
    learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a6 6 0 0 0-4.2 10.3c.7.7 1.2 1.5 1.2 2.7h6c0-1.2.5-2 1.2-2.7A6 6 0 0 0 12 4z"/><path d="M10 20h4"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 1 2.3 5.7"/><path d="M4 18v-5h5"/><path d="M12 8v4l2.5 1.5"/></svg>',
    my: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v17l-6-4.2L6 21z"/></svg>'
  };
  var TABS = [
    { id: 'select', label: '단어 고르기' },
    { id: 'learn', label: '학습하기' },
    { id: 'quiz', label: '반복 연습' },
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
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  function flushSentence() {
    if (learnCur && current.tab === 'learn') {
      var ta = $('mysent');
      if (ta) saveSentence(learnCur.id, ta.value, true);
    }
  }
  function stopMatchTimer() { if (matchTimer) { clearInterval(matchTimer); matchTimer = null; } }
  function route() {
    if (!META) return;
    flushSentence();
    stopMatchTimer();
    var tok = ++routeToken;
    current = parseHash();
    renderTopbar();
    renderTabbar(current.tab);
    window.scrollTo(0, 0);
    if (current.tab === 'select') renderSelect();
    else if (current.tab === 'learn') renderLearnRoute(current.id, tok);
    else if (current.tab === 'quiz') renderQuiz();
    else renderMy();
  }

  /* ══════════ 1. 단어 고르기 ══════════ */
  function filteredWords() {
    var q = ui.q.trim().toLowerCase();
    var now = Date.now();
    return META.words.filter(function (w) {
      if (ui.cat !== 'all' && w.cat !== ui.cat) return false;
      if (ui.level !== 'all' && w.level !== ui.level) return false;
      if (ui.status === 'mine' && state.selected.indexOf(w.id) < 0) return false;
      if (ui.status === 'review' && !isReview(w.id)) return false;
      if (ui.status === 'mastered' && masteryOf(w.id) < 3) return false;
      if (q) {
        var hay = (w.word + ' ' + w.pos + ' ' + w.coreTitle + ' ' + w.ko + ' ' + catName(w.cat)).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
  }
  function mchipHtml(id) {
    var s = state.study[id]; if (!s || !s.attempts) return '';
    return '<span class="mchip m' + s.mastery + '">' + MNAMES[s.mastery] + '</span>';
  }
  function wcardHtml(w) {
    var on = state.selected.indexOf(w.id) >= 0;
    var due = isReview(w.id);
    return '<div class="wcard' + (on ? ' on' : '') + '" data-cat="' + w.cat + '">' +
      '<button class="wcheck" data-act="toggle" data-id="' + w.id + '" aria-pressed="' + on + '" aria-label="' + esc(w.word) + ' ' + (on ? '선택 해제' : '선택') + '"><i>✓</i></button>' +
      '<button class="wmain" data-act="open" data-id="' + w.id + '">' +
      '<div class="wrow"><span class="wword">' + esc(w.word) + '</span><span class="wipa">' + esc(w.ipa) + '</span>' + lvlBadge(w.level) +
      (due ? '<span class="duechip">복습</span>' : '') + mchipHtml(w.id) + '</div>' +
      '<div class="wsub"><span class="catdot"></span>' + catName(w.cat) + ' · ' + esc(w.pos) + '</div>' +
      '<div class="wtitle"><b>' + esc(w.coreTitle) + '</b> — ' + esc(w.ko) + '</div>' +
      '</button></div>';
  }
  function renderSelect() {
    var catsHtml = '<button class="chip' + (ui.cat === 'all' ? ' on' : '') + '" data-act="f-cat" data-v="all">전체</button>' +
      CATS.map(function (c) {
        return '<button class="chip' + (ui.cat === c.id ? ' on' : '') + '" data-act="f-cat" data-v="' + c.id + '"><span class="cd" style="background:' + c.color + '"></span>' + esc(c.name) + '</button>';
      }).join('');
    var lvlHtml = '<button class="chip' + (ui.level === 'all' ? ' on' : '') + '" data-act="f-level" data-v="all">전체</button>' +
      LEVELS.map(function (l) {
        return '<button class="chip lvchip lv-' + (LVCLS[l] || 'm1') + (ui.level === l ? ' on' : '') + '" data-act="f-level" data-v="' + l + '">' + l + '</button>';
      }).join('');
    var stHtml = STATUSES.map(function (s) {
      return '<button class="chip' + (ui.status === s.id ? ' on' : '') + '" data-act="f-status" data-v="' + s.id + '">' + s.name + '</button>';
    }).join('');
    view.innerHTML =
      '<section class="page">' +
      '<div class="selectbar">' +
      '<div class="selcount">선택한 단어 <b id="selN">' + state.selected.length + '</b>개<em id="selHint"></em></div>' +
      '<button class="btn primary" data-act="start-learn">선택한 단어로 학습 시작</button>' +
      '</div>' +
      '<button class="ocrbtn" data-act="ocr-open"><span class="ocricon">📷</span><span><b>교과서 사진으로 단어 찾기</b><em>사진을 찍어 올리면 필수 단어를 찾아 담아 드려요</em></span></button>' +
      '<div class="searchwrap"><input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="영어·한글 검색 (예: apple, 사과)" value="' + esc(ui.q) + '"><button class="clear" data-act="clear-q" aria-label="검색어 지우기">×</button></div>' +
      '<div class="chips" aria-label="학년·단계">' + lvlHtml + '</div>' +
      '<div class="chips" aria-label="카테고리">' + catsHtml + '</div>' +
      '<div class="chips" aria-label="학습 상태">' + stHtml + '</div>' +
      '<div class="tools">' +
      '<button class="tool accent" id="resultAllBtn" data-act="result-all"></button>' +
      '<button class="tool" data-act="recommend">추천 10개 담기</button>' +
      '<button class="tool" data-act="clear-sel">선택 초기화</button>' +
      '</div>' +
      '<p class="hint" id="selHintText"></p>' +
      '<div class="wlist" id="wlist"></div>' +
      '<div class="morewrap" id="morewrap"></div>' +
      '</section>';
    updateSelectDynamic();
  }
  function updateSelectDynamic() {
    var n = state.selected.length;
    var selN = $('selN'); if (selN) selN.textContent = n;
    var em = $('selHint');
    if (em) em.textContent = n ? '학습하기에서 하나씩 깊이 배워요' : '단어 옆 ○를 눌러 담아 보세요';
    var words = filteredWords();
    var hint = $('selHintText');
    if (hint) {
      if (n === 0) hint.textContent = '전체 ' + META.total.toLocaleString() + '단어 중 조건에 맞는 ' + words.length.toLocaleString() + '개를 보고 있어요. ○를 눌러 담거나 ‘📷 교과서 사진으로 단어 찾기’로 교과서 단어를 한 번에 담아 보세요.';
      else hint.textContent = '현재 조건에 맞는 단어 ' + words.length.toLocaleString() + '개 · 담은 단어 ' + n + '개. ‘선택한 단어로 학습 시작’을 누르면 담은 순서대로 배워요.';
    }
    var rbtn = $('resultAllBtn');
    if (rbtn) {
      var allOn = words.length > 0 && words.every(function (w) { return state.selected.indexOf(w.id) >= 0; });
      rbtn.textContent = allOn ? '현재 결과 ' + words.length.toLocaleString() + '개 전체 빼기' : '현재 결과 ' + words.length.toLocaleString() + '개 전체 담기';
      rbtn.disabled = words.length === 0;
      rbtn.classList.toggle('on', allOn);
    }
    renderSelectList();
  }
  function renderSelectList() {
    var list = $('wlist'); if (!list) return;
    var words = filteredWords();
    var more = $('morewrap');
    if (!words.length) {
      if (ui.status === 'mine' && state.selected.length === 0) {
        list.innerHTML = '<div class="empty"><b>아직 담은 단어가 없어요</b>‘내 단어장’ 필터를 끄고 마음에 드는 단어를 담아 보세요.<br><button class="btn primary" data-act="f-status" data-v="all">전체 단어 보기</button></div>';
      } else {
        list.innerHTML = '<div class="empty"><b>조건에 맞는 단어가 없어요</b>검색어나 필터를 바꿔 보세요.<br><button class="btn" data-act="reset-filters">필터 초기화</button></div>';
      }
      if (more) more.innerHTML = '';
      return;
    }
    var shown = Math.min(ui.shown, words.length);
    list.innerHTML = words.slice(0, shown).map(wcardHtml).join('');
    if (more) {
      if (shown < words.length) {
        more.innerHTML = '<div class="morenote">' + shown.toLocaleString() + ' / ' + words.length.toLocaleString() + '개 표시 중</div><button class="btn morebtn" data-act="more">더 보기 (+' + Math.min(50, words.length - shown) + '개)</button>';
      } else {
        more.innerHTML = '<div class="morenote">' + words.length.toLocaleString() + '개 모두 표시했어요</div>';
      }
    }
  }

  /* ══════════ 2. 학습하기 ══════════ */
  function artInner(w) {
    if (ART[w.id]) return ART[w.id](w.id);
    if (window.VOCAB_SCENES) return window.VOCAB_SCENES.render(w);
    return '';
  }
  function artSvg(w, label) {
    return '<svg viewBox="0 0 320 200" role="img" aria-label="' + esc(label || (w.coreTitle + ' 그림')) + '">' + artInner(w) + '</svg>';
  }
  function splitLabel(s) {
    s = String(s);
    if (s.length <= 17) return [s];
    var mid = Math.floor(s.length / 2), best = -1;
    for (var i = 0; i < s.length; i++) {
      if (s.charAt(i) === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
    }
    if (best < 0) return [s];
    return [s.slice(0, best), s.slice(best + 1)];
  }
  function textW(s, fs) { var t = 0; for (var i = 0; i < s.length; i++) t += s.charCodeAt(i) > 0x2E80 ? fs : fs * 0.58; return t; }
  function buildGraph(w) {
    var cols = w.collocations || [];
    var raw = cols.map(function (c, i) { return { type: 'col', label: c.phrase, ko: c.ko, idx: i }; });
    var W = 360, H = 350, cx = 180, cy = 172;
    var cfs = w.word.length > 9 ? 17 : 21;
    var cw = Math.max(92, Math.round(textW(w.word, cfs) + 44)), ch = 56;
    var n = raw.length;
    var nodes = raw.map(function (nd, i) {
      var lines = splitLabel(nd.label);
      var fs = 12; var maxw = 0;
      lines.forEach(function (ln) { maxw = Math.max(maxw, textW(ln, fs)); });
      if (maxw > 128) { fs = 11; maxw = 0; lines.forEach(function (ln) { maxw = Math.max(maxw, textW(ln, fs)); }); }
      var nw = Math.min(178, Math.round(maxw + 26)), nh = lines.length > 1 ? 42 : 28;
      var ang = (-90 + i * (360 / n)) * Math.PI / 180;
      var x = cx + 128 * Math.cos(ang), y = cy + 122 * Math.sin(ang);
      return { type: 'col', label: nd.label, ko: nd.ko, idx: nd.idx, lines: lines, fs: fs, w: nw, h: nh, x: x, y: y, ax: x, ay: y };
    });
    function clamp(o) { o.x = Math.max(o.w / 2 + 4, Math.min(W - o.w / 2 - 4, o.x)); o.y = Math.max(o.h / 2 + 4, Math.min(H - o.h / 2 - 4, o.y)); }
    nodes.forEach(clamp);
    for (var it = 0; it < 160; it++) {
      var i, j, o, dx, dy, ox, oy, s;
      for (i = 0; i < nodes.length; i++) {
        o = nodes[i]; dx = o.x - cx; dy = o.y - cy;
        ox = (o.w / 2 + cw / 2 + 10) - Math.abs(dx); oy = (o.h / 2 + ch / 2 + 10) - Math.abs(dy);
        if (ox > 0 && oy > 0) { if (ox < oy) o.x += (dx >= 0 ? 1 : -1) * ox * 0.5; else o.y += (dy >= 0 ? 1 : -1) * oy * 0.5; }
      }
      for (i = 0; i < nodes.length; i++) for (j = i + 1; j < nodes.length; j++) {
        var a = nodes[i], b = nodes[j];
        var ox2 = (a.w + b.w) / 2 + 6 - Math.abs(a.x - b.x), oy2 = (a.h + b.h) / 2 + 6 - Math.abs(a.y - b.y);
        if (ox2 > 0 && oy2 > 0) { if (ox2 < oy2) { s = (a.x <= b.x ? -1 : 1) * ox2 / 2; a.x += s; b.x -= s; } else { s = (a.y <= b.y ? -1 : 1) * oy2 / 2; a.y += s; b.y -= s; } }
      }
      for (i = 0; i < nodes.length; i++) { o = nodes[i]; o.x += (o.ax - o.x) * 0.015; o.y += (o.ay - o.y) * 0.015; clamp(o); }
    }
    return { nodes: nodes, cx: cx, cy: cy, cw: cw, ch: ch, word: w.word, cfs: cfs, H: H };
  }
  function graphSvg(g, sel) {
    var FONT = "-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Noto Sans KR',sans-serif";
    var out = [];
    g.nodes.forEach(function (n, i) {
      out.push('<line x1="' + g.cx + '" y1="' + g.cy + '" x2="' + n.x.toFixed(1) + '" y2="' + n.y.toFixed(1) + '" stroke="#F59E0B" stroke-width="' + (sel === i ? 3.6 : 2.2) + '" stroke-opacity="' + (sel === i ? 0.95 : 0.55) + '" stroke-linecap="round"/>');
    });
    out.push('<rect x="' + (g.cx - g.cw / 2) + '" y="' + (g.cy - g.ch / 2) + '" width="' + g.cw + '" height="' + g.ch + '" rx="' + (g.ch / 2) + '" fill="#4F46E5" stroke="#312E81" stroke-width="3"/>');
    out.push('<text x="' + g.cx + '" y="' + g.cy + '" text-anchor="middle" dominant-baseline="central" font-size="' + g.cfs + '" font-weight="900" fill="#fff" font-family="' + FONT + '">' + esc(g.word) + '</text>');
    g.nodes.forEach(function (n, i) {
      var x = n.x - n.w / 2, y = n.y - n.h / 2;
      out.push('<g data-node="' + i + '" data-type="col">' +
        '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + n.w + '" height="' + n.h + '" rx="13" fill="#FEF3C7" stroke="' + (sel === i ? '#111827' : '#92400E') + '" stroke-width="' + (sel === i ? 3 : 1.6) + '"/>');
      if (n.lines.length === 1) {
        out.push('<text x="' + n.x.toFixed(1) + '" y="' + n.y.toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-size="' + n.fs + '" font-weight="800" fill="#92400E" font-family="' + FONT + '">' + esc(n.lines[0]) + '</text>');
      } else {
        out.push('<text x="' + n.x.toFixed(1) + '" y="' + (n.y - 8).toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-size="' + n.fs + '" font-weight="800" fill="#92400E" font-family="' + FONT + '">' + esc(n.lines[0]) + '</text>');
        out.push('<text x="' + n.x.toFixed(1) + '" y="' + (n.y + 8).toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-size="' + n.fs + '" font-weight="800" fill="#92400E" font-family="' + FONT + '">' + esc(n.lines[1]) + '</text>');
      }
      out.push('</g>');
    });
    return '<svg viewBox="0 0 ' + (g.cx * 2) + ' ' + g.H + '" role="img" aria-label="' + esc(g.word) + ' 짝꿍 표현 연결망">' + out.join('') + '</svg>';
  }
  function linkedWords(phrase, curId) {
    var toks = String(phrase).toLowerCase().match(/[a-z][a-z'\-]*/g) || [];
    var res = [];
    toks.forEach(function (t) {
      var id = byWord[t];
      if (id && id !== curId && res.indexOf(id) < 0) res.push(id);
    });
    return res;
  }
  function netDetailHtml(idx) {
    if (!graphCur) return '';
    var g = graphCur.g, n = g.nodes[idx];
    if (!n) return '';
    var w = graphCur.w, c = w.collocations[n.idx];
    var html = '<div class="ntype">짝꿍 표현</div>' +
      '<div class="nname">' + esc(c.phrase) + ' <button class="say" data-act="say" data-text="' + esc(c.phrase) + '" aria-label="짝꿍 표현 듣기">🔊</button></div>' +
      '<div class="nko">' + esc(c.ko) + '</div>' +
      '<div class="nwhy"><b>왜 이렇게 쓸까?</b> ' + esc(c.note) + '</div>' +
      '<div class="nex"><span class="en">' + esc(c.ex) + '</span><button class="say" data-act="say" data-text="' + esc(c.ex) + '" aria-label="예문 듣기">🔊</button><span class="exko">' + esc(c.exKo) + '</span></div>';
    var links = linkedWords(c.phrase, w.id);
    if (links.length) {
      html += '<div class="nacts">' + links.map(function (id) {
        var lw = byId[id];
        return '<button class="btn" data-act="net-open" data-id="' + id + '">연결된 단어 보기: ' + esc(lw.word) + ' →</button>';
      }).join('') + '</div>';
    }
    return html;
  }
  function selectNetNode(idx) {
    if (!graphCur) return;
    graphCur.sel = idx;
    var wrap = $('netwrap'); if (wrap) wrap.innerHTML = graphSvg(graphCur.g, idx);
    var d = $('netdetail'); if (d) d.innerHTML = netDetailHtml(idx);
    var list = $('colllist');
    if (list) {
      var btns = list.querySelectorAll('[data-act="net-pick"]');
      for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', +btns[i].getAttribute('data-i') === idx);
    }
  }
  function collListHtml(w) {
    return '<div class="colllist" id="colllist">' + w.collocations.map(function (c, i) {
      return '<button class="collitem" data-act="net-pick" data-i="' + i + '"><span class="cipl">' + (i + 1) + '</span><span class="cphrase">' + esc(c.phrase) + '</span><span class="cko">' + esc(c.ko) + '</span></button>';
    }).join('') + '</div>';
  }
  function meaningsHtml(w) {
    return w.meanings.map(function (m, i) {
      return '<li><div class="mnum">' + (i + 1) + '</div><div class="mbody">' +
        '<div class="mko">' + esc(m.ko) + '</div>' +
        '<div class="mwhy">' + esc(m.why) + '</div>' +
        '<div class="mex"><span class="en">' + esc(m.en) + '</span><button class="exspeak" data-act="say" data-text="' + esc(m.en) + '" aria-label="예문 듣기">🔊</button><span class="mexko">' + esc(m.enKo) + '</span></div>' +
        '</div></li>';
    }).join('');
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
    return '<div class="partchips">' + chips + '</div><p class="originnote"><span class="ono">어원·이미지</span>' + esc(w.originNote) + '</p>';
  }
  function renderLearnRoute(routeId, tok) {
    var ids = state.selected;
    var curId = null, preview = false;
    if (routeId && byId[routeId]) { curId = routeId; preview = ids.indexOf(curId) < 0; }
    else if (ids.length) curId = (state.lastId && ids.indexOf(state.lastId) >= 0) ? state.lastId : ids[0];
    if (!curId) {
      learnCur = null;
      view.innerHTML = '<section class="page"><div class="empty"><b>아직 학습할 단어를 고르지 않았어요</b>단어 고르기 화면에서 마음에 드는 단어를 골라 보세요.<br><button class="btn primary" data-act="recommend-start">추천 10개 담고 바로 시작</button><br><button class="btn" data-act="go-select">단어 고르기로 가기</button></div></section>';
      return;
    }
    if (FULL[curId]) { renderLearn(curId, preview); return; }
    view.innerHTML = '<section class="page"><div class="empty"><b>단어를 불러오는 중…</b>잠시만 기다려 주세요.</div></section>';
    ensureWord(curId).then(function () {
      if (tok !== routeToken) return;
      renderLearn(curId, preview);
    }).catch(function () {
      if (tok !== routeToken) return;
      view.innerHTML = '<section class="page"><div class="empty"><b>단어를 불러오지 못했어요</b>인터넷 연결을 확인한 뒤 다시 시도해 주세요.<br><button class="btn primary" data-act="retry-learn">다시 시도</button></div></section>';
    });
  }
  function renderLearn(curId, preview) {
    if (!FULL[curId]) return;
    var w = FULL[curId];
    var ids = state.selected;
    learnCur = { id: curId };
    state.lastId = curId; save();
    var idx = ids.indexOf(curId);
    var prevId = preview ? null : (idx > 0 ? ids[idx - 1] : null);
    var nextId = preview ? (ids.length ? ids[0] : null) : (idx < ids.length - 1 ? ids[idx + 1] : null);
    var masteredCount = ids.filter(function (id) { return masteryOf(id) >= 3; }).length;
    var posText = preview ? '미리보기' : ((idx + 1) + ' / ' + ids.length + (masteredCount ? ' · 숙달 ' + masteredCount + '개' : ''));
    var barW = preview ? 0 : Math.round(((idx + 1) / ids.length) * 100);
    var mst = masteryOf(curId);
    var s = stOf(curId);
    var sent = state.sentences[curId] || '';
    graphCur = { g: buildGraph(w), sel: -1, w: w };

    view.innerHTML =
      '<section class="page learn">' +
      '<div class="learn-top">' +
      '<button class="iconbtn" data-act="prev" aria-label="이전 단어"' + (prevId ? '' : ' disabled') + '>‹</button>' +
      '<div class="learn-pos"><div>' + posText + '</div><div class="pbar"><i style="width:' + barW + '%"></i></div></div>' +
      '<button class="iconbtn" data-act="next" aria-label="다음 단어"' + (nextId ? '' : ' disabled') + '>›</button>' +
      '</div>' +
      (preview ? '<div class="previewbar"><span>내 단어장에 없는 단어를 미리 보는 중이에요</span><button class="btn" data-act="add-preview" data-id="' + w.id + '">' + (state.selected.indexOf(w.id) >= 0 ? '담김 ✓' : '단어장에 담기') + '</button></div>' : '') +
      '<article class="word-hero" data-cat="' + w.cat + '">' +
      '<div class="hero-meta"><span class="hero-cat">' + catName(w.cat) + '</span>' + lvlBadge(w.level) + '<span class="hero-pos">' + esc(w.pos) + '</span>' +
      '<span class="mchip m' + mst + '">' + MNAMES[mst] + '</span>' +
      (s && s.attempts ? '<span class="hero-study">학습 ' + s.attempts + '회 · 맞힘 ' + s.correct + ' · 틀림 ' + s.wrong + '</span>' : '') + '</div>' +
      '<div class="hero-word"><h1>' + esc(w.word) + '</h1><button class="speak" data-act="say" data-text="' + esc(w.word) + '">🔊 발음 듣기</button></div>' +
      '<div class="hero-ipa">' + esc(w.ipa) + '</div>' +
      '</article>' +
      '<section class="card">' +
      '<div class="artwrap">' + artSvg(w) + '</div>' +
      '<div class="coretitle">' + esc(w.coreTitle) + '</div>' +
      '<div class="coredesc">' + esc(w.coreDesc) + '</div>' +
      '</section>' +
      '<section class="card">' +
      '<h2 class="sectitle">핵심 이미지에서 뻗어 나온 뜻</h2>' +
      '<ol class="meanlist">' + meaningsHtml(w) + '</ol>' +
      '</section>' +
      '<section class="card">' +
      '<h2 class="sectitle">짝꿍 표현 연결망</h2>' +
      '<p class="hint" style="margin-top:6px">가운데 단어 둘레의 노드는 이 단어와 실제로 자주 붙어 다니는 <b>짝꿍 표현(콜로케이션)</b>이에요. 노드를 눌러 뜻과 예문을 확인해 보세요.</p>' +
      '<div class="netwrap" id="netwrap">' + graphSvg(graphCur.g, -1) + '</div>' +
      '<div class="ndetail col" id="netdetail"><div class="nhint">위의 짝꿍 표현 노드를 누르면 뜻·이유·예문이 여기에 나타나요.</div></div>' +
      collListHtml(w) +
      '</section>' +
      '<section class="card">' +
      '<h2 class="sectitle">어원 · 형태소</h2>' +
      partsHtml(w) +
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
      '<button class="btn master' + (mst >= 3 ? ' on' : '') + '" data-act="master" data-id="' + w.id + '">' + (mst >= 3 ? '외웠어요 ✓' : '외웠어요') + '</button>' +
      '<button class="btn" data-act="next"' + (nextId ? '' : ' disabled') + '>다음 →</button>' +
      '</div>' +
      '</section>';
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
    }
  }
  function toggleMaster(id) {
    var x = state.study[id] || newSt();
    var on = !(x.mastery >= 3);
    if (on) { x.mastery = 3; x.streak = Math.max(x.streak, 3); x.nextReviewAt = Date.now() + 3 * DAY; x.lastSeen = Date.now(); }
    else { x.mastery = 1; x.streak = 0; x.nextReviewAt = Date.now(); }
    state.study[id] = x; save();
    return on;
  }

  /* ══════════ 3. 반복 연습 (퀴즈) ══════════ */
  var STAGES = {
    image: { name: '1단계 · 핵심 이미지 보고 맞히기', short: '핵심 이미지' },
    context: { name: '2단계 · 문맥 빈칸에 알맞은 단어', short: '문맥 빈칸' },
    colloc: { name: '3단계 · 짝꿍 표현 연결하기', short: '짝꿍 표현' }
  };
  function resetQuizModes() { quiz = null; fc = null; match = null; stopMatchTimer(); }
  function renderQuiz() {
    if (quiz) { if (quiz.phase === 'result') renderQuizResult(); else renderQuizQuestion(); return; }
    if (fc) { renderFlash(); return; }
    if (match) { renderMatch(); return; }
    renderQuizIntro();
  }
  function modesSummary() {
    var sel = state.selected.length, rev = reviewPool().length, wr = wrongPool().length;
    var mastered = META.words.filter(function (w) { return masteryOf(w.id) >= 3; }).length;
    return { sel: sel, rev: rev, wr: wr, mastered: mastered };
  }
  function renderQuizIntro() {
    var m = modesSummary();
    var selN = m.sel;
    var deckN = selN || m.rev || Math.min(12, META.total);
    view.innerHTML =
      '<section class="page">' +
      '<div class="statgrid">' +
      '<div class="stat"><b>' + selN + '</b><span>내 단어장</span></div>' +
      '<div class="stat"><b>' + m.rev + '</b><span>복습 필요</span></div>' +
      '<div class="stat"><b>' + m.wr + '</b><span>틀린 단어</span></div>' +
      '<div class="stat"><b>' + m.mastered + '</b><span>숙달 완료</span></div>' +
      '</div>' +
      '<div class="card modecard">' +
      '<span class="qbadge">반복 연습 ①</span>' +
      '<h2>내 단어장 3단계 퀴즈</h2>' +
      '<p class="modedesc">담은 단어 중 최대 6개를 뽑아 <b>핵심 이미지 → 문맥 빈칸 → 짝꿍 표현</b> 3단계로 풀어요. 매번 셔플되고, 틀린 단어만 다시 풀거나 한 바퀴 더 반복할 수 있어요.</p>' +
      '<p class="poolnote' + (selN ? '' : ' warn') + '">' + (selN ? '내 단어장 ' + selN + '개에서 최대 6개(최대 ' + (Math.min(selN, 6) * 3) + '문제)를 출제해요.' : '아직 담은 단어가 없어요. [단어 고르기]에서 단어를 담아 주세요.') + '</p>' +
      '<button class="btn primary big" data-act="mode-3stage"' + (selN ? '' : ' disabled') + '>3단계 퀴즈 시작</button>' +
      '</div>' +
      '<div class="card modecard">' +
      '<span class="qbadge">반복 연습 ②</span>' +
      '<h2>틀린 단어 집중 반복</h2>' +
      '<p class="modedesc">틀렸거나 아직 익히는 중인 단어만 모아 출제해요. 맞힐 때까지 라운드를 반복할 수 있어요.</p>' +
      '<p class="poolnote' + (m.wr ? '' : ' warn') + '">' + (m.wr ? '틀렸거나 익히는 중인 단어 ' + m.wr + '개가 기다리고 있어요.' : '아직 틀린 단어가 없어요. 3단계 퀴즈나 플래시카드를 먼저 해 보세요.') + '</p>' +
      '<button class="btn primary big" data-act="mode-wrong"' + (m.wr ? '' : ' disabled') + '>틀린 단어 집중 반복 시작</button>' +
      '</div>' +
      '<div class="card modecard">' +
      '<span class="qbadge">반복 연습 ③</span>' +
      '<h2>짝꿍 표현 플래시카드</h2>' +
      '<p class="modedesc">앞면에는 핵심 이미지와 콜로케이션 힌트만 보여요. 탭해서 뒤집고 <b>아직 헷갈려요 / 알아요</b>를 누르면, 헷갈린 카드는 뒤로 다시 줄을 서요.</p>' +
      '<p class="poolnote">' + (selN ? '내 단어장 ' + selN + '개 중 최대 20장으로 카드를 만들어요.' : (m.rev ? '복습이 필요한 단어 ' + m.rev + '개로 카드를 만들어요.' : '담은 단어가 없어 전체에서 무작위 12개로 시작해요.')) + '</p>' +
      '<div class="modebtns"><button class="btn primary big" data-act="mode-flash">플래시카드 반복 시작</button>' +
      '<button class="btn big" data-act="mode-match">짝꿍 표현 스피드 매칭</button></div>' +
      '</div>' +
      '<p class="hint">학습 기록·숙달도는 이 기기에만 저장돼요. 맞히면 10분 → 1일 → 3일 간격으로 다음 복습이 잡혀요.</p>' +
      '</section>';
  }
  function quizIds3Stage(poolIds, count) {
    var pool = poolIds.slice();
    if (pool.length > count) pool = shuffle(pool).slice(0, count);
    return pool;
  }
  function startQuiz(poolIds, opts) {
    opts = opts || {};
    var ids = poolIds.slice();
    if (!ids.length) return;
    var qs = [];
    ['image', 'context', 'colloc'].forEach(function (stage) {
      shuffle(ids).forEach(function (id) { qs.push({ wordId: id, stage: stage }); });
    });
    var before = {};
    ids.forEach(function (id) { before[id] = masteryOf(id); });
    quiz = {
      mode: opts.mode || '3stage', phase: 'playing', ids: ids, basePool: (opts.basePool || ids).slice(), qs: qs, i: 0,
      correct: 0, answered: false, picked: null, wrong: [], wrongIds: [], masteryBefore: before, round: opts.round || 1, title: opts.title || ''
    };
  }
  function renderQuizQuestion() {
    var q = quiz.qs[quiz.i];
    var w = FULL[q.wordId];
    if (!w) { quiz = null; renderQuizIntro(); return; }
    var d = w.quiz[q.stage];
    var total = quiz.qs.length;
    var letters = ['A', 'B', 'C', 'D'];
    var head, body;
    if (q.stage === 'image') {
      head = '<div class="qart">' + artSvg(w, '핵심 이미지 그림') + '</div>';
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
      if (quiz.answered) { if (i === d.a) cls += ' correct'; else if (i === quiz.picked) cls += ' wrong'; else cls += ' dim'; }
      return '<button class="' + cls + '" data-act="answer" data-i="' + i + '"' + (quiz.answered ? ' disabled' : '') + '><span class="k">' + letters[i] + '</span>' + esc(c) + '</button>';
    }).join('');
    var feed = '';
    if (quiz.answered) {
      var ok = quiz.picked === d.a, res = quiz.lastRes;
      var delta = res ? (res.after > res.before ? ' ▲' + MNAMES[res.after] : (res.after < res.before ? ' ▼' + MNAMES[res.after] : ' · ' + MNAMES[res.after])) : '';
      feed = '<div class="qfeed ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ 정답이에요!' : '✗ 아쉬워요 — 정답: ' + esc(d.c[d.a])) + '</b>' + esc(d.why) +
        '<div class="qi">핵심 이미지: ' + esc(w.coreTitle) + ' — ' + esc(w.coreDesc) + (delta ? ' · 숙달도' + delta : '') + '</div></div>' +
        '<button class="btn primary big" data-act="qnext">' + (quiz.i === total - 1 ? '결과 보기 →' : '다음 문제 →') + '</button>';
    }
    view.innerHTML =
      '<section class="page">' +
      '<div class="qtop"><span class="qstage">' + (quiz.title ? quiz.title + ' · ' : '') + STAGES[q.stage].name + '</span><span class="qcount">' + (quiz.i + 1) + ' / ' + total + '</span><button class="qquit" data-act="quiz-quit">그만하기</button></div>' +
      '<div class="qprog"><i style="width:' + Math.round(((quiz.i + (quiz.answered ? 1 : 0)) / total) * 100) + '%"></i></div>' +
      '<div class="card qcard">' + head + body + '<div class="qchoices">' + choices + '</div>' + feed + '</div>' +
      '</section>';
  }
  function answerQuiz(i) {
    if (!quiz || quiz.phase !== 'playing' || quiz.answered) return;
    var q = quiz.qs[quiz.i], w = FULL[q.wordId], d = w.quiz[q.stage];
    quiz.answered = true; quiz.picked = i;
    var ok = i === d.a;
    if (ok) quiz.correct++;
    quiz.lastRes = mark(q.wordId, ok, true);
    if (!ok) {
      quiz.wrong.push({ wordId: q.wordId, stage: q.stage, picked: i });
      if (quiz.wrongIds.indexOf(q.wordId) < 0) quiz.wrongIds.push(q.wordId);
    }
    renderQuizQuestion();
  }
  function nextQuiz() {
    if (!quiz || !quiz.answered) return;
    if (quiz.i >= quiz.qs.length - 1) { quiz.phase = 'result'; renderQuiz(); return; }
    quiz.i++; quiz.answered = false; quiz.picked = null;
    renderQuizQuestion(); window.scrollTo(0, 0);
  }
  function renderQuizResult() {
    var total = quiz.qs.length, c = quiz.correct;
    var rate = total ? Math.round((c / total) * 100) : 0;
    var msg = quiz.mode === 'wrong'
      ? (quiz.wrongIds.length ? '아직 헷갈리는 단어가 ' + quiz.wrongIds.length + '개 있어요. 틀린 단어만 다시 한 라운드 돌아요.' : '완벽해요! 틀린 단어를 모두 맞혔어요. 집중 반복 완료!')
      : (rate >= 90 ? '완벽해요! 이 단어들은 이제 내 것이에요.' : rate >= 70 ? '잘했어요! 틀린 단어만 한 번 더 보면 완벽해요.' : rate >= 50 ? '좋아요! 틀린 단어를 다시 풀어 봐요.' : '괜찮아요. 핵심 이미지를 떠올리며 다시 도전해 봐요.');
    var rows = quiz.ids.map(function (id) {
      var w = FULL[id] || byId[id];
      var before = quiz.masteryBefore[id] == null ? 0 : quiz.masteryBefore[id];
      var after = masteryOf(id);
      var arrow = after > before ? '<span class="mdelta up">▲</span>' : (after < before ? '<span class="mdelta down">▼</span>' : '<span class="mdelta same">–</span>');
      return '<div class="mresrow"><b>' + esc(w.word) + '</b><span class="mresmean">' + esc(w.coreTitle) + '</span><span class="mresm">' + MNAMES[before] + ' → ' + MNAMES[after] + ' ' + arrow + '</span></div>';
    }).join('');
    var wrongHtml = '';
    if (quiz.wrongIds.length) {
      wrongHtml = '<div class="qwrong"><div class="qwl">틀린 단어 ' + quiz.wrongIds.length + '개</div>' + quiz.wrongIds.map(function (id) {
        var ww = FULL[id] || byId[id];
        return '<div class="qw"><b>' + esc(ww.word) + '</b><span>' + esc(ww.coreTitle) + ' — ' + esc(ww.ko) + '</span></div>';
      }).join('') + '</div>';
    }
    var btns = '';
    if (quiz.wrongIds.length) btns += '<button class="btn primary big" data-act="quiz-retry-wrong">틀린 ' + quiz.wrongIds.length + '개 단어만 다시 풀기</button>';
    btns += '<button class="btn' + (quiz.wrongIds.length ? '' : ' primary') + ' big" data-act="quiz-repeat">한 바퀴 더 반복하기</button>';
    btns += '<button class="btn big" data-act="quiz-new">다른 모드 고르기</button>';
    view.innerHTML =
      '<section class="page">' +
      '<div class="card qresult">' +
      '<div class="qscore">' + c + ' <small>/ ' + total + '</small></div>' +
      '<span class="qrate">정답률 ' + rate + '%</span>' +
      '<p class="qmsg">' + msg + '</p>' +
      '<div class="mres">' + rows + '</div>' +
      wrongHtml +
      '<div class="qbtns">' + btns + '</div>' +
      '</div>' +
      '</section>';
  }

  /* ── 플래시카드 ── */
  function startFlash(ids) {
    var deck = shuffle(ids.slice());
    fc = { deck: deck.slice(), queue: deck.slice(), keeps: deck.slice(), flipped: false, known: 0, again: 0, againIds: [], done: 0, total: deck.length, masteryBefore: {}, current: null };
    deck.forEach(function (id) { fc.masteryBefore[id] = masteryOf(id); });
  }
  function maskPhrase(phrase, word) {
    var re = new RegExp('(\\b' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:s|es|ed|d|ing)?\\b)', 'i');
    return phrase.replace(re, '_____');
  }
  function renderFlash() {
    if (!fc) { renderQuizIntro(); return; }
    if (fc.done >= fc.total) { renderFlashDone(); return; }
    if (!fc.queue.length) { fc.done = fc.total; renderFlashDone(); return; }
    var id = fc.queue[0], w = FULL[id];
    if (!w) { fc.queue.shift(); renderFlash(); return; }
    if (!fc.flipped) {
      var col = w.collocations[hashStr(id + 'hint') % w.collocations.length];
      var masked = maskPhrase(col.phrase, w.word);
      var hintKo = masked.indexOf('_____') >= 0 ? '' : ' (' + col.ko + ')';
      view.innerHTML =
        '<section class="page">' +
        '<div class="qtop"><span class="qstage">짝꿍 표현 플래시카드</span><span class="qcount">남은 카드 ' + fc.queue.length + ' / ' + fc.total + '</span><button class="qquit" data-act="quiz-quit">그만하기</button></div>' +
        '<div class="qprog"><i style="width:' + Math.round((fc.known / fc.total) * 100) + '%"></i></div>' +
        '<div class="card flashcard" data-act="fc-flip">' +
        '<div class="flash-top">앞면 · 이 콜로케이션 힌트가 떠오르는 단어는?</div>' +
        '<div class="qart">' + artSvg(w, '핵심 이미지 그림') + '</div>' +
        '<div class="fc-hint"><span class="fc-hlabel">짝꿍 표현 힌트</span><b>' + esc(masked) + '</b><span class="fc-hko">' + esc(hintKo) + '</span></div>' +
        '<button class="btn primary big" data-act="fc-flip">탭해서 카드 뒤집기</button>' +
        '</div>' +
        '</section>';
    } else {
      var colsHtml = w.collocations.map(function (c) { return '<li><b>' + esc(c.phrase) + '</b> — ' + esc(c.ko) + '</li>'; }).join('');
      view.innerHTML =
        '<section class="page">' +
        '<div class="qtop"><span class="qstage">짝꿍 표현 플래시카드</span><span class="qcount">남은 카드 ' + fc.queue.length + ' / ' + fc.total + '</span><button class="qquit" data-act="quiz-quit">그만하기</button></div>' +
        '<div class="qprog"><i style="width:' + Math.round((fc.known / fc.total) * 100) + '%"></i></div>' +
        '<div class="card flashcard back">' +
        '<div class="flash-top">뒷면 · 정답</div>' +
        '<div class="fc-word"><h2>' + esc(w.word) + '</h2><button class="speak" data-act="say" data-text="' + esc(w.word) + '">🔊</button></div>' +
        '<div class="hero-ipa">' + esc(w.ipa) + '</div>' +
        '<div class="fc-core"><b>' + esc(w.coreTitle) + '</b> — ' + esc(w.coreDesc) + '</div>' +
        '<div class="fc-mean">' + esc(w.meanings[0].ko) + '</div>' +
        '<ul class="fc-cols">' + colsHtml + '</ul>' +
        '<div class="fc-btns">' +
        '<button class="btn again" data-act="fc-again">아직 헷갈려요 · 다시 줄 서기</button>' +
        '<button class="btn know" data-act="fc-know">알아요 ✓</button>' +
        '</div>' +
        '</div>' +
        '</section>';
    }
  }
  function flashNext(known) {
    if (!fc || !fc.queue.length) return;
    var id = fc.queue.shift();
    fc.flipped = false;
    if (known) { fc.known++; mark(id, true, true); }
    else {
      mark(id, false, true); fc.again++; if (fc.againIds.indexOf(id) < 0) fc.againIds.push(id);
      var pos = Math.min(2, fc.queue.length);
      fc.queue.splice(pos, 0, id);
    }
    if (!fc.queue.length) { fc.done = fc.total; renderFlashDone(); }
    else renderFlash();
    window.scrollTo(0, 0);
  }
  function renderFlashDone() {
    var rows = fc.deck.map(function (id) {
      var w = FULL[id] || byId[id]; var before = fc.masteryBefore[id] == null ? 0 : fc.masteryBefore[id]; var after = masteryOf(id);
      var arrow = after > before ? '<span class="mdelta up">▲</span>' : (after < before ? '<span class="mdelta down">▼</span>' : '<span class="mdelta same">–</span>');
      return '<div class="mresrow"><b>' + esc(w.word) + '</b><span class="mresmean">' + esc(w.coreTitle) + '</span><span class="mresm">' + MNAMES[before] + ' → ' + MNAMES[after] + ' ' + arrow + '</span></div>';
    }).join('');
    view.innerHTML =
      '<section class="page">' +
      '<div class="card qresult">' +
      '<span class="qbadge">플래시카드 완료</span>' +
      '<div class="qscore">' + fc.known + ' <small>/ ' + fc.total + '</small></div>' +
      '<p class="qmsg">‘알아요’로 넘긴 카드 ' + fc.known + '장 · ‘아직 헷갈려요’로 다시 본 횟수 ' + fc.again + '번</p>' +
      '<div class="mres">' + rows + '</div>' +
      '<div class="qbtns">' +
      (fc.againIds.length ? '<button class="btn primary big" data-act="fc-retry-again">헷갈린 카드 ' + fc.againIds.length + '장만 다시</button>' : '') +
      '<button class="btn' + (fc.againIds.length ? '' : ' primary') + ' big" data-act="fc-repeat">한 바퀴 더 반복하기</button>' +
      '<button class="btn big" data-act="quiz-new">다른 모드 고르기</button>' +
      '</div>' +
      '</div>' +
      '</section>';
  }

  /* ── 짝꿍 표현 스피드 매칭 ── */
  function startMatch(ids) {
    var pool = shuffle(ids.slice());
    var picks = [], usedKo = {}, usedPhrase = {};
    for (var i = 0; i < pool.length && picks.length < 4; i++) {
      var id = pool[i], w = FULL[id]; if (!w) continue;
      var ci = hashStr(id + 'match') % w.collocations.length;
      var tries = 0, c = null;
      while (tries < 4) {
        c = w.collocations[(ci + tries) % w.collocations.length];
        if (!usedKo[c.ko] && !usedPhrase[c.phrase]) break;
        tries++;
      }
      if (usedKo[c.ko] || usedPhrase[c.phrase]) continue;
      usedKo[c.ko] = 1; usedPhrase[c.phrase] = 1;
      picks.push({ id: id, word: w.word, phrase: c.phrase, ko: c.ko });
    }
    if (picks.length < 4) {
      for (var j = 0; j < pool.length && picks.length < 4; j++) {
        var id2 = pool[j]; if (!id2 || picks.some(function (p) { return p.id === id2; })) continue;
        var w2 = FULL[id2]; if (!w2) continue;
        var c2 = w2.collocations[hashStr(id2 + 'match') % w2.collocations.length];
        picks.push({ id: id2, word: w2.word, phrase: c2.phrase, ko: c2.ko });
      }
    }
    match = { picks: picks, left: shuffle(picks.map(function (p, i) { return i; })), right: shuffle(picks.map(function (p, i) { return i; })), selLeft: null, matched: {}, wrong: 0, startAt: Date.now(), endAt: 0, done: false, round: 1, masteryBefore: {} };
    picks.forEach(function (p) { match.masteryBefore[p.id] = masteryOf(p.id); });
  }
  function fmtTime(ms) { var s = Math.max(0, Math.floor(ms / 1000)); return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); }
  function renderMatch() {
    if (!match) { renderQuizIntro(); return; }
    if (match.done) { renderMatchDone(); return; }
    var pairs = match.picks;
    var matchedCount = Object.keys(match.matched).length;
    var leftHtml = match.left.map(function (pi, slot) {
      var p = pairs[pi], done = !!match.matched[pi];
      return '<button class="mtile left' + (done ? ' done' : '') + (match.selLeft === pi ? ' sel' : '') + '" data-act="m-left" data-i="' + pi + '"' + (done ? ' disabled' : '') + '>' + esc(p.phrase) + '</button>';
    }).join('');
    var rightHtml = match.right.map(function (pi) {
      var p = pairs[pi], done = !!match.matched[pi];
      return '<button class="mtile right' + (done ? ' done' : '') + '" data-act="m-right" data-i="' + pi + '"' + (done ? ' disabled' : '') + '>' + esc(p.ko) + '</button>';
    }).join('');
    view.innerHTML =
      '<section class="page">' +
      '<div class="qtop"><span class="qstage">짝꿍 표현 스피드 매칭</span><span class="qcount">맞힌 짝 ' + matchedCount + ' / ' + pairs.length + ' · <span id="matchTimer">' + fmtTime(Date.now() - match.startAt) + '</span></span></div>' +
      '<div class="qprog"><i style="width:' + Math.round((matchedCount / pairs.length) * 100) + '%"></i></div>' +
      '<p class="hint">왼쪽의 <b>짝꿍 표현</b>을 누르고, 오른쪽에서 맞는 <b>뜻</b>을 누르세요. 틀린 횟수: ' + match.wrong + '</p>' +
      '<div class="matchgrid">' +
      '<div class="mcol"><div class="mhead">짝꿍 표현</div>' + leftHtml + '</div>' +
      '<div class="mcol"><div class="mhead">뜻</div>' + rightHtml + '</div>' +
      '</div>' +
      '<button class="btn" data-act="match-quit">그만하기</button>' +
      '</section>';
    if (matchTimer) clearInterval(matchTimer);
    matchTimer = setInterval(function () {
      var el = $('matchTimer');
      if (!el || !match || match.done) { stopMatchTimer(); return; }
      el.textContent = fmtTime(Date.now() - match.startAt);
    }, 250);
  }
  function matchPickLeft(i) {
    if (!match || match.done || match.matched[i]) return;
    match.selLeft = i; renderMatch();
  }
  function matchPickRight(j) {
    if (!match || match.done || match.matched[j]) return;
    if (match.selLeft == null) { toast('먼저 왼쪽의 짝꿍 표현을 눌러 주세요.'); return; }
    if (match.selLeft === j) {
      match.matched[j] = true;
      mark(match.picks[j].id, true, true);
      match.selLeft = null;
      if (Object.keys(match.matched).length === match.picks.length) {
        match.done = true; match.endAt = Date.now(); stopMatchTimer();
      }
      renderMatch();
    } else {
      match.wrong++; match.selLeft = null;
      toast('아쉬워요! 다시 짝을 찾아보세요.');
      renderMatch();
    }
  }
  function renderMatchDone() {
    var secs = Math.round((match.endAt - match.startAt) / 1000);
    var rows = match.picks.map(function (p) {
      var w = FULL[p.id] || byId[p.id]; var before = match.masteryBefore[p.id] == null ? 0 : match.masteryBefore[p.id]; var after = masteryOf(p.id);
      var arrow = after > before ? '<span class="mdelta up">▲</span>' : (after < before ? '<span class="mdelta down">▼</span>' : '<span class="mdelta same">–</span>');
      return '<div class="mresrow"><b>' + esc(w.word) + '</b><span class="mresmean">' + esc(p.phrase) + ' — ' + esc(p.ko) + '</span><span class="mresm">' + MNAMES[before] + ' → ' + MNAMES[after] + ' ' + arrow + '</span></div>';
    }).join('');
    view.innerHTML =
      '<section class="page">' +
      '<div class="card qresult">' +
      '<span class="qbadge">스피드 매칭 완료</span>' +
      '<div class="qscore">' + fmtTime(match.endAt - match.startAt) + '</div>' +
      '<p class="qmsg">4쌍 모두 맞혔어요! 틀린 횟수 ' + match.wrong + '번</p>' +
      '<div class="mres">' + rows + '</div>' +
      '<div class="qbtns">' +
      '<button class="btn primary big" data-act="match-again">한 판 더 하기</button>' +
      '<button class="btn big" data-act="quiz-new">다른 모드 고르기</button>' +
      '</div>' +
      '</div>' +
      '</section>';
  }

  /* ══════════ 4. 내 단어장 ══════════ */
  function renderMy() {
    var sel = state.selected;
    var mastered = sel.filter(function (id) { return masteryOf(id) >= 3; }).length;
    var rev = reviewPool().length;
    var sentIds = Object.keys(state.sentences).filter(function (id) { return byId[id] && String(state.sentences[id]).trim(); });
    var acc = state.stats.total ? Math.round((state.stats.correct / state.stats.total) * 100) + '%' : '–';
    var listHtml;
    if (!sel.length) {
      listHtml = '<div class="empty"><b>아직 담은 단어가 없어요</b>단어 고르기에서 마음에 드는 단어를 담아 보세요.<br><button class="btn primary" data-go="select">단어 고르러 가기</button></div>';
    } else {
      listHtml = '<div class="mylist">' + sel.map(function (id) {
        var w = byId[id]; var s = state.study[id]; var mst = masteryOf(id);
        var sent = state.sentences[id];
        return '<div class="myitem" data-cat="' + w.cat + '">' +
          '<button class="wcheck' + (mst >= 3 ? ' on' : '') + '" data-act="master-toggle" data-id="' + id + '" aria-pressed="' + (mst >= 3) + '" aria-label="' + esc(w.word) + ' 숙달 표시"><i>✓</i></button>' +
          '<div class="myinfo">' +
          '<div class="myword">' + esc(w.word) + ' ' + lvlBadge(w.level) + '<span class="wipa">' + esc(w.ipa) + '</span><span class="mchip m' + mst + '">' + MNAMES[mst] + '</span></div>' +
          '<div class="mymean">' + esc(w.ko) + '</div>' +
          (sent ? '<div class="mysent">“' + esc(sent) + '”</div>' : '') +
          '<div class="myquiz">' + (s && s.attempts ? '학습 ' + s.attempts + '회 · 맞힘 ' + s.correct + ' · 틀림 ' + s.wrong + (s.nextReviewAt && s.mastery < 3 && s.nextReviewAt <= Date.now() ? ' · 복습 때예요' : '') : '아직 학습 기록 없음') + '</div>' +
          '</div>' +
          '<button class="rm" data-act="remove" data-id="' + id + '">빼기</button>' +
          '</div>';
      }).join('') + '</div>';
    }
    var sentHtml;
    if (!sentIds.length) sentHtml = '<p class="hint">아직 쓴 문장이 없어요. ‘학습하기’에서 단어마다 나만의 문장을 써 보세요.</p>';
    else sentHtml = '<div class="sentlist">' + sentIds.map(function (id) {
      return '<div class="sentitem"><b>' + esc(byId[id].word) + '</b><span>' + esc(state.sentences[id]) + '</span></div>';
    }).join('') + '</div>';
    view.innerHTML =
      '<section class="page">' +
      '<div class="statgrid">' +
      '<div class="stat"><b>' + sel.length + '</b><span>담은 단어</span></div>' +
      '<div class="stat"><b>' + mastered + '</b><span>숙달 완료</span></div>' +
      '<div class="stat"><b>' + rev + '</b><span>복습 필요</span></div>' +
      '<div class="stat"><b>' + acc + '</b><span>퀴즈 정답률</span></div>' +
      '</div>' +
      '<h2 class="sectitle">내가 담은 단어</h2>' +
      listHtml +
      '<h2 class="sectitle">내가 쓴 문장</h2>' +
      sentHtml +
      '<div class="dangerzone"><button class="btn ghostdanger" data-act="reset-ask">학습 데이터 초기화</button></div>' +
      '</section>';
  }

  /* ══════════ 5. 교과서 사진 OCR ══════════ */
  var STOP = ('a an the is are was were be been being am do does did have has had will would can could should shall may might must to of in on at by for with from as and or but not no so if than then that this these those it its he she they we you i me him her them us my your his their our who whom whose which what when where why how there here up down out off over under again very too also just only some any all both each every other another such more most less many much few little one two three four five six seven eight nine ten first second third next last mr mrs ms dr etc yes yeah oh ah hi hello please thanks thank sorry well okay ok').split(' ');
  var IRREG_JS = {
    be: ['am', 'is', 'are', 'was', 'were', 'been', 'being'], go: ['goes', 'went', 'gone', 'going'],
    do: ['does', 'did', 'done', 'doing'], have: ['has', 'had', 'having'], make: ['made', 'makes', 'making'],
    take: ['took', 'taken', 'takes', 'taking'], come: ['came', 'comes', 'coming'], see: ['saw', 'seen', 'sees', 'seeing'],
    get: ['got', 'gotten', 'gets', 'getting'], give: ['gave', 'given', 'gives', 'giving'], know: ['knew', 'known', 'knows', 'knowing'],
    think: ['thought', 'thinks', 'thinking'], find: ['found', 'finds', 'finding'], tell: ['told', 'tells', 'telling'],
    become: ['became', 'becomes', 'becoming'], leave: ['left', 'leaves', 'leaving'], feel: ['felt', 'feels', 'feeling'],
    bring: ['brought', 'brings', 'bringing'], begin: ['began', 'begun', 'begins', 'beginning'], keep: ['kept', 'keeps', 'keeping'],
    hold: ['held', 'holds', 'holding'], write: ['wrote', 'written', 'writes', 'writing'], stand: ['stood', 'stands', 'standing'],
    hear: ['heard', 'hears', 'hearing'], let: ['lets', 'letting'], mean: ['meant', 'means', 'meaning'], set: ['sets', 'setting'],
    meet: ['met', 'meets', 'meeting'], pay: ['paid', 'pays', 'paying'], sit: ['sat', 'sits', 'sitting'], speak: ['spoke', 'spoken', 'speaks', 'speaking'],
    lead: ['led', 'leads', 'leading'], grow: ['grew', 'grown', 'grows', 'growing'], lose: ['lost', 'loses', 'losing'],
    fall: ['fell', 'fallen', 'falls', 'falling'], send: ['sent', 'sends', 'sending'], build: ['built', 'builds', 'building'],
    understand: ['understood', 'understands', 'understanding'], draw: ['drew', 'drawn', 'draws', 'drawing'], break: ['broke', 'broken', 'breaks', 'breaking'],
    spend: ['spent', 'spends', 'spending'], cut: ['cuts', 'cutting'], rise: ['rose', 'risen', 'rises', 'rising'],
    drive: ['drove', 'driven', 'drives', 'driving'], buy: ['bought', 'buys', 'buying'], wear: ['wore', 'worn', 'wears', 'wearing'],
    choose: ['chose', 'chosen', 'chooses', 'choosing'], throw: ['threw', 'thrown', 'throws', 'throwing'], catch: ['caught', 'catches', 'catching'],
    win: ['won', 'wins', 'winning'], forget: ['forgot', 'forgotten', 'forgets', 'forgetting'], sell: ['sold', 'sells', 'selling'],
    fight: ['fought', 'fights', 'fighting'], teach: ['taught', 'teaches', 'teaching'], eat: ['ate', 'eaten', 'eats', 'eating'],
    sing: ['sang', 'sung', 'sings', 'singing'], swim: ['swam', 'swum', 'swims', 'swimming'], ride: ['rode', 'ridden', 'rides', 'riding'],
    fly: ['flew', 'flown', 'flies', 'flying'], sleep: ['slept', 'sleeps', 'sleeping'], wake: ['woke', 'woken', 'wakes', 'waking'],
    ring: ['rang', 'rung', 'rings', 'ringing'], drink: ['drank', 'drunk', 'drinks', 'drinking'], run: ['ran', 'runs', 'running'],
    shake: ['shook', 'shaken', 'shakes', 'shaking'], shine: ['shone', 'shines', 'shining'], hide: ['hid', 'hidden', 'hides', 'hiding'],
    bite: ['bit', 'bitten', 'bites', 'biting'], blow: ['blew', 'blown', 'blows', 'blowing'], burn: ['burnt', 'burned', 'burns', 'burning'],
    deal: ['dealt', 'deals', 'dealing'], dig: ['dug', 'digs', 'digging'], feed: ['fed', 'feeds', 'feeding'], hang: ['hung', 'hangs', 'hanging'],
    hurt: ['hurts', 'hurting'], lay: ['laid', 'lays', 'laying'], lie: ['lay', 'lain', 'lies', 'lying'], light: ['lit', 'lights', 'lighting'],
    quit: ['quits', 'quitting'], seek: ['sought', 'seeks', 'seeking'], shoot: ['shot', 'shoots', 'shooting'], show: ['showed', 'shown', 'shows', 'showing'],
    shut: ['shuts', 'shutting'], sink: ['sank', 'sunk', 'sinks', 'sinking'], slide: ['slid', 'slides', 'sliding'], spread: ['spreads', 'spreading'],
    steal: ['stole', 'stolen', 'steals', 'stealing'], stick: ['stuck', 'sticks', 'sticking'], strike: ['struck', 'strikes', 'striking'],
    sweep: ['swept', 'sweeps', 'sweeping'], swing: ['swung', 'swings', 'swinging'], weep: ['wept', 'weeps', 'weeping'],
    beat: ['beats', 'beating', 'beaten'], overcome: ['overcame', 'overcome', 'overcomes', 'overcoming'], withdraw: ['withdrew', 'withdrawn', 'withdraws', 'withdrawing'],
    spread: ['spreads', 'spreading'], cost: ['costs', 'costing'], cost2: []
  };
  var FORM_TO_ID = null;
  function regForms(w) {
    var fs = {}, add = function (s) { if (s && s.length > 1) fs[s] = 1; };
    add(w);
    if (IRREG_JS[w]) IRREG_JS[w].forEach(add);
    add(w + 's'); add(w + 'es'); add(w + 'ed'); add(w + 'd'); add(w + 'ing');
    if (/e$/.test(w)) { add(w.slice(0, -1) + 'ing'); add(w + 'd'); }
    if (/y$/.test(w)) { add(w.slice(0, -1) + 'ies'); add(w.slice(0, -1) + 'ied'); add(w.slice(0, -1) + 'ier'); add(w.slice(0, -1) + 'iest'); }
    if (/fe$/.test(w)) add(w.slice(0, -2) + 'ves'); else if (/f$/.test(w)) add(w.slice(0, -1) + 'ves');
    if (w.length > 2 && !/[aeiouwxy]$/.test(w)) { add(w + w.charAt(w.length - 1) + 'ed'); add(w + w.charAt(w.length - 1) + 'ing'); add(w + w.charAt(w.length - 1) + 'er'); add(w + w.charAt(w.length - 1) + 'est'); }
    return Object.keys(fs);
  }
  function buildFormIndex() {
    FORM_TO_ID = {};
    META.words.forEach(function (m) {
      var w = m.id;
      regForms(w).forEach(function (f) { if (!byWord[f] && FORM_TO_ID[f] == null) FORM_TO_ID[f] = w; });
    });
  }
  function matchText(text) {
    if (!FORM_TO_ID) buildFormIndex();
    var toks = String(text || '').toLowerCase().match(/[a-z][a-z'\-]*/g) || [];
    var counts = {}, order = [];
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i];
      if (t.length <= 2) continue;
      if (STOP.indexOf(t) >= 0) continue;
      var id = byWord[t];
      if (!id && FORM_TO_ID[t]) id = FORM_TO_ID[t];
      if (!id || !byId[id]) continue;
      if (!counts[id]) { counts[id] = 0; order.push(id); }
      counts[id]++;
    }
    return order.map(function (id) { return { id: id, count: counts[id] }; }).sort(function (a, b) { return b.count - a.count || a.id.localeCompare(b.id); });
  }
  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.async = true;
      s.onload = function () { window.Tesseract ? resolve(window.Tesseract) : reject(new Error('Tesseract 로드 실패')); };
      s.onerror = function () { reject(new Error('OCR 라이브러리를 불러오지 못했어요')); };
      document.head.appendChild(s);
    });
  }
  function preprocessImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
          var scale = 1;
          if (w > 1600) scale = 1600 / w;
          else if (w < 700) scale = Math.min(2, 1000 / w);
          var cw = Math.round(w * scale), ch = Math.round(h * scale);
          var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
          var ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0, cw, ch);
          var im = ctx.getImageData(0, 0, cw, ch), d = im.data;
          var contrast = 1.55;
          for (var i = 0; i < d.length; i += 4) {
            var g = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            g = (g - 128) * contrast + 128;
            g = g < 0 ? 0 : (g > 255 ? 255 : g);
            d[i] = d[i + 1] = d[i + 2] = g;
          }
          ctx.putImageData(im, 0, 0);
          URL.revokeObjectURL(url);
          resolve({ canvas: cv, dataUrl: cv.toDataURL('image/png') });
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('이미지를 읽지 못했어요')); };
      img.src = url;
    });
  }
  function ocrSetStatus(html) { var el = $('ocrProg'); if (el) el.innerHTML = html; }
  function ocrRun() {
    if (!ocr || !ocr.files || !ocr.files.length) return;
    var files = ocr.files.slice(0, 10);
    ocr.busy = true; ocr.results = null;
    ocrSetStatus('<div class="ocrprogline"><span>사진을 준비하는 중…</span></div><div class="ocrbar"><i style="width:2%"></i></div>');
    loadTesseract().then(function (Tess) {
      var logger = function (m) {
        if (!ocr || ocr.cancel) return;
        var pct = Math.round((m.progress || 0) * 100);
        if (m.status === 'recognizing text') {
          ocrSetStatus('<div class="ocrprogline"><span>사진 ' + ocr.cur + '/' + files.length + ' 읽는 중 · ' + pct + '%</span></div><div class="ocrbar"><i style="width:' + pct + '%"></i></div>');
        } else if (m.status === 'loading language traineddata' || m.status === 'initializing api') {
          ocrSetStatus('<div class="ocrprogline"><span>처음 한 번만 인식 모델을 준비하는 중… (' + pct + '%)</span></div><div class="ocrbar"><i style="width:' + pct + '%"></i></div>');
        }
      };
      var workerP = (Tess.createWorker) ? Tess.createWorker('eng', 1, { logger: logger }) : Promise.resolve(null);
      return workerP.then(function (worker) {
        var texts = [], errors = 0, chain = Promise.resolve();
        files.forEach(function (file, idx) {
          chain = chain.then(function () {
            if (!ocr || ocr.cancel) return;
            ocr.cur = idx + 1;
            ocrSetStatus('<div class="ocrprogline"><span>사진 ' + (idx + 1) + '/' + files.length + ' 준비하는 중…</span></div><div class="ocrbar"><i style="width:' + Math.round((idx / files.length) * 100) + '%"></i></div>');
            return preprocessImage(file).then(function (res) {
              var rec = worker ? worker.recognize(res.dataUrl) : Tess.recognize(res.dataUrl, 'eng', { logger: logger });
              return rec.then(function (out) {
                var txt = (out && out.data && out.data.text) ? out.data.text : '';
                texts.push(txt);
                var ta = $('ocrText'); if (ta) ta.value = texts.join('\n').trim();
              });
            }).catch(function () {
              errors++;
            });
          });
        });
        return chain.then(function () {
          if (worker && worker.terminate) { try { worker.terminate(); } catch (e) { /* 무시 */ } }
          if (!ocr || ocr.cancel) return;
          ocr.busy = false;
          var joined = texts.join('\n').trim();
          var ta = $('ocrText'); if (ta) ta.value = joined;
          if (!joined) {
            ocrSetStatus('<div class="ocrprogline bad">' + (errors ? '사진을 읽지 못했어요. 흐리거나 기울어진 사진이면 다시 찍어 보거나, 아래 칸에 영어 지문을 직접 붙여넣어 주세요.' : '글자를 찾지 못했어요. 아래 칸에 영어 지문을 직접 붙여넣어도 단어를 찾아 드려요.') + '</div>');
          } else {
            ocrSetStatus('<div class="ocrprogline ok">✓ 사진 ' + (files.length - errors) + '/' + files.length + '장을 읽었어요. 필요하면 아래 인식 결과를 고친 뒤 다시 찾아보세요.' + (errors ? ' (실패 ' + errors + '장)' : '') + '</div>');
          }
          ocrMatchFromText(true);
        });
      });
    }).catch(function (err) {
      ocr.busy = false;
      ocrSetStatus('<div class="ocrprogline bad">' + esc(err && err.message ? err.message : 'OCR을 불러오지 못했어요') + ' — 인터넷 연결이 필요해요. 아래 칸에 영어 지문을 직접 붙여넣어도 단어를 찾아 드려요.</div>');
    });
  }
  function ocrMatchFromText(auto) {
    if (!ocr) return;
    var ta = $('ocrText');
    var text = ta ? ta.value : (ocr.text || '');
    ocr.text = text;
    ocr.results = matchText(text);
    ocr.checked = {};
    ocr.results.forEach(function (r) { ocr.checked[r.id] = true; });
    ocrRenderResults();
    var box = $('ocrResults'); if (box && auto) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function ocrRenderResults() {
    var box = $('ocrResults'); if (!box || !ocr) return;
    var res = ocr.results || [];
    if (!res.length) {
      box.innerHTML = '<div class="ocrresempty">영어 지문을 읽지 못했거나 이 앱의 필수 단어와 맞는 단어가 없어요. 인식된 텍스트를 확인하거나 영어 지문을 직접 붙여넣어 보세요.</div>';
      return;
    }
    var nSel = res.filter(function (r) { return ocr.checked[r.id]; }).length;
    var rows = res.map(function (r) {
      var m = byId[r.id]; var on = !!ocr.checked[r.id]; var inSel = state.selected.indexOf(r.id) >= 0;
      return '<label class="ocrrow' + (on ? ' on' : '') + '" data-cat="' + m.cat + '">' +
        '<input type="checkbox" data-act="ocr-check" data-id="' + r.id + '"' + (on ? ' checked' : '') + '>' +
        '<span class="ocrinfo"><span class="ocrword">' + esc(m.word) + '</span><span class="wipa">' + esc(m.ipa) + '</span>' +
        lvlBadge(m.level) + (inSel ? '<span class="insel">내 단어장 ✓</span>' : '') +
        '<span class="ocrcount">' + r.count + '회 등장</span>' +
        '<span class="ocrko">' + esc(m.coreTitle) + ' — ' + esc(m.ko) + '</span></span></label>';
    }).join('');
    box.innerHTML =
      '<div class="ocrreshead"><b>필수 단어 ' + res.length + '개 발견</b><div class="ocrselbtns"><button class="tool" data-act="ocr-all">전체 선택</button><button class="tool" data-act="ocr-none">전체 해제</button></div></div>' +
      '<div class="ocrstats">총 ' + res.reduce(function (a, r) { return a + r.count; }, 0) + '번 등장 · 기본으로 모두 선택되어 있어요</div>' +
      '<div class="ocrlist">' + rows + '</div>' +
      '<button class="btn primary big ocrcta" data-act="ocr-add"' + (nSel ? '' : ' disabled') + '>선택한 ' + nSel + '개 담고 바로 학습 →</button>';
  }
  function ocrOpen() {
    ocr = { files: [], results: null, checked: {}, busy: false, cancel: false, cur: 0, text: '', thumbs: [] };
    modalRoot.innerHTML =
      '<div class="modal-back ocrback" data-act="ocr-close-bg"><div class="ocrpanel" role="dialog" aria-modal="true" aria-labelledby="ocrTitle">' +
      '<div class="ocrhead"><h3 id="ocrTitle">📷 교과서 사진으로 단어 찾기</h3><button class="ocrx" data-act="ocr-close" aria-label="닫기">×</button></div>' +
      '<p class="ocrlead">영어 교과서 페이지를 사진으로 찍어 올리면, 이 앱의 <b>초·중등 필수 단어 ' + META.total.toLocaleString() + '개</b>와 맞는 단어만 찾아 담아 드려요. <b>사진은 외부 서버로 보내지 않고 이 기기 안에서만</b> 읽어요. 첫 실행 때 인식 모델을 내려받느라 몇 초 걸릴 수 있어요.</p>' +
      '<label class="ocrpick"><input id="ocrFiles" type="file" accept="image/*" multiple><span>📸 사진 선택 / 촬영 (최대 10장)</span></label>' +
      '<div class="ocrthumbs" id="ocrThumbs"></div>' +
      '<div class="ocrprog" id="ocrProg"></div>' +
      '<label class="ocrtextlabel" for="ocrText">인식 텍스트 직접 확인 / 붙여넣기</label>' +
      '<textarea id="ocrText" class="ocrtext" placeholder="사진을 올리면 인식된 영어 지문이 여기에 표시돼요. 직접 고치거나, 사진 없이 영어 지문을 그대로 붙여넣어도 바로 밑의 ‘이 텍스트로 단어 찾기’를 누르면 돼요."></textarea>' +
      '<div class="ocrtextbtns"><button class="btn" data-act="ocr-match">이 텍스트로 단어 찾기</button><button class="btn" data-act="ocr-clear">지우기</button></div>' +
      '<div class="ocrresults" id="ocrResults"><div class="ocrresempty">사진을 올리거나 영어 지문을 붙여넣고 ‘이 텍스트로 단어 찾기’를 누르면, 필수 단어를 찾아 보여 드려요.</div></div>' +
      '</div></div>';
    var inp = $('ocrFiles');
    if (inp) {
      inp.addEventListener('change', function () {
        if (!ocr) return;
        var files = Array.prototype.slice.call(inp.files || []).slice(0, 10);
        if (!files.length) return;
        ocr.files = files; ocr.results = null;
        var th = $('ocrThumbs');
        if (th) th.innerHTML = files.map(function (f) { return '<span class="ocrthumb">' + (files.indexOf(f) + 1) + '</span>'; }).join('') + '<span class="ocrthumbnote">' + files.length + '장 선택됨</span>';
        ocrRun();
      });
    }
  }
  function ocrClose() { if (ocr) { ocr.cancel = true; } ocr = null; modalRoot.innerHTML = ''; }

  /* ── 발음 듣기 ── */
  function speak(text) {
    try {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') { toast('이 브라우저에서는 발음 듣기를 쓸 수 없어요.'); return; }
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = 0.88; u.pitch = 1;
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      for (var i = 0; i < voices.length; i++) { if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('en-us') === 0) { u.voice = voices[i]; break; } }
      window.speechSynthesis.speak(u);
    } catch (e) { toast('발음 듣기를 재생할 수 없어요.'); }
  }

  /* ── 시작 액션 ── */
  function pickDeckIds() {
    if (state.selected.length) return state.selected.slice();
    var rev = reviewPool();
    if (rev.length) return rev;
    return shuffle(META.words.map(function (w) { return w.id; })).slice(0, 12);
  }
  function loadAndStart(ids, fn) {
    ensureWords(ids).then(function () { fn(); window.scrollTo(0, 0); }).catch(function () { toast('단어 데이터를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.'); });
  }

  /* ── 클릭 처리 ── */
  function onModalClick(e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'ocr-close') { ocrClose(); return; }
    if (act === 'ocr-close-bg' && e.target === el) { ocrClose(); return; }
    if (act === 'ocr-match') { ocrMatchFromText(false); return; }
    if (act === 'ocr-clear') { var ta = $('ocrText'); if (ta) ta.value = ''; ocrMatchFromText(false); return; }
    if (act === 'ocr-all') { if (ocr && ocr.results) { ocr.results.forEach(function (r) { ocr.checked[r.id] = true; }); ocrRenderResults(); } return; }
    if (act === 'ocr-none') { if (ocr && ocr.results) { ocr.results.forEach(function (r) { ocr.checked[r.id] = false; }); ocrRenderResults(); } return; }
    if (act === 'ocr-add') {
      if (!ocr || !ocr.results) return;
      var chosen = ocr.results.filter(function (r) { return ocr.checked[r.id]; }).map(function (r) { return r.id; });
      if (!chosen.length) { toast('담을 단어를 하나 이상 골라 주세요.'); return; }
      var added = 0;
      chosen.forEach(function (id) { if (state.selected.indexOf(id) < 0) { state.selected.push(id); added++; } });
      save(); renderTopbar(); renderTabbar('select');
      var first = chosen[0]; ocrClose();
      toast(added ? '필수 단어 ' + added + '개를 담았어요. 바로 학습을 시작할게요!' : '이미 담겨 있는 단어 ' + chosen.length + '개로 학습을 시작할게요!');
      go('#/learn/' + first);
      return;
    }
  }
  function onModalChange(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    if (t.getAttribute('data-act') === 'ocr-check' && ocr) {
      var id = t.getAttribute('data-id');
      ocr.checked[id] = !!t.checked;
      ocrRenderResults();
    }
  }
  function onClick(e) {
    if (e.target && e.target.classList && e.target.classList.contains('modal-back')) { if (ocr) ocrClose(); else closeModal(); return; }
    var el = e.target && e.target.closest ? e.target.closest('[data-act],[data-go],[data-node]') : null;
    if (!el) return;
    if (modalRoot.contains(el)) { onModalClick(e); return; }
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
      case 'f-cat': ui.cat = el.getAttribute('data-v'); ui.shown = 50; route(); break;
      case 'f-level': ui.level = el.getAttribute('data-v'); ui.shown = 50; route(); break;
      case 'f-status': ui.status = el.getAttribute('data-v'); ui.shown = 50; route(); break;
      case 'reset-filters': ui.cat = 'all'; ui.level = 'all'; ui.status = 'all'; ui.q = ''; ui.shown = 50; route(); break;
      case 'clear-q': ui.q = ''; ui.shown = 50; route(); break;
      case 'more': ui.shown += 50; renderSelectList(); break;
      case 'recommend':
        var added = 0;
        RECOMMEND.forEach(function (rid) { if (byId[rid] && state.selected.indexOf(rid) < 0) { state.selected.push(rid); added++; } });
        save(); renderTopbar(); renderTabbar('select'); updateSelectDynamic();
        toast(added ? '추천 단어 ' + added + '개를 담았어요. [학습하기]에서 시작해 보세요.' : '추천 단어가 이미 내 단어장에 있어요.');
        break;
      case 'clear-sel':
        if (!state.selected.length) { toast('선택한 단어가 없어요.'); break; }
        state.selected = []; save(); renderTopbar(); renderTabbar('select'); updateSelectDynamic();
        toast('선택을 모두 비웠어요.');
        break;
      case 'result-all':
        var cur = filteredWords();
        if (!cur.length) break;
        var allOn = cur.every(function (w) { return state.selected.indexOf(w.id) >= 0; });
        if (allOn) {
          var rm = {}; cur.forEach(function (w) { rm[w.id] = 1; });
          state.selected = state.selected.filter(function (x) { return !rm[x]; });
        } else {
          cur.forEach(function (w) { if (state.selected.indexOf(w.id) < 0) state.selected.push(w.id); });
        }
        save(); renderTopbar(); renderTabbar('select'); updateSelectDynamic();
        toast(allOn ? '현재 결과 ' + cur.length + '개를 모두 뺐어요.' : '현재 결과 ' + cur.length + '개를 모두 담았어요.');
        break;
      case 'toggle':
        var on = toggleSelect(id);
        renderTopbar(); renderTabbar('select'); updateSelectDynamic();
        toast((on ? '내 단어장에 담았어요: ' : '내 단어장에서 뺐어요: ') + (byId[id] ? byId[id].word : id));
        break;
      case 'open': go('#/learn/' + id); break;
      case 'ocr-open': ocrOpen(); break;
      case 'start-learn':
        if (!state.selected.length) { toast('먼저 학습할 단어를 골라 주세요. 단어 옆 ○를 누르거나 ‘추천 10개 담기’를 눌러 보세요.'); break; }
        go('#/learn'); break;
      case 'recommend-start':
        RECOMMEND.forEach(function (rid) { if (byId[rid] && state.selected.indexOf(rid) < 0) state.selected.push(rid); });
        save(); go('#/learn'); break;
      case 'go-select': go('#/select'); break;
      case 'retry-learn': route(); break;
      case 'add-preview':
        if (state.selected.indexOf(id) < 0) { state.selected.push(id); save(); toast('내 단어장에 담았어요: ' + byId[id].word); go('#/learn/' + id); }
        break;
      case 'speak-word': speak(el.getAttribute('data-word')); break;
      case 'say': speak(el.getAttribute('data-text')); break;
      case 'prev': if (view._prevId) go('#/learn/' + view._prevId); break;
      case 'next': if (view._nextId) go('#/learn/' + view._nextId); break;
      case 'master':
        var mOn = toggleMaster(id);
        el.classList.toggle('on', mOn);
        el.textContent = mOn ? '외웠어요 ✓' : '외웠어요';
        renderTopbar(); toast(mOn ? '숙달 완료로 표시했어요 ✓' : '숙달 표시를 풀었어요.');
        break;
      case 'net-pick': selectNetNode(parseInt(el.getAttribute('data-i'), 10)); break;
      case 'net-open':
        if (state.selected.indexOf(id) < 0) { state.selected.push(id); save(); renderTopbar(); renderTabbar('learn'); }
        go('#/learn/' + id);
        break;
      /* 반복 연습 */
      case 'mode-3stage': {
        var ids3 = quizIds3Stage(state.selected, 6);
        if (!ids3.length) { toast('먼저 담은 단어가 있어야 해요.'); break; }
        loadAndStart(ids3, function () { resetQuizModes(); startQuiz(ids3, { mode: '3stage', basePool: state.selected.slice(), title: '내 단어장 3단계' }); renderQuiz(); });
        break;
      }
      case 'mode-wrong': {
        var wp = wrongPool(); if (!wp.length) { toast('틀린 단어가 없어요.'); break; }
        var idsW = quizIds3Stage(wp, 6);
        loadAndStart(idsW, function () { resetQuizModes(); startQuiz(idsW, { mode: 'wrong', basePool: wp, title: '틀린 단어 집중 반복' }); renderQuiz(); });
        break;
      }
      case 'mode-flash': {
        var deck = state.selected.length ? shuffle(state.selected).slice(0, 20) : pickDeckIds();
        loadAndStart(deck, function () { resetQuizModes(); startFlash(deck); renderQuiz(); });
        break;
      }
      case 'mode-match': {
        var deckM = pickDeckIds();
        loadAndStart(deckM, function () { resetQuizModes(); startMatch(deckM); renderQuiz(); });
        break;
      }
      case 'answer': answerQuiz(parseInt(el.getAttribute('data-i'), 10)); break;
      case 'qnext': nextQuiz(); break;
      case 'quiz-retry-wrong':
        if (quiz && quiz.wrongIds.length) {
          var idsR = quiz.wrongIds.slice();
          loadAndStart(idsR, function () {
            var mode = quiz.mode, base = quiz.basePool;
            startQuiz(idsR, { mode: mode, basePool: base, round: (quiz.round || 1) + 1, title: quiz.title });
            renderQuiz();
          });
        }
        break;
      case 'quiz-repeat':
        if (quiz) {
          var idsRep = (quiz.mode === 'wrong' ? quiz.basePool.slice() : quiz.basePool.slice());
          var idsPick = quizIds3Stage(idsRep, 6);
          loadAndStart(idsPick, function () {
            startQuiz(idsPick, { mode: quiz.mode, basePool: idsRep, round: (quiz.round || 1) + 1, title: quiz.title });
            renderQuiz();
          });
        }
        break;
      case 'quiz-new': resetQuizModes(); renderQuiz(); break;
      case 'quiz-quit': resetQuizModes(); renderQuiz(); window.scrollTo(0, 0); break;
      case 'fc-flip': if (fc && fc.queue.length) { fc.flipped = !fc.flipped; renderFlash(); } break;
      case 'fc-know': flashNext(true); break;
      case 'fc-again': flashNext(false); break;
      case 'fc-retry-again':
        if (fc && fc.againIds.length) { var again = fc.againIds.slice(); startFlash(again); renderFlash(); }
        break;
      case 'fc-repeat':
        if (fc && fc.keeps.length) { var keeps = fc.keeps.slice(); startFlash(keeps); renderFlash(); }
        break;
      case 'm-left': matchPickLeft(parseInt(el.getAttribute('data-i'), 10)); break;
      case 'm-right': matchPickRight(parseInt(el.getAttribute('data-i'), 10)); break;
      case 'match-quit': resetQuizModes(); renderQuiz(); break;
      case 'match-again': {
        var dm = pickDeckIds();
        loadAndStart(dm, function () { resetQuizModes(); startMatch(dm); renderQuiz(); });
        break;
      }
      /* 내 단어장 */
      case 'master-toggle':
        var t = toggleMaster(id);
        renderTopbar(); renderMy();
        toast(t ? byId[id].word + ' — 숙달 완료로 표시했어요 ✓' : byId[id].word + ' — 숙달 표시를 풀었어요.');
        break;
      case 'remove':
        toggleSelect(id);
        renderTopbar(); renderTabbar('my'); renderMy();
        toast(byId[id].word + ' 을(를) 내 단어장에서 뺐어요.');
        break;
      case 'reset-ask':
        openModal('<div class="modal-back"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mtitle"><h3 id="mtitle">학습 데이터를 초기화할까요?</h3><p>담은 단어, 학습 상태(숙달도·복습 일정), 내가 쓴 문장, 퀴즈 기록이 모두 지워져요. 이 기기에서만 저장된 내용이라 되돌릴 수 없어요.</p><div class="mbtns"><button class="btn" data-act="modal-cancel">취소</button><button class="btn danger" data-act="modal-ok">초기화</button></div></div></div>');
        break;
      case 'modal-cancel': closeModal(); break;
      case 'modal-ok':
        state = defaults(); resetQuizModes(); save(); closeModal();
        renderTopbar(); renderTabbar(current.tab); renderMy();
        toast('학습 데이터를 초기화했어요.');
        break;
    }
  }
  function openModal(html) { modalRoot.innerHTML = html; }
  function closeModal() { modalRoot.innerHTML = ''; }

  function onInput(e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'q') { ui.q = t.value; ui.shown = 50; updateSelectDynamic(); return; }
    if (t.id === 'mysent' && learnCur) {
      clearTimeout(sentTimer);
      var id = learnCur.id, val = t.value;
      sentTimer = setTimeout(function () { saveSentence(id, val, false); }, 400);
    }
    if (t.id === 'ocrText' && ocr) { ocr.text = t.value; }
  }
  function onKey(e) { if (e.key === 'Enter' && e.target && e.target.id === 'q') { e.preventDefault(); e.target.blur(); } }
  document.addEventListener('click', onClick);
  document.addEventListener('change', onModalChange);
  document.addEventListener('input', onInput);
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', route);

  /* ── 부팅 ── */
  function showBootError(msg) {
    view.innerHTML = '<section class="page"><div class="empty"><b>단어 데이터를 불러오지 못했어요</b>' + esc(msg || '') + '<br><button class="btn primary" data-act="boot-retry">다시 시도</button></div></section>';
  }
  function boot() {
    fetch('data/index.json', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (idx) {
      META = idx;
      CATS = idx.cats || []; catById = {};
      CATS.forEach(function (c) { catById[c.id] = c; });
      byId = {}; byWord = {};
      META.words.forEach(function (m) {
        byId[m.id] = m; byWord[String(m.word).toLowerCase()] = m.id;
        // 단어 id와 다른 표제어가 있으면 함께 등록
        if (String(m.id).toLowerCase() !== String(m.word).toLowerCase()) byWord[String(m.id).toLowerCase()] = m.id;
      });
      state = loadState();
      booted = true;
      route();
      if ('serviceWorker' in navigator && location.protocol === 'https:') {
        window.addEventListener('load', function () { navigator.serviceWorker.register('./sw.js').catch(function () { /* 오프라인 캐시가 없어도 앱은 그대로 동작 */ }); });
      }
    }).catch(function (e) { showBootError(e && e.message ? e.message : ''); });
  }
  var booted = false;
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-act="boot-retry"]') : null;
    if (el) { boot(); }
  });
  boot();
})();
