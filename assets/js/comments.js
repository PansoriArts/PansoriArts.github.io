/*!
 * 판소리아르츠 블로그 — 자체 댓글 (로그인 없이)
 * Google Apps Script 웹 앱과 이야기합니다.
 *  · 화면에 그릴 때는 textContent 만 씁니다. (HTML 해석 안 함 = XSS 차단)
 *  · 서버(Apps Script)에서 한 번 더 길이·링크·HTML·도배를 검사합니다.
 */
(function () {
  'use strict';

  var section = document.querySelector('[data-comments]');
  if (!section) return;

  var config = {
    apiUrl: (section.getAttribute('data-api-url') || '').trim(),
    pagePath: section.getAttribute('data-page-path') || '',
    nickMin: parseInt(section.getAttribute('data-nick-min'), 10) || 2,
    nickMax: parseInt(section.getAttribute('data-nick-max'), 10) || 16,
    contentMin: parseInt(section.getAttribute('data-content-min'), 10) || 2,
    contentMax: parseInt(section.getAttribute('data-content-max'), 10) || 500,
    cooldown: parseInt(section.getAttribute('data-cooldown'), 10) || 60
  };

  var els = {
    form: section.querySelector('[data-comment-form]'),
    waiting: section.querySelector('[data-comment-waiting]'),
    status: section.querySelector('[data-comment-status]'),
    list: section.querySelector('[data-comment-list]'),
    empty: section.querySelector('[data-comment-empty]'),
    count: section.querySelector('[data-comment-count]'),
    nickname: section.querySelector('input[name="nickname"]'),
    content: section.querySelector('textarea[name="content"]'),
    website: section.querySelector('input[name="website"]'),
    counter: section.querySelector('[data-comment-counter]'),
    submit: section.querySelector('[data-comment-submit]'),
    state: section.querySelector('[data-comment-state]')
  };

  var LOCK_KEY = 'pa:comment:last';
  var DEVICE_KEY = 'pa:comment:device';
  var NICK_KEY = 'pa:comment:nick';
  var cooldownTimer = null;

  /* ── 준비 상태 ─────────────────────────────────────────── */

  if (!config.apiUrl) {
    // 아직 Apps Script 를 배포하지 않은 상태: 오류 없이 조용히 안내만 합니다.
    if (els.waiting) els.waiting.hidden = false;
    if (els.form) els.form.hidden = true;
    if (els.empty) els.empty.hidden = true;
    return;
  }
  if (els.form) els.form.hidden = false;
  if (els.waiting) els.waiting.hidden = true;

  /* ── 도우미 ────────────────────────────────────────────── */

  function deviceId() {
    try {
      var id = window.localStorage.getItem(DEVICE_KEY);
      if (!id) {
        id = 'd-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
        window.localStorage.setItem(DEVICE_KEY, id);
      }
      return id;
    } catch (e) {
      return 'no-storage';
    }
  }

  function readNickname() {
    try { return window.localStorage.getItem(NICK_KEY) || ''; } catch (e) { return ''; }
  }

  function writeNickname(name) {
    try {
      if (name) window.localStorage.setItem(NICK_KEY, name);
      else window.localStorage.removeItem(NICK_KEY);
    } catch (e) { /* noop */ }
  }

  function showStatus(text, kind) {
    if (!els.status) return;
    if (!text) {
      els.status.hidden = true;
      els.status.textContent = '';
      return;
    }
    els.status.textContent = text;
    els.status.className = 'comments-status' + (kind ? ' is-' + kind : '');
    els.status.hidden = false;
  }

  function charCount(text) {
    return Array.from(String(text || '')).length;
  }

  function looksLikeLink(text) {
    var s = String(text || '').toLowerCase();
    if (/https?:|:\/\/|www\./.test(s)) return true;
    if (/\.(com|net|org|kr|co|io|me|tv|shop|store|xyz|top|info|biz|link|app|dev|club|site|online|live|cc|ly|gl|to|gg|jp|cn|uk|de)(\b|\/)/.test(s)) return true;
    if (/(bit\.ly|tinyurl|t\.co|goo\.gl|url\.kr|me2\.do|han\.gl|vo\.la)/.test(s)) return true;
    var squeezed = s.replace(/[\s._\-·]/g, '');
    if (/https?:|www\.|:\/\//.test(squeezed)) return true;
    return false;
  }

  function validationMessage(nickname, content) {
    var nickLen = charCount(nickname);
    if (nickLen < config.nickMin) return { field: 'nickname', text: '이름은 ' + config.nickMin + '자 이상 적어 주세요.' };
    if (nickLen > config.nickMax) return { field: 'nickname', text: '이름은 ' + config.nickMax + '자까지 쓸 수 있어요.' };
    if (/[<>]/.test(nickname)) return { field: 'nickname', text: '이름에는 <, > 같은 기호를 쓸 수 없어요.' };
    if (looksLikeLink(nickname)) return { field: 'nickname', text: '이름에는 링크(주소)를 넣을 수 없어요.' };
    if (/^[=+\-@]/.test(nickname.trim())) return { field: 'nickname', text: "이름을 '=', '+', '-', '@' 로 시작할 수는 없어요." };
    if (charCount(content) < config.contentMin) return { field: 'content', text: '댓글은 ' + config.contentMin + '자 이상 적어 주세요.' };
    if (charCount(content) > config.contentMax) return { field: 'content', text: '댓글은 ' + config.contentMax + '자까지 쓸 수 있어요.' };
    if (/[<>]/.test(content)) return { field: 'content', text: '꺾쇠(<, >)나 HTML 태그는 쓸 수 없어요.' };
    if (looksLikeLink(content)) return { field: 'content', text: '링크(주소)가 들어간 댓글은 올릴 수 없어요.' };
    if (/^[=+\-@]/.test(content.trim())) return { field: 'content', text: "댓글을 '=', '+', '-', '@' 로 시작할 수는 없어요. 앞에 한 글자만 붙여 주세요." };
    return null;
  }

  function formatTime(text) {
    // '2026-12-05 10:34:00' (KST)
    var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/.exec(String(text || ''));
    if (!m) return '';
    var then = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4] - 9, +m[5], +m[6]));
    var diff = Date.now() - then.getTime();
    if (isNaN(diff)) return '';
    if (diff < 60000 && diff > -60000) return '방금 전';
    if (diff < 3600000) return Math.max(1, Math.round(diff / 60000)) + '분 전';
    if (diff < 86400000) return Math.round(diff / 3600000) + '시간 전';
    if (diff < 86400000 * 7) return Math.round(diff / 86400000) + '일 전';
    return m[1] + '년 ' + Number(m[2]) + '월 ' + Number(m[3]) + '일';
  }

  /* ── 목록 그리기 ───────────────────────────────────────── */

  function renderComments(comments) {
    if (!els.list) return;
    els.list.textContent = '';
    (comments || []).forEach(function (item) {
      els.list.appendChild(renderComment(item));
    });
    var n = (comments || []).length;
    if (els.empty) els.empty.hidden = n > 0;
    if (els.count) {
      els.count.textContent = n > 0 ? n + '개' : '';
      els.count.hidden = n === 0;
    }
  }

  function renderComment(item) {
    var li = document.createElement('li');
    li.className = 'comment-item';

    var head = document.createElement('div');
    head.className = 'comment-item-head';

    var who = document.createElement('span');
    who.className = 'comment-nick';
    who.textContent = item.nickname || '';
    head.appendChild(who);

    var when = document.createElement('time');
    when.className = 'comment-time';
    when.textContent = formatTime(item.created_at);
    if (item.created_at) when.setAttribute('datetime', String(item.created_at).replace(' ', 'T') + '+09:00');
    head.appendChild(when);

    var body = document.createElement('p');
    body.className = 'comment-body';
    body.textContent = item.content || '';

    li.appendChild(head);
    li.appendChild(body);
    return li;
  }

  function appendComment(item) {
    if (!els.list || !item) return;
    els.list.insertBefore(renderComment(item), els.list.firstChild);
    if (els.empty) els.empty.hidden = true;
    if (els.count) {
      var current = els.list.children.length;
      els.count.textContent = current + '개';
      els.count.hidden = false;
    }
  }

  function parseJson(response) {
    return response.text().then(function (text) {
      try { return JSON.parse(text); } catch (e) { return null; }
    });
  }

  function loadComments() {
    var url = config.apiUrl + '?action=list&page_path=' + encodeURIComponent(config.pagePath);
    return fetch(url, { method: 'GET', cache: 'no-store' })
      .then(parseJson)
      .then(function (data) {
        if (data && data.ok) {
          renderComments(data.comments || []);
        } else {
          showStatus('댓글을 불러오지 못했어요. 잠시 뒤 새로 고침해 주세요.', 'warn');
        }
      })
      .catch(function () {
        showStatus('댓글을 불러오지 못했어요. 잠시 뒤 새로 고침해 주세요.', 'warn');
      });
  }

  /* ── 쿨다운 ───────────────────────────────────────────── */

  function readLock() {
    try {
      var raw = window.localStorage.getItem(LOCK_KEY);
      return raw ? parseInt(raw, 10) : 0;
    } catch (e) {
      return 0;
    }
  }

  function writeLock() {
    try { window.localStorage.setItem(LOCK_KEY, String(Date.now())); } catch (e) { /* noop */ }
  }

  function startCooldown(seconds) {
    if (!els.submit) return;
    var left = seconds;
    els.submit.disabled = true;
    if (els.state) els.state.textContent = '방금 남기셨어요. ' + left + '초 뒤에 또 쓸 수 있어요.';
    if (cooldownTimer) window.clearInterval(cooldownTimer);
    cooldownTimer = window.setInterval(function () {
      left -= 1;
      if (left <= 0) {
        window.clearInterval(cooldownTimer);
        cooldownTimer = null;
        els.submit.disabled = false;
        if (els.state) els.state.textContent = '이름과 댓글만 있으면 됩니다.';
        return;
      }
      if (els.state) els.state.textContent = '방금 남기셨어요. ' + left + '초 뒤에 또 쓸 수 있어요.';
    }, 1000);
  }

  function resumeCooldownIfNeeded() {
    var last = readLock();
    if (!last) return;
    var left = Math.ceil((config.cooldown * 1000 - (Date.now() - last)) / 1000);
    if (left > 0) startCooldown(left);
  }

  /* ── 보내기 ───────────────────────────────────────────── */

  function payload() {
    return {
      action: 'add',
      page_path: config.pagePath,
      nickname: els.nickname ? els.nickname.value.trim() : '',
      content: els.content ? els.content.value.trim() : '',
      website: els.website ? els.website.value : '',
      device_id: deviceId()
    };
  }

  function postJson(data) {
    // 'text/plain' 으로 보내면 브라우저 사전 요청(preflight) 없이 Apps Script 에 그대로 닿습니다.
    return fetch(config.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
      redirect: 'follow'
    }).then(parseJson);
  }

  function postViaGet(data) {
    var query = '?action=add'
      + '&page_path=' + encodeURIComponent(data.page_path)
      + '&nickname=' + encodeURIComponent(data.nickname)
      + '&content=' + encodeURIComponent(data.content)
      + '&website=' + encodeURIComponent(data.website)
      + '&device_id=' + encodeURIComponent(data.device_id)
      + '&t=' + Date.now();
    return fetch(config.apiUrl + query, { method: 'GET', cache: 'no-store' }).then(parseJson);
  }

  function handleResult(result) {
    if (result && result.ok) {
      showStatus('댓글이 올라갔어요. 남겨 주셔서 고맙습니다.', 'ok');
      if (result.comment) appendComment(result.comment);
      else loadComments();
      if (els.content) els.content.value = '';
      updateCounter();
      writeLock();
      if (result.comment && result.comment.nickname) writeNickname(result.comment.nickname);
      startCooldown(config.cooldown);
      return true;
    }
    if (result && result.message) {
      showStatus(result.message, 'warn');
    } else {
      showStatus('댓글을 올리지 못했어요. 잠시 뒤 다시 시도해 주세요.', 'warn');
    }
    return false;
  }

  function submit(event) {
    if (event) event.preventDefault();
    var data = payload();
    var problem = validationMessage(data.nickname, data.content);
    if (problem) {
      showStatus(problem.text, 'warn');
      var el = problem.field === 'nickname' ? els.nickname : els.content;
      if (el && el.focus) el.focus();
      return;
    }
    if (els.submit) els.submit.disabled = true;
    if (els.state) els.state.textContent = '올리는 중…';
    showStatus('', '');

    postJson(data)
      .then(function (result) {
        if (result) return handleResult(result);
        // 응답을 읽지 못했을 때: GET 보조 경로로 한 번 더 (서버가 중복을 걸러 줍니다)
        return postViaGet(data).then(function (second) {
          if (second) return handleResult(second);
          showStatus('올렸는지 확인하지 못했어요. 잠시 뒤 새로 고침해서 확인해 주세요.', 'warn');
          return false;
        });
      })
      .catch(function () {
        return postViaGet(data)
          .then(function (second) {
            if (second) return handleResult(second);
            showStatus('댓글을 올리지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.', 'warn');
            return false;
          })
          .catch(function () {
            showStatus('댓글을 올리지 못했어요. 잠시 뒤 다시 시도해 주세요.', 'warn');
            return false;
          });
      })
      .then(function (ok) {
        if (els.submit && !cooldownTimer) els.submit.disabled = false;
        if (els.state && !cooldownTimer) els.state.textContent = '이름과 댓글만 있으면 됩니다.';
        if (!ok && els.submit) els.submit.disabled = false;
        if (!ok && els.state) els.state.textContent = '이름과 댓글만 있으면 됩니다.';
      });
  }

  /* ── 입력 반응 ─────────────────────────────────────────── */

  function updateCounter() {
    if (!els.counter || !els.content) return;
    var n = charCount(els.content.value);
    els.counter.textContent = n + ' / ' + config.contentMax;
    els.counter.className = 'comment-counter' + (n > config.contentMax ? ' is-over' : '');
  }

  if (els.nickname) {
    var savedNick = readNickname();
    if (savedNick && !els.nickname.value) els.nickname.value = savedNick;
  }
  if (els.content) {
    els.content.addEventListener('input', updateCounter);
    updateCounter();
  }
  if (els.form) els.form.addEventListener('submit', submit);

  loadComments();
  resumeCooldownIfNeeded();
})();
