/*!
 * 용돈 미션 (웹 · PWA) — 「용돈 미션」 안드로이드 앱 v1.3 과 같은 화면·기능
 * 데이터는 구글 시트 H·Y 용돈 현황판, 통신은 Apps Script 웹앱(…/exec).
 */
(function () {
  'use strict';

  // ── 설정값 ────────────────────────────────────────────────────
  var DEFAULT_URL = 'https://script.google.com/macros/s/AKfycbwkcn0pG8d0OYm1dz6ALkvdlvswatijq3yDbaskYbdvAuMooMDwf_2u9p_dwRSHR4_zCA/exec';
  var PASSWORD = '어벤저스';
  var DAY_LABELS = ['토', '일', '월', '화', '수', '목', '금'];
  var APP_NAME = '용돈 미션';
  var APP_VERSION = '1.0';
  var MAX_NAME = 40;
  var MAX_AMOUNT = 100000;
  var MAX_MISSIONS = 30;

  var KEY = { role: 'allowance.role', auth: 'allowance.auth', url: 'allowance.url' };

  // ── 작은 상태 저장소 ─────────────────────────────────────────
  function store(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) { /* 시크릿 창 등 저장이 막힌 경우 */ }
  }
  function load(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  // ── 화면 상태 ────────────────────────────────────────────────
  var S = {
    view: 'gate',
    role: null,              // 'H' | 'Y' | 'parent' | null
    parentUnlocked: false,   // 이번에 연 뒤 부모 비밀번호를 통과했는지(저장 안 함)
    settingsUnlocked: false, // 아이 화면에서 설정을 연 상태(저장 안 함)
    state: null,             // 아이 화면의 이번 주 상태
    parent: null,            // { H: state, Y: state }
    loading: false,
    toggling: false,
    saving: false,
    error: null,
    parentError: null,
    connectionNote: null,
    detailChild: null,
    editChild: null,
    editRows: null,
    prevView: 'parent',
    pwVisible: false,
    toastTimer: 0,
    lastLoadAt: 0
  };

  // ── 도우미 ──────────────────────────────────────────────────
  function esc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function money(n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; }
  function compact(n) { return Number(n || 0).toLocaleString('ko-KR'); }
  function childColor(child) { return child === 'Y' ? 'var(--child-y)' : 'var(--child-h)'; }
  function dayLabel(i) { return DAY_LABELS[((i % 7) + 7) % 7]; }

  // ── 주간 리셋 일시 (매주 토요일 14:00, 한국 시간 기준) ───────────
  var KST_MS = 9 * 3600 * 1000;
  var WEEK_MS = 7 * 24 * 3600 * 1000;
  var RESET_DOW = ['일', '월', '화', '수', '목', '금', '토'];
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  // 토요일 14:00 전이면 오늘 14:00, 그 뒤(토요일 14:00 이후~금요일)면 다가오는 토요일 14:00
  function resetTimes(nowMs) {
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var k = new Date(now + KST_MS);
    var daysSinceSat = (k.getUTCDay() + 1) % 7;
    var thisSat14 = Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate(), 14, 0, 0) -
      KST_MS - daysSinceSat * 24 * 3600 * 1000;
    var next = thisSat14 > now ? thisSat14 : thisSat14 + WEEK_MS;
    return { prev: next - WEEK_MS, next: next };
  }
  function resetLabel(ms, nowMs) {
    var d = new Date(ms + KST_MS);
    var now = new Date((typeof nowMs === 'number' ? nowMs : Date.now()) + KST_MS);
    var sameDay = d.getUTCFullYear() === now.getUTCFullYear() &&
      d.getUTCMonth() === now.getUTCMonth() && d.getUTCDate() === now.getUTCDate();
    var time = pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
    if (sameDay) return '오늘 ' + time;
    return (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '(' + RESET_DOW[d.getUTCDay()] + ') ' + time;
  }
  function resetBanner(nowMs) {
    var t = resetTimes(nowMs);
    return '' +
      '<div class="reset-banner" role="note">' +
        '<span class="reset-ico" aria-hidden="true">🔄</span>' +
        '<span class="reset-line">매주 토요일 14:00 리셋 · 다음 <b>' + esc(resetLabel(t.next, nowMs)) + '</b></span>' +
      '</div>';
  }
  function normPw(v) {
    return String(v == null ? '' : v).normalize('NFC').replace(/\u200B/g, '').replace(/\s/g, '');
  }
  function pwMatches(v) { return normPw(v) === normPw(PASSWORD); }
  function apiUrl() { return load(KEY.url) || DEFAULT_URL; }
  function normalizeUrl(raw) {
    var s = String(raw || '').trim().replace(/^["'<>]+|["'<>]+$/g, '').replace(/[\n\r\t]/g, '').trim();
    if (!s) return null;
    if (/^http:\/\//i.test(s) && /script\.google/i.test(s)) s = 'https://' + s.substring(7);
    if (!/^https?:\/\//i.test(s)) {
      if (s.indexOf('://') >= 0) return null;
      s = 'https://' + s;
    }
    if (s.length < 20) return null;
    return s;
  }

  // ── 서버(Apps Script)와 이야기하기 ───────────────────────────
  // POST 본문은 text/plain + JSON. (브라우저가 preflight 없이 보내는 형식)
  function api(payload) {
    var url = apiUrl();
    var body = JSON.stringify(payload);
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: body,
      redirect: 'follow',
      cache: 'no-store'
    }).then(function (res) {
      return res.text().then(function (text) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return parseResponse(text);
      });
    }).catch(function () {
      // POST 가 막히는 환경이면 GET(querystring 의 payload)으로 한 번 더.
      var getUrl = url + (url.indexOf('?') >= 0 ? '&' : '?') +
        'payload=' + encodeURIComponent(body) + '&_=' + Date.now();
      return fetch(getUrl, { method: 'GET', cache: 'no-store' }).then(function (res) {
        return res.text().then(function (text) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return parseResponse(text);
        });
      }).catch(function () {
        return { ok: false, error: 'network', message: '연결에 실패했어요. 인터넷과 연결 주소를 확인해 주세요.' };
      });
    });
  }

  var ERROR_TEXT = {
    unauthorized: '비밀번호가 맞지 않아요.',
    wrong_day: '오늘 요일 칸만 체크할 수 있어요.',
    bad_child: '아이를 H 또는 Y 로 골라 주세요.',
    bad_row: '미션 칸을 찾지 못했어요.',
    bad_col: '요일 칸을 찾지 못했어요.',
    bad_missions: '미션 목록을 저장하지 못했어요. 이름과 단가를 확인해 주세요.',
    too_many_missions: '미션은 30개까지 넣을 수 있어요.',
    unknown_action: '서버가 새 기능을 모릅니다. Apps Script 를 새 버전으로 다시 배포해 주세요.',
    server_error: '서버에서 문제가 생겼어요. 잠시 뒤 다시 해 보세요.'
  };

  function parseResponse(text) {
    var root;
    try { root = JSON.parse(text); } catch (e) {
      return { ok: false, error: 'bad_response', message: '서버 응답을 읽지 못했습니다. 연결 주소를 확인해 주세요.' };
    }
    if (!root || typeof root !== 'object') {
      return { ok: false, error: 'bad_response', message: '서버 응답 형식이 올바르지 않습니다.' };
    }
    if (root.ok === false) {
      var code = root.error || 'unknown';
      return {
        ok: false,
        error: code,
        message: root.message || ERROR_TEXT[code] || '연결에 문제가 생겼어요. 잠시 뒤 다시 해 보세요.'
      };
    }
    if (root.children && typeof root.children === 'object' && !Array.isArray(root.children)) {
      var h = parseState(root.children.H);
      var y = parseState(root.children.Y);
      if (!h || !y) {
        return { ok: false, error: 'bad_response', message: '두 아이 정보를 받지 못했어요. 연결 주소를 확인해 주세요.' };
      }
      return { ok: true, parent: { H: h, Y: y }, message: root.message || '' };
    }
    var st = parseState(root.state || root);
    if (!st) return { ok: false, error: 'bad_response', message: '서버 응답을 읽지 못했습니다.' };
    return { ok: true, state: st, message: root.message || '' };
  }

  function parseState(obj) {
    if (!obj || typeof obj !== 'object') return null;
    var missions = [];
    (obj.missions || []).forEach(function (m) {
      if (!m || typeof m.row !== 'number') return;
      var checks = [];
      for (var i = 0; i < 7; i++) checks.push(!!(m.checks && m.checks[i]));
      missions.push({
        row: m.row,
        type: m.type === 'special' ? 'special' : 'daily',
        name: String(m.name || ''),
        amount: Number(m.amount || 0) || 0,
        checks: checks
      });
    });
    var days = [];
    (obj.days || []).forEach(function (d) {
      if (!d || typeof d.index !== 'number') return;
      days.push({
        index: d.index,
        label: d.label || dayLabel(d.index),
        date: d.date || null,
        count: Number(d.count || 0) || 0,
        amount: Number(d.amount || 0) || 0
      });
    });
    var computed = missions.reduce(function (sum, m) {
      return sum + m.amount * m.checks.filter(Boolean).length;
    }, 0);
    var todayIndex = typeof obj.todayIndex === 'number' ? obj.todayIndex : 0;
    var allowed = typeof obj.allowedColumn === 'number' ? obj.allowedColumn : todayIndex;
    var protection = obj.protection || {};
    return {
      child: obj.child === 'Y' ? 'Y' : (obj.child === 'H' ? 'H' : 'H'),
      weekLabel: obj.weekLabel || '',
      weekStart: obj.weekStart || null,
      weekEnd: obj.weekEnd || null,
      total: typeof obj.total === 'number' ? obj.total : computed,
      sheetTotal: typeof obj.sheetTotal === 'number' ? obj.sheetTotal : null,
      todayIndex: todayIndex,
      todayDate: obj.todayDate || '',
      allowedColumn: allowed,
      serverTime: obj.serverTime || '',
      missions: missions,
      days: days.length ? days : null,
      openColumns: protection.open || [],
      lockedColumns: protection.locked || []
    };
  }

  // 화면을 먼저 바꾸고(낙관적) 서버 결과로 맞추기 위한 계산
  function recompute(st) {
    var days = [];
    for (var i = 0; i < 7; i++) {
      var count = 0;
      var amount = 0;
      st.missions.forEach(function (m) {
        if (m.checks[i]) { count++; amount += m.amount; }
      });
      days.push({
        index: i,
        label: st.days && st.days[i] ? st.days[i].label : dayLabel(i),
        date: st.days && st.days[i] ? st.days[i].date : null,
        count: count,
        amount: amount
      });
    }
    var total = st.missions.reduce(function (sum, m) {
      return sum + m.amount * m.checks.filter(Boolean).length;
    }, 0);
    return Object.assign({}, st, { total: total, days: days });
  }

  function withCheck(st, row, col, checked) {
    if (col < 0 || col > 6) return st;
    var missions = st.missions.map(function (m) {
      if (m.row !== row) return m;
      var checks = m.checks.slice();
      checks[col] = !!checked;
      return Object.assign({}, m, { checks: checks });
    });
    return recompute(Object.assign({}, st, { missions: missions }));
  }

  function daySummaries(st) {
    if (st.days && st.days.length === 7) return st.days.slice().sort(function (a, b) { return a.index - b.index; });
    return recompute(st).days;
  }

  function todayProgress(st) {
    var col = st.allowedColumn;
    if (col < 0 || col > 6) return { all: 0, done: 0 };
    var done = st.missions.filter(function (m) { return m.checks[col]; }).length;
    return { all: st.missions.length, done: done };
  }

  function dailyOf(st) { return st.missions.filter(function (m) { return m.type !== 'special'; }); }
  function specialOf(st) { return st.missions.filter(function (m) { return m.type === 'special'; }); }

  function stateFor(child) {
    if (S.role === 'parent') return S.parent ? S.parent[child] : null;
    return S.state && S.state.child === child ? S.state : null;
  }
  function setStateFor(child, st) {
    if (S.role === 'parent') {
      if (S.parent) S.parent[child] = st;
    } else {
      S.state = st;
    }
  }

  // ── 아이콘 ─────────────────────────────────────────────────
  var ICON = {
    gear: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.47.47 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9V6zm3 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>'
  };

  // ── 화면 그리기 ─────────────────────────────────────────────
  function render(mode) {
    var root = document.getElementById('app');
    var y = window.scrollY;
    var html;
    switch (S.view) {
      case 'roles': html = viewRoles(); break;
      case 'child': html = viewChild(); break;
      case 'parent': html = viewParent(); break;
      case 'parentLock': html = viewLock('parent'); break;
      case 'settingsLock': html = viewLock('settings'); break;
      case 'settings': html = viewSettings(); break;
      case 'detail': html = viewDetail(); break;
      case 'edit': html = viewEdit(); break;
      default: html = viewGate();
    }
    root.innerHTML = html;
    if (mode === 'top') {
      window.scrollTo(0, 0);
    } else {
      requestAnimationFrame(function () { window.scrollTo(0, y); });
    }
  }

  function toast(message) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(S.toastTimer);
    S.toastTimer = setTimeout(function () { el.hidden = true; }, 2800);
  }

  // ── 첫 진입: 가족 비밀번호 ───────────────────────────────────
  function viewGate() {
    return '' +
      '<div class="lock-screen">' +
        '<div class="emoji-lg">🪙</div>' +
        '<h1 class="screen-title">' + APP_NAME + '</h1>' +
        '<p class="screen-lead">이번 주 미션과 용돈을 한눈에</p>' +
        '<section class="card pw-card" style="margin-top:28px">' +
          '<p class="field-label">가족 비밀번호</p>' +
          '<input id="pw" class="input" type="' + (S.pwVisible ? 'text' : 'password') + '" ' +
            'placeholder="부모님이 알려 준 비밀번호" autocomplete="current-password" enterkeyhint="done" autocapitalize="none">' +
          '<p class="error-text" id="pw-error" hidden></p>' +
          '<button class="btn" data-act="unlock-gate" style="margin-top:14px">열기</button>' +
          '<button class="text-btn" data-act="toggle-pw" style="display:block;margin:2px auto 0">' +
            (S.pwVisible ? '글자 가리기' : '글자 보기') + '</button>' +
        '</section>' +
        '<p class="footnote">처음 한 번만 넣으면 돼요.<br>이 기기에서는 다음부터 묻지 않아요.</p>' +
      '</div>';
  }

  // ── 첫 진입: 역할 선택 ──────────────────────────────────────
  function viewRoles() {
    return '' +
      '<div class="center-screen padded">' +
        '<div class="emoji-xl">🪙</div>' +
        '<h1 class="screen-title">' + APP_NAME + '</h1>' +
        '<p class="screen-lead tight">누구로 볼까요?</p>' +
        '<div style="height:22px"></div>' +
        roleCard('H', 'H 용돈 현황판', 'h', 'H') +
        roleCard('Y', 'Y 용돈 현황판', 'y', 'Y') +
        roleCard('parent', 'H · Y 둘 다 보기 · 미션 편집', 'p', ICON.lock) +
        '<p class="footnote">처음 한 번만 고르면 됩니다.<br>이 기기에서는 고른 화면으로만 열려요.</p>' +
        '<p class="footnote">아이 화면은 자기 것만 보여요. 역할을 바꾸려면 브라우저 설정에서<br>' +
          '이 사이트의 데이터를 지우거나 시크릿 창으로 새로 여세요.</p>' +
      '</div>';
  }

  function roleCard(role, sub, cls, visual) {
    var accent = role === 'H' ? 'var(--child-h)' : (role === 'Y' ? 'var(--child-y)' : 'var(--ink)');
    var label = role === 'parent' ? '부모용' : role;
    return '' +
      '<button class="role-card ' + cls + '" data-act="pick-role" data-role="' + role + '">' +
        '<span class="ico" style="background:' + accent + '">' +
          (role === 'parent' ? visual : esc(visual)) +
        '</span>' +
        '<span class="txt">' +
          '<span class="t">' + label + '</span>' +
          '<span class="s">' + esc(sub) + '</span>' +
        '</span>' +
        '<span class="arrow" style="color:' + accent + '">→</span>' +
      '</button>';
  }

  // ── 잠금 화면(부모용 · 설정) ────────────────────────────────
  function viewLock(kind) {
    var parent = kind === 'parent';
    var title = parent ? '부모용' : '부모님 확인';
    var sub = parent ? 'H · Y 현황과 미션 편집' : '설정은 부모님만 열 수 있어요';
    var emoji = parent ? '👨‍👩‍👧' : '🔒';
    var hint = parent
      ? '부모님이 정한 비밀번호를 넣어 주세요.'
      : '부모님이 정한 비밀번호를 넣어 주세요.';
    return '' +
      '<div class="lock-screen">' +
        (parent ? '' : '<div class="back-row"><button class="icon-btn" data-act="lock-back" aria-label="뒤로">' + ICON.back + '</button></div>') +
        '<div class="emoji-lg">' + emoji + '</div>' +
        '<h1 class="screen-title">' + title + '</h1>' +
        '<p class="screen-lead">' + sub + '</p>' +
        '<section class="card pw-card" style="margin-top:28px">' +
          '<p class="field-label">비밀번호</p>' +
          '<input id="pw" class="input" type="' + (S.pwVisible ? 'text' : 'password') + '" ' +
            'placeholder="부모님이 알려 준 비밀번호" autocomplete="current-password" enterkeyhint="done" autocapitalize="none">' +
          '<p class="error-text" id="pw-error" hidden></p>' +
          '<button class="btn" data-act="unlock-' + kind + '" style="margin-top:14px">열기</button>' +
          '<button class="text-btn" data-act="toggle-pw" style="display:block;margin:2px auto 0">' +
            (S.pwVisible ? '글자 가리기' : '글자 보기') + '</button>' +
        '</section>' +
        '<p class="footnote">' + hint + '<br>이 비밀번호는 부모님만 알고 있어요.</p>' +
      '</div>';
  }

  // ── 아이 화면 ───────────────────────────────────────────────
  function viewChild() {
    var child = S.role === 'Y' ? 'Y' : 'H';
    var st = S.state;
    var body = '';
    if (!st && S.loading) {
      body = loadingCard('불러오는 중…');
    } else if (!st) {
      body = errorCard(S.error || '불러오지 못했어요.', 'retry-child', 'open-settings');
    } else {
      body = resetBanner() +
        summaryCard(st, 'retry-child', false) +
        overviewCard(st, false) +
        missionSection(st, child, false);
    }
    return '' +
      '<header class="topbar">' +
        '<span class="badge ' + child.toLowerCase() + '">' + child + '</span>' +
        '<div class="topbar-main">' +
          '<h1 class="topbar-title">' + APP_NAME + '</h1>' +
          '<div class="topbar-sub">' + child + ' · 토요일부터 금요일까지</div>' +
        '</div>' +
        '<button class="icon-btn" data-act="open-settings" aria-label="설정">' + ICON.gear + '</button>' +
      '</header>' +
      '<div class="body">' + body + '</div>';
  }

  function loadingCard(text) {
    return '<section class="card"><div class="loader"></div><p class="card-sub center" style="margin-top:12px">' +
      esc(text) + '</p></section>';
  }

  function errorCard(message, retryAct, settingsAct) {
    return '' +
      '<section class="card">' +
        '<h2 class="card-title">불러오지 못했어요</h2>' +
        '<p class="card-sub" style="line-height:1.55;margin-top:6px">' + esc(message) + '</p>' +
        '<div class="btn-row" style="margin-top:14px">' +
          '<button class="btn-outline" data-act="' + retryAct + '" style="height:40px">다시 시도</button>' +
          '<button class="btn-outline" data-act="' + settingsAct + '" style="height:40px">설정</button>' +
        '</div>' +
      '</section>';
  }

  function refreshButton(act, loading) {
    if (loading) return '<button class="icon-btn" aria-label="새로고침" disabled><span class="loader sm"></span></button>';
    return '<button class="icon-btn amber" data-act="' + act + '" aria-label="새로고침">' + ICON.refresh + '</button>';
  }

  function summaryCard(st, refreshAct, parentView) {
    var prog = todayProgress(st);
    var pct = prog.all === 0 ? 0 : Math.round(prog.done / prog.all * 100);
    var note = '';
    if (st.sheetTotal !== null && st.sheetTotal !== st.total) {
      note = '<p class="sum-note">시트에 적힌 합계는 ' + money(st.sheetTotal) + '이에요. 잠시 뒤 새로고침해 보세요.</p>';
    }
    return '' +
      '<section class="card">' +
        '<div class="sum-top">' +
          '<div style="flex:1;min-width:0">' +
            '<div class="sum-label">' + esc(st.weekLabel || '이번 주') + '</div>' +
            '<div class="sum-amount">' + money(st.total) + '</div>' +
            '<div class="sum-caption">이번 주 용돈</div>' +
          '</div>' +
          (refreshAct ? refreshButton(refreshAct, S.loading) : '') +
        '</div>' +
        '<div class="sum-progress-label"><span>오늘(' + dayLabel(st.todayIndex) + ') 체크</span>' +
          '<b>' + prog.done + ' / ' + prog.all + '</b></div>' +
        '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
        note +
      '</section>';
  }

  function overviewCard(st, anyDay) {
    var days = daySummaries(st);
    var sub = anyDay
      ? '요일별 완료 개수와 금액 · 부모 모드는 7일 모두 수정'
      : (st.lockedColumns && st.lockedColumns.length ? '요일별 완료 개수와 금액 · 지난 요일은 잠김' : '요일별 완료 개수와 금액');
    var cells = days.map(function (d) {
      var isToday = d.index === st.allowedColumn;
      var actionable = anyDay || d.index === st.allowedColumn;
      var locked = !anyDay && (st.lockedColumns || []).indexOf(d.index) >= 0;
      var cls = 'ovcell' + (isToday ? ' today' : (actionable ? ' actionable' : '')) + (d.count > 0 ? ' has' : '');
      return '<div class="' + cls + '">' +
        '<div class="d">' + esc(d.label) + '</div>' +
        '<div class="c">' + d.count + '</div>' +
        '<div class="a">' + (d.amount > 0 ? compact(d.amount) : '—') + '</div>' +
        '<div class="f">' + (isToday ? '오늘' : (locked ? '🔒' : '')) + '</div>' +
      '</div>';
    }).join('');
    return '' +
      '<section class="card flush">' +
        '<h2 class="card-title">이번 주 한눈에</h2>' +
        '<p class="card-sub">' + esc(sub) + '</p>' +
        '<div class="days" style="margin-top:10px">' + cells + '</div>' +
      '</section>';
  }

  function missionSection(st, child, anyDay) {
    var rightText = anyDay ? '부모 모드 · 7일 모두' : '오늘(' + dayLabel(st.allowedColumn >= 0 ? st.allowedColumn : st.todayIndex) + ')만 체크';
    var note = anyDay
      ? '토~금 7칸 모두 부모가 고칠 수 있어요(지난 요일 포함)'
      : '🔒 지난 요일·다음 요일은 볼 수만 있어요';
    var head = '';
    for (var i = 0; i < 7; i++) {
      var isToday = i === st.allowedColumn;
      head += '<div class="' + (isToday ? 'today' : '') + '">' +
        '<div class="d">' + dayLabel(i) + '</div>' +
        '<div class="f">' + (isToday ? '오늘' : (anyDay ? '수정' : '🔒')) + '</div>' +
      '</div>';
    }
    return '' +
      '<div class="group-head"><h2>미션</h2><span>' + esc(rightText) + '</span></div>' +
      '<p class="group-note" style="margin:0">' + esc(note) + '</p>' +
      '<div class="day-head">' + head + '</div>' +
      missionCard(st, child, anyDay, '매일 미션', dailyOf(st), '매일') +
      missionCard(st, child, anyDay, '특별 미션', specialOf(st), '특별');
  }

  function groupSubtitle(missions, label) {
    if (!missions.length) return label + ' 미션 없음';
    var amounts = [];
    missions.forEach(function (m) { if (amounts.indexOf(m.amount) < 0) amounts.push(m.amount); });
    if (amounts.length === 1) return missions.length + '개 · 하나에 ' + money(amounts[0]);
    var min = Math.min.apply(null, amounts);
    var max = Math.max.apply(null, amounts);
    return missions.length + '개 · ' + money(min) + ' ~ ' + money(max);
  }

  function missionCard(st, child, anyDay, title, missions, label) {
    var rows = missions.map(function (m) {
      var boxes = '';
      for (var col = 0; col < 7; col++) {
        var checked = !!m.checks[col];
        var isToday = col === st.allowedColumn;
        var enabled = !S.toggling && (anyDay || col === st.allowedColumn);
        var showLock = !anyDay && col !== st.allowedColumn;
        var cls = 'dbox' + (checked ? ' checked' : '') + (isToday ? ' today' : '') +
          (!checked && enabled && !isToday ? ' active' : '') + (S.toggling ? ' busy' : '');
        var inner = checked ? ICON.check : (showLock ? '<span class="lock">🔒</span>' : '－');
        boxes += '<button class="' + cls + '" data-act="toggle" data-child="' + child + '" data-row="' + m.row +
          '" data-col="' + col + '" data-any="' + (anyDay ? '1' : '0') + '"' +
          (enabled ? '' : ' disabled') +
          ' aria-label="' + esc(m.name) + ' ' + dayLabel(col) + '요일" aria-pressed="' + (checked ? 'true' : 'false') + '">' +
          inner + '</button>';
      }
      return '<div class="mrow">' +
        '<div class="mrow-top">' +
          '<span class="mrow-name">' + esc(m.name) + '</span>' +
          '<span class="mrow-amount">' + money(m.amount) + '</span>' +
        '</div>' +
        '<div class="mrow-days">' + boxes + '</div>' +
      '</div>';
    }).join('');
    return '<section class="mission-card">' +
      '<h3>' + esc(title) + '<small>' + esc(groupSubtitle(missions, label)) + '</small></h3>' +
      (missions.length ? '<div style="margin-top:4px">' + rows + '</div>' : '<p class="card-sub">아직 미션이 없어요.</p>') +
    '</section>';
  }

  // ── 부모용 화면 ─────────────────────────────────────────────
  function viewParent() {
    var body = '';
    if (!S.parent && S.loading) {
      body = loadingCard('두 아이 현황을 불러오는 중…');
    } else if (!S.parent) {
      body = errorCard(S.parentError || '두 아이 현황을 불러오지 못했어요.', 'retry-parent', 'open-settings');
    } else {
      body = resetBanner() +
        parentChildCard(S.parent.H) + parentChildCard(S.parent.Y) +
        '<p class="small muted center" style="margin:2px 4px 0">카드를 눌러 토~금 7칸을 직접 체크할 수 있어요(부모 모드).<br>' +
        '미션 편집은 구글 시트에 바로 저장되고, 아이 화면에도 곧바로 보여요.</p>';
    }
    return '' +
      '<header class="topbar">' +
        '<span class="badge emoji">👨‍👩‍👧</span>' +
        '<div class="topbar-main">' +
          '<h1 class="topbar-title">부모용</h1>' +
          '<div class="topbar-sub">H · Y 이번 주 현황 · 부모 모드(7일 수정)</div>' +
        '</div>' +
        refreshButton('retry-parent', S.loading) +
        '<button class="icon-btn" data-act="open-settings" aria-label="설정">' + ICON.gear + '</button>' +
      '</header>' +
      '<div class="body">' + body + '</div>';
  }

  function parentChildCard(st) {
    if (!st) return '';
    var prog = todayProgress(st);
    var pct = prog.all === 0 ? 0 : Math.round(prog.done / prog.all * 100);
    var color = childColor(st.child);
    var days = daySummaries(st).map(function (d) {
      var isToday = d.index === st.allowedColumn;
      return '<div class="pcell' + (isToday ? ' today' : '') + (d.count > 0 ? ' has' : '') + '">' +
        '<div class="d">' + esc(d.label) + '</div>' +
        '<div class="c">' + d.count + '</div>' +
        '<div class="a">' + (d.amount > 0 ? compact(d.amount) : '—') + '</div>' +
        '<div class="f">' + (isToday ? '오늘' : ' ') + '</div>' +
      '</div>';
    }).join('');
    return '' +
      '<section class="card tap" data-act="open-detail" data-child="' + st.child + '">' +
        '<div class="pcard-head">' +
          '<span class="badge sm ' + st.child.toLowerCase() + '">' + st.child + '</span>' +
          '<div style="flex:1;min-width:0">' +
            '<div class="small muted">' + esc(st.weekLabel || '이번 주') + '</div>' +
            '<div class="pcard-money">' + money(st.total) + '</div>' +
          '</div>' +
          '<span class="pcard-label">이번 주 용돈</span>' +
        '</div>' +
        '<div class="pcard-row"><span>오늘(' + dayLabel(st.todayIndex) + ') 완료</span><b>' + prog.done + ' / ' + prog.all + '</b></div>' +
        '<div class="progress"><i style="width:' + pct + '%;background:' + color + '"></i></div>' +
        '<div class="pcard-days">' + days + '</div>' +
        '<div class="pcard-actions">' +
          '<button class="btn-outline" data-act="open-detail" data-child="' + st.child + '">자세히 보기</button>' +
          '<button class="btn-outline amber" data-act="open-edit" data-child="' + st.child + '">' +
            '<span style="width:15px;height:15px;display:inline-block">' + ICON.edit + '</span>미션 편집</button>' +
        '</div>' +
      '</section>';
  }

  // ── 자세히 보기(부모 모드 · 7일 모두) ───────────────────────
  function viewDetail() {
    var child = S.detailChild || 'H';
    var st = S.parent ? S.parent[child] : null;
    if (!st) {
      S.view = 'parent';
      return viewParent();
    }
    return '' +
      '<header class="topbar tight">' +
        '<button class="icon-btn" data-act="detail-back" aria-label="뒤로">' + ICON.back + '</button>' +
        '<span class="badge sm ' + child.toLowerCase() + '">' + child + '</span>' +
        '<div class="topbar-main">' +
          '<h1 class="topbar-title" style="font-size:22px">' + child + ' 자세히</h1>' +
          '<div class="topbar-sub accent">부모 모드 · 토~금 7일 모두 수정</div>' +
        '</div>' +
        '<button class="text-btn" data-act="open-edit" data-child="' + child + '">미션 편집</button>' +
      '</header>' +
      '<div class="body">' +
        summaryCard(st, 'retry-parent', true) +
        overviewCard(st, true) +
        missionSection(st, child, true) +
        '<p class="small muted center" style="margin:2px 4px 0">부모 모드예요. 토~금 7칸 모두 누를 수 있고, 누르면 시트에 바로 저장돼요.<br>' +
        '지난 요일은 시트에서 잠겨 있어도 부모만 고칠 수 있어요.</p>' +
      '</div>';
  }

  // ── 설정 ───────────────────────────────────────────────────
  function viewSettings() {
    var isParent = S.role === 'parent';
    var roleText = isParent
      ? '부모용 화면 — H·Y 현황을 함께 보고 미션을 편집할 수 있어요.'
      : (S.role === 'Y'
        ? 'Y 화면 — Y 용돈 현황판만 보여요. 설정은 부모님 비밀번호로만 열려요.'
        : 'H 화면 — H 용돈 현황판만 보여요. 설정은 부모님 비밀번호로만 열려요.');
    return '' +
      '<header class="topbar tight">' +
        '<button class="icon-btn" data-act="settings-back" aria-label="뒤로">' + ICON.back + '</button>' +
        '<h1 class="topbar-title" style="font-size:22px">설정</h1>' +
      '</header>' +
      '<div class="body">' +
        '<section class="card">' +
          '<h2 class="card-title">연결 주소</h2>' +
          '<p class="card-sub" style="line-height:1.5;margin-top:4px">Apps Script 웹앱을 배포하면 나오는 …/exec 주소를 붙여 넣으세요.</p>' +
          '<textarea id="url" class="textarea" spellcheck="false" autocapitalize="none" ' +
            'placeholder="https://script.google.com/macros/s/AKfy…/exec">' + esc(apiUrl()) + '</textarea>' +
          '<div class="btn-row" style="margin-top:10px">' +
            '<button class="btn" data-act="save-url" style="height:44px;font-size:15px">저장</button>' +
            '<button class="btn-outline" data-act="test-connection" style="height:44px">연결 테스트</button>' +
          '</div>' +
          (S.connectionNote ? '<p class="error-text good">' + esc(S.connectionNote) + '</p>' : '') +
          (S.error ? '<p class="error-text">' + esc(S.error) + '</p>' : '') +
        '</section>' +
        '<section class="card">' +
          '<h2 class="card-title">매일 저녁 7시 알림</h2>' +
          '<p class="settings-note" style="margin-top:6px">' +
            '웹(홈 화면에 추가한 화면)에서는 <b>저녁 7시 알림을 보내지 못해요.</b> ' +
            '브라우저가 앱처럼 정해진 시각에 알려 주는 기능을 막고 있어요.<br>' +
            '알림이 필요하면 폰에 설치한 「용돈 미션」 앱을 함께 써 주세요. ' +
            '체크와 합계는 두 화면이 같은 시트를 쓰기 때문에 늘 같아요.' +
          '</p>' +
        '</section>' +
        '<section class="card">' +
          '<h2 class="card-title">지금 화면</h2>' +
          '<p class="settings-note" style="margin-top:6px">' + esc(roleText) + '</p>' +
          '<p class="settings-note">역할은 처음 한 번 고르면 그대로 쓰게 돼요. 화면을 열 때 다시 묻지 않아요.</p>' +
          (isParent ? '' : '<p class="settings-note" style="color:var(--amber-deep)">이 설정 화면은 부모님 비밀번호로 열었고, 나가면 다시 잠겨요.</p>') +
        '</section>' +
        (isParent ? '' +
          '<section class="card">' +
            '<h2 class="card-title">부모 화면 잠금</h2>' +
            '<p class="settings-note" style="margin-top:6px">잠그면 지금부터 비밀번호를 다시 물어요(휴대폰을 아이에게 넘길 때).<br>' +
              '화면을 새로 열면 이 기기에 저장된 부모용 화면으로 바로 열려요.</p>' +
            '<button class="btn-outline" data-act="lock-parent" style="margin-top:10px">부모 화면 잠그기</button>' +
          '</section>' : '') +
        '<section class="card">' +
          '<h2 class="card-title">정보</h2>' +
          '<p class="settings-note" style="margin-top:6px">' + APP_NAME + ' ' + APP_VERSION + ' (웹 · 홈 화면에 추가)<br>' +
            'H 용돈 현황판 · Y 용돈 현황판 · H·Y 주간 용돈 현황판</p>' +
          '<p class="settings-note">안드로이드 앱 v1.3 과 같은 기능입니다. 다른 점은 19:00 푸시 알림이 없다는 것뿐이에요.</p>' +
        '</section>' +
      '</div>';
  }

  // ── 미션 편집 ───────────────────────────────────────────────
  function rowsFromState(st) {
    return st.missions.map(function (m) {
      return {
        name: m.name,
        amountText: String(m.amount),
        type: m.type === 'special' ? 'special' : 'daily',
        originalName: m.name,
        checkedCount: m.checks.filter(Boolean).length
      };
    });
  }

  function cleanName(raw) { return String(raw || '').replace(/\s+/g, ' ').trim(); }
  function parseAmount(raw) {
    var text = String(raw || '').trim().replace(/,/g, '').replace(/ /g, '');
    if (!text || text.indexOf('-') >= 0 || !/^[0-9]+$/.test(text)) return null;
    var value = parseInt(text, 10);
    if (!isFinite(value) || value > MAX_AMOUNT) return null;
    return value;
  }

  function validateRows(rows) {
    if (!rows.length) return '미션을 하나 이상 남겨 주세요.';
    if (rows.length > MAX_MISSIONS) return '미션은 ' + MAX_MISSIONS + '개까지 넣을 수 있어요.';
    for (var i = 0; i < rows.length; i++) {
      var name = cleanName(rows[i].name);
      if (!name) return (i + 1) + '번째 미션 이름을 넣어 주세요.';
      if (name.length > MAX_NAME) return '미션 이름은 ' + MAX_NAME + '자까지 쓸 수 있어요.';
      if (parseAmount(rows[i].amountText) === null) return (i + 1) + '번째 미션 단가를 0~100,000원으로 넣어 주세요.';
    }
    return null;
  }

  function toDrafts(rows) {
    var list = rows.map(function (r) {
      return {
        name: cleanName(r.name),
        amount: parseAmount(r.amountText) === null ? 0 : parseAmount(r.amountText),
        type: r.type === 'special' ? 'special' : 'daily'
      };
    });
    return list.filter(function (d) { return d.type === 'daily'; })
      .concat(list.filter(function (d) { return d.type !== 'daily'; }));
  }

  function viewEdit() {
    var child = S.editChild || 'H';
    var rows = S.editRows || [];
    function section(title, type) {
      var idx = [];
      rows.forEach(function (r, i) { if ((r.type === 'special' ? 'special' : 'daily') === type) idx.push(i); });
      var items = idx.map(function (i, order) {
        var r = rows[i];
        return '<div class="edit-row">' +
          '<div class="edit-main">' +
            '<label class="input-label" for="mn' + i + '">이름</label>' +
            '<input id="mn' + i + '" class="input small" data-act="edit-name" data-index="' + i + '" ' +
              'maxlength="' + MAX_NAME + '" value="' + esc(r.name) + '" placeholder="미션 이름">' +
            '<div class="edit-amount-line">' +
              '<input class="input small amount" data-act="edit-amount" data-index="' + i + '" ' +
                'inputmode="numeric" maxlength="6" value="' + esc(r.amountText) + '" aria-label="단가(원)">' +
              '<span class="tiny muted">원</span>' +
              (r.checkedCount > 0 ? '<span class="edit-count">이번 주 ' + r.checkedCount + '번 체크</span>' : '') +
            '</div>' +
          '</div>' +
          '<button class="edit-del" data-act="del-mission" data-index="' + i + '" aria-label="이 미션 지우기">' + ICON.trash + '</button>' +
        '</div>';
      }).join('');
      return '<section class="card flush">' +
        '<h2 class="card-title">' + title + ' <span class="small muted">' + idx.length + '개</span></h2>' +
        (idx.length ? '<div style="margin-top:4px">' + items + '</div>' :
          '<p class="card-sub" style="margin-top:6px">아직 없어요. 아래에서 추가해 보세요.</p>') +
        '<button class="btn-outline amber" data-act="add-mission" data-type="' + type + '" style="margin-top:10px">' +
          '<span style="width:16px;height:16px;display:inline-block">' + ICON.plus + '</span>' + title + ' 추가</button>' +
      '</section>';
    }
    return '' +
      '<header class="topbar tight">' +
        '<button class="icon-btn" data-act="edit-back" aria-label="뒤로">' + ICON.back + '</button>' +
        '<div class="topbar-main">' +
          '<h1 class="topbar-title" style="font-size:22px">미션 편집 · ' + child + '</h1>' +
          '<div class="topbar-sub">이름과 단가를 고치고 저장하면 시트에 바로 반영돼요</div>' +
        '</div>' +
      '</header>' +
      '<div class="body">' +
        section('매일 미션', 'daily') +
        section('특별 미션', 'special') +
        '<button class="btn" data-act="save-missions" ' + (S.saving ? 'disabled' : '') + '>' +
          (S.saving ? '저장 중…' : '저장') + '</button>' +
        '<p class="small muted" style="margin:0 2px">이번 주 체크는 그대로 두고 이름·단가만 바꿀 수 있어요.<br>' +
          '미션을 지우면 그 미션의 이번 주 체크 기록도 함께 사라집니다.</p>' +
      '</div>';
  }

  // ── 모달 ───────────────────────────────────────────────────
  function closeModal() {
    var root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }
  function showModal(opts) {
    var root = document.getElementById('modal-root');
    root.innerHTML = '' +
      '<div class="modal-backdrop" data-act="modal-cancel">' +
        '<div class="modal" role="dialog" aria-modal="true">' +
          '<h4>' + esc(opts.title) + '</h4>' +
          '<p>' + opts.text + '</p>' +
          '<div class="modal-actions">' +
            '<button class="cancel" data-act="modal-cancel">' + esc(opts.cancel || '그대로 두기') + '</button>' +
            '<button class="ok ' + (opts.neutral ? 'neutral' : '') + '" data-act="modal-ok">' + esc(opts.ok || '지우기') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    root.querySelector('[data-act="modal-ok"]').addEventListener('click', function (e) {
      e.stopPropagation();
      closeModal();
      if (opts.onOk) opts.onOk();
    }, { once: true });
  }

  // ── 서버 통신 흐름 ──────────────────────────────────────────
  function loadChild(child) {
    if (!apiUrl()) { S.state = null; S.error = null; S.loading = false; render('keep'); return; }
    S.loading = true;
    S.error = null;
    render('keep');
    api({ action: 'get', password: PASSWORD, child: child }).then(function (res) {
      S.loading = false;
      S.lastLoadAt = Date.now();
      if (res.ok && res.state) {
        S.state = res.state;
        S.error = null;
      } else {
        S.error = res.message || '불러오지 못했어요.';
      }
      render('keep');
    });
  }

  function loadParent() {
    if (!apiUrl()) { S.parent = null; S.parentError = null; S.loading = false; render('keep'); return; }
    S.loading = true;
    S.parentError = null;
    render('keep');
    api({ action: 'parent', password: PASSWORD }).then(function (res) {
      S.loading = false;
      S.lastLoadAt = Date.now();
      if (res.ok && res.parent) {
        S.parent = res.parent;
        S.parentError = null;
      } else {
        S.parentError = res.message || '두 아이 현황을 불러오지 못했어요.';
      }
      render('keep');
    });
  }

  function refreshCurrent() {
    if (S.role === 'parent') {
      if (S.parentUnlocked) loadParent();
    } else {
      loadChild(S.role);
    }
  }

  function toggleBox(child, row, col, checked, anyDay) {
    if (S.toggling) return;
    var st = stateFor(child);
    if (!st) return;
    if (!(anyDay ? (col >= 0 && col <= 6) : col === st.allowedColumn)) {
      toast('오늘 요일 칸만 체크할 수 있어요.');
      return;
    }
    var before = st;
    setStateFor(child, withCheck(st, row, col, checked));
    S.toggling = true;
    render('keep');

    var payload = { action: 'toggle', password: PASSWORD, child: child, row: row, colIndex: col, checked: checked };
    if (anyDay) payload.anyDay = true;

    api(payload).then(function (res) {
      S.toggling = false;
      if (res.ok && res.state) {
        setStateFor(child, res.state);
        S.error = null;
      } else {
        setStateFor(child, before);
        toast(res.message || '저장하지 못했어요. 다시 눌러 주세요.');
      }
      render('keep');
    });
  }

  function saveMissions(child, rows) {
    var problem = validateRows(rows);
    if (problem) { toast(problem); return; }
    S.saving = true;
    render('keep');
    api({ action: 'missions', password: PASSWORD, child: child, missions: toDrafts(rows) }).then(function (res) {
      S.saving = false;
      if (res.ok && res.state) {
        setStateFor(child, res.state);
        S.editRows = null;
        S.editChild = null;
        S.view = S.prevView === 'detail' ? 'detail' : 'parent';
        toast('미션을 저장했어요. 시트에도 바로 반영됐어요.');
        render('top');
      } else {
        toast(res.message || '미션을 저장하지 못했어요.');
        render('keep');
      }
    });
  }

  // ── 동작(클릭·입력) ────────────────────────────────────────
  function unlocked(inputId, errorId) {
    var input = document.getElementById(inputId || 'pw');
    var value = input ? input.value : '';
    if (pwMatches(value)) {
      hidePwError(errorId);
      return true;
    }
    showPwError(errorId);
    return false;
  }
  function showPwError(id) {
    var el = document.getElementById(id || 'pw-error');
    if (el) { el.textContent = '비밀번호가 맞지 않아요. 다시 넣어 보세요.'; el.hidden = false; }
  }
  function hidePwError(id) {
    var el = document.getElementById(id || 'pw-error');
    if (el) el.hidden = true;
  }

  function setView(view) {
    S.view = view;
    render('top');
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    var el = target && target.closest ? target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');

    // 모달 배경/취소
    if (act === 'modal-cancel') { closeModal(); return; }

    switch (act) {
      case 'toggle-pw': {
        var input = document.getElementById('pw');
        var caret = input ? input.value : '';
        S.pwVisible = !S.pwVisible;
        render('keep');
        var fresh = document.getElementById('pw');
        if (fresh) { fresh.value = caret; fresh.focus(); }
        break;
      }
      case 'unlock-gate': {
        if (!unlocked()) return;
        store(KEY.auth, '1');
        setView('roles');
        break;
      }
      case 'pick-role': {
        var role = el.getAttribute('data-role');
        S.role = role === 'parent' ? 'parent' : (role === 'Y' ? 'Y' : 'H');
        store(KEY.role, S.role);
        if (S.role === 'parent') {
          S.parentUnlocked = true;
          S.parent = null;
          setView('parent');
          loadParent();
        } else {
          S.state = null;
          setView('child');
          loadChild(S.role);
        }
        break;
      }
      case 'retry-child': loadChild(S.role === 'Y' ? 'Y' : 'H'); break;
      case 'retry-parent':
        if (S.view === 'detail' && S.detailChild) { loadParent(); }
        else loadParent();
        break;
      case 'open-settings': {
        if (S.role === 'parent') { S.settingsUnlocked = false; setView('settings'); }
        else { S.pwVisible = false; setView('settingsLock'); }
        break;
      }
      case 'settings-back': {
        S.settingsUnlocked = false;
        S.view = S.role === 'parent' ? 'parent' : 'child';
        render('top');
        refreshCurrent();
        break;
      }
      case 'lock-back': {
        S.view = S.role === 'parent' ? 'parent' : 'child';
        render('top');
        break;
      }
      case 'unlock-parent': {
        if (!unlocked()) return;
        S.parentUnlocked = true;
        S.parent = null;
        setView('parent');
        loadParent();
        break;
      }
      case 'unlock-settings': {
        if (!unlocked()) return;
        S.settingsUnlocked = true;
        setView('settings');
        break;
      }
      case 'lock-parent': {
        S.parentUnlocked = false;
        S.parent = null;
        S.settingsUnlocked = false;
        toast('부모 화면을 잠갔어요.');
        setView('parentLock');
        break;
      }
      case 'open-detail': {
        var c1 = el.getAttribute('data-child') || 'H';
        if (!S.parent || !S.parent[c1]) break;
        S.detailChild = c1;
        setView('detail');
        break;
      }
      case 'detail-back': {
        S.detailChild = null;
        setView('parent');
        break;
      }
      case 'open-edit': {
        var c2 = el.getAttribute('data-child') || S.detailChild || 'H';
        var st = S.parent ? S.parent[c2] : null;
        if (!st) break;
        S.prevView = S.view === 'detail' ? 'detail' : 'parent';
        S.editChild = c2;
        S.editRows = rowsFromState(st);
        setView('edit');
        break;
      }
      case 'edit-back': {
        S.editRows = null;
        S.editChild = null;
        S.view = S.prevView || 'parent';
        render('top');
        break;
      }
      case 'toggle': {
        var child = el.getAttribute('data-child') || 'H';
        var row = parseInt(el.getAttribute('data-row'), 10);
        var col = parseInt(el.getAttribute('data-col'), 10);
        var any = el.getAttribute('data-any') === '1';
        var st2 = stateFor(child);
        var checked = st2 && st2.missions.some(function (m) { return m.row === row && m.checks[col]; });
        toggleBox(child, row, col, !checked, any);
        break;
      }
      case 'add-mission': {
        if (!S.editRows) break;
        var type = el.getAttribute('data-type') === 'special' ? 'special' : 'daily';
        S.editRows.push({ name: '', amountText: '', type: type, originalName: null, checkedCount: 0 });
        render('keep');
        var inputs = document.querySelectorAll('[data-act="edit-name"]');
        var last = null;
        inputs.forEach(function (n) {
          var i = parseInt(n.getAttribute('data-index'), 10);
          if (S.editRows[i] && S.editRows[i].type === type && S.editRows[i].name === '') last = n;
        });
        if (last) { last.scrollIntoView({ block: 'center' }); last.focus(); }
        break;
      }
      case 'del-mission': {
        var index = parseInt(el.getAttribute('data-index'), 10);
        if (!S.editRows || !S.editRows[index]) break;
        var rowData = S.editRows[index];
        if (rowData.originalName !== null && rowData.checkedCount > 0) {
          showModal({
            title: '미션을 지울까요?',
            text: '‘' + esc(rowData.name) + '’의 이번 주 체크 ' + rowData.checkedCount + '개도 함께 지워집니다.<br>' +
              '지운 뒤 저장해야 시트에 반영돼요.',
            ok: '지우기',
            cancel: '그대로 두기',
            onOk: function () {
              S.editRows.splice(index, 1);
              render('keep');
            }
          });
        } else {
          S.editRows.splice(index, 1);
          render('keep');
        }
        break;
      }
      case 'save-missions': {
        if (!S.editRows || !S.editChild || S.saving) break;
        saveMissions(S.editChild, S.editRows);
        break;
      }
      case 'save-url': {
        var raw = document.getElementById('url').value;
        var norm = normalizeUrl(raw);
        if (!norm) { toast('주소가 올바르지 않아요. https://script.google.com/…/exec 전체를 붙여 넣어 주세요.'); return; }
        store(KEY.url, norm);
        S.state = null;
        S.parent = null;
        S.error = null;
        S.parentError = null;
        S.connectionNote = null;
        toast('주소를 저장했어요.');
        render('keep');
        refreshCurrent();
        break;
      }
      case 'test-connection': {
        S.connectionNote = null;
        S.error = null;
        toast('연결을 확인하는 중…');
        api({ action: 'ping', password: PASSWORD }).then(function (res) {
          if (res.ok) {
            var noteText = String(res.message || '').replace(/^연결됨\s*·\s*/, '');
            S.connectionNote = noteText ? '연결됐어요 · ' + noteText : '연결됐어요 (서버 정상)';
            S.error = null;
            toast('연결에 성공했어요.');
          } else {
            S.connectionNote = null;
            S.error = res.message || '연결하지 못했어요.';
            toast(S.error);
          }
          if (S.view === 'settings') render('keep');
        });
        break;
      }
      default: break;
    }
  });

  // 입력 중에는 화면을 다시 그리지 않고 값만 기억합니다(커서가 튀지 않게).
  document.addEventListener('input', function (event) {
    var el = event.target;
    if (!el || !el.getAttribute) return;
    var act = el.getAttribute('data-act');
    var index = parseInt(el.getAttribute('data-index'), 10);
    if (act === 'edit-name' && S.editRows && S.editRows[index]) {
      S.editRows[index].name = el.value.slice(0, MAX_NAME);
    } else if (act === 'edit-amount' && S.editRows && S.editRows[index]) {
      var digits = el.value.replace(/[^0-9]/g, '').slice(0, 6);
      if (digits !== el.value) el.value = digits;
      S.editRows[index].amountText = digits;
    }
  });

  // 비밀번호 입력에서 Enter → 열기
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter') return;
    var el = event.target;
    if (!el || el.id !== 'pw') return;
    event.preventDefault();
    var btn = document.querySelector('[data-act^="unlock-"]');
    if (btn) btn.click();
  });

  // 앱으로 돌아오면 새로 읽고, 다른 앱으로 나가면 아이 화면의 설정을 잠급니다.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      if (!S.role) return;
      if (S.view !== 'child' && S.view !== 'parent' && S.view !== 'detail') return;
      if (Date.now() - S.lastLoadAt < 20000) return;
      if (S.role === 'parent') {
        if (S.parentUnlocked) loadParent();
      } else {
        loadChild(S.role);
      }
    } else {
      // 아이 화면에서 연 설정은 다른 앱에 다녀오면 다시 잠깁니다(앱과 같은 규칙).
      if (S.role !== 'parent' && S.settingsUnlocked) {
        S.settingsUnlocked = false;
        if (S.view === 'settings') {
          S.view = 'child';
          render('top');
        }
      }
    }
  });

  // ── 시작 ───────────────────────────────────────────────────
  function start() {
    var role = load(KEY.role);
    var authed = load(KEY.auth) === '1';
    if (role !== 'H' && role !== 'Y' && role !== 'parent') role = null;

    if (!authed) {
      S.role = null;
      S.view = 'gate';
      render('top');
    } else if (!role) {
      S.view = 'roles';
      render('top');
    } else {
      S.role = role;
      if (role === 'parent') {
        S.parentUnlocked = true;
        S.view = 'parent';
        render('top');
        loadParent();
      } else {
        S.view = 'child';
        render('top');
        loadChild(role);
      }
    }

    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () { /* 오프라인 저장은 없어도 됩니다 */ });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
