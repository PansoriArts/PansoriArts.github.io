/* ============================================================
   판소리아르츠 블로그 — 글 관리 화면(/admin/)
   GitHub Contents API로 _posts/*.md 와 about.md 를 읽고 씁니다.
   토큰은 이 브라우저(localStorage)에만 있고, 저장소 파일에는 없습니다.
   ============================================================ */
(function () {
  'use strict';

  var OWNER = 'PansoriArts';
  var REPO = 'PansoriArts.github.io';
  var BRANCH = 'main';
  var API = 'https://api.github.com/repos/' + OWNER + '/' + REPO;
  var SITE = 'https://pansoriarts.github.io';
  var TOKEN_KEY = 'pansoriarts.blog.token.v1';
  var POSTS_DIR = '_posts';

  var state = {
    token: '',
    posts: [],
    about: null,
    editing: null,        // {kind, path, name, sha, parsed}
    blocks: null,         // 블록 편집기
    editorReady: false,
    mode: 'wysiwyg',      // 'wysiwyg' | 'raw'
    bodyOriginal: '',
    loadedBody: '',
    formSnapshot: '',
    busy: false
  };

  // ── 작은 도구 ─────────────────────────────────────────
  function $(id) { return document.getElementById(id); }
  function show(el) { if (el) el.hidden = false; }
  function hide(el) { if (el) el.hidden = true; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function toast(msg, kind) {
    var area = $('toast-area');
    if (!area) return;
    var t = document.createElement('div');
    t.className = 'toast' + (kind ? ' is-' + kind : '');
    t.textContent = msg;
    area.appendChild(t);
    window.setTimeout(function () {
      t.classList.add('is-out');
      window.setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 320);
    }, kind === 'error' ? 5400 : 3400);
  }

  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

  // ── GitHub API ────────────────────────────────────────
  function api(path, opts) {
    opts = opts || {};
    var headers = {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (state.token) headers['Authorization'] = 'Bearer ' + state.token;
    if (opts.body) headers['Content-Type'] = 'application/json';
    return fetch(API + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      cache: 'no-store'
    }).then(function (res) {
      return res.text().then(function (text) {
        var data = null;
        if (text) { try { data = JSON.parse(text); } catch (e) { data = null; } }
        if (!res.ok) {
          var err = new Error((data && data.message) || ('HTTP ' + res.status));
          err.status = res.status;
          err.data = data;
          err.rateLeft = res.headers.get('x-ratelimit-remaining');
          throw err;
        }
        return data;
      });
    });
  }

  function apiErrorText(err) {
    if (!err) return '알 수 없는 문제가 생겼습니다. 다시 해 주세요.';
    if (err.status === 401) return '토큰이 올바르지 않거나 만료됐습니다. 토큰을 다시 넣어 주세요.';
    if (err.status === 403) {
      if (err.rateLeft === '0') return 'GitHub 요청 한도를 넘었습니다. 1시간쯤 뒤에 다시 해 보거나 토큰을 넣어 주세요.';
      if (!state.token) return 'GitHub에서 잠시 막았습니다. 토큰을 넣으면 이어서 할 수 있습니다.';
      return '토큰에 이 저장소의 쓰기 권한(Contents: Read and write)이 없습니다.';
    }
    if (err.status === 404) return '저장소에서 파일을 찾지 못했습니다. 토큰의 저장소 선택을 확인해 주세요.';
    if (err.status === 409) return '방금 다른 곳에서 이 글이 바뀌었습니다. 목록에서 다시 열어 저장해 주세요.';
    if (err.status === 422) return '저장하지 못했습니다. 같은 주소(파일 이름)의 글이 이미 있는지 확인해 주세요.';
    if (err.status >= 500) return 'GitHub가 잠시 응답하지 않습니다. 조금 뒤에 다시 해 주세요.';
    return 'GitHub와 연결하지 못했습니다. 인터넷 연결을 확인하고 다시 해 주세요.';
  }

  function encodePath(path) {
    return path.split('/').map(encodeURIComponent).join('/');
  }

  // ── 글자 ↔ base64 ─────────────────────────────────────
  function b64ToText(b64) {
    var bin = atob(String(b64 || '').replace(/\s+/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  function textToB64(text) {
    var bytes = new TextEncoder().encode(text);
    var out = '', chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      out += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(out);
  }

  function blobToB64(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var s = String(reader.result || '');
        resolve(s.slice(s.indexOf(',') + 1));
      };
      reader.onerror = function () { reject(new Error('사진을 읽지 못했습니다.')); };
      reader.readAsDataURL(blob);
    });
  }

  // ── frontmatter 읽기/쓰기 ──────────────────────────────
  function splitFile(text) {
    text = String(text == null ? '' : text).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
    if (text.slice(0, 4) !== '---\n') return { fm: '', body: text };
    var end = text.indexOf('\n---', 3);
    while (end !== -1) {
      var after = text.slice(end + 4, end + 5);
      if (after === '' || after === '\n') break;
      end = text.indexOf('\n---', end + 1);
    }
    if (end === -1) return { fm: '', body: text };
    var fm = text.slice(4, end);
    var body = text.slice(end + 4);
    if (body.charAt(0) === '\n') body = body.slice(1);
    return { fm: fm, body: body };
  }

  function unquote(s) {
    s = String(s == null ? '' : s).replace(/^[ \t]+|[ \t]+$/g, '');
    if (s.length > 1 && s.charAt(0) === '"' && s.charAt(s.length - 1) === '"') {
      try { return JSON.parse(s); } catch (e) {
        return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\').replace(/\\n/g, '\n');
      }
    }
    if (s.length > 1 && s.charAt(0) === "'" && s.charAt(s.length - 1) === "'") {
      return s.slice(1, -1).replace(/''/g, "'");
    }
    return s;
  }

  function splitFlow(s) {
    var out = [], cur = '', q = null;
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (q) { cur += c; if (c === q) q = null; }
      else if (c === '"' || c === "'") { q = c; cur += c; }
      else if (c === ',') { out.push(cur); cur = ''; }
      else cur += c;
    }
    out.push(cur);
    return out;
  }

  function parseList(val, cont) {
    val = String(val || '').replace(/^[ \t]+|[ \t]+$/g, '');
    if (!val) {
      return (cont || []).map(function (l) {
        return unquote(l.replace(/^[ \t]*-[ \t]*/, ''));
      }).filter(Boolean);
    }
    if (val.charAt(0) === '[') {
      var inner = val.replace(/^\[/, '').replace(/\]\s*$/, '');
      return splitFlow(inner).map(unquote).filter(Boolean);
    }
    return val.split(',').map(function (x) { return unquote(x); }).filter(Boolean);
  }

  function markQuoted(data, key, raw) {
    data.q = data.q || {};
    data.q[key] = /^[ \t]*"/.test(String(raw || ''));
  }

  function parseFile(text) {
    var parts = splitFile(text);
    var data = { title: '', date: '', categories: [], tags: [], description: '', heading: '' };
    var entries = [];
    var lines = parts.fm ? parts.fm.split('\n') : [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (!line.trim()) continue;
      var m = /^([A-Za-z_][A-Za-z0-9_.-]*)[ \t]*:(.*)$/.exec(line);
      if (!m) { entries.push({ key: '', extra: true, lines: [line] }); continue; }
      var key = m[1];
      var cont = [];
      var j = i + 1;
      while (j < lines.length && /^[ \t]+\S/.test(lines[j])) { cont.push(lines[j]); j++; }
      i = j - 1;
      if (key === 'title') { data.title = unquote(m[2]); markQuoted(data, key, m[2]); entries.push({ key: key }); }
      else if (key === 'heading') { data.heading = unquote(m[2]); markQuoted(data, key, m[2]); entries.push({ key: key }); }
      else if (key === 'date') { data.date = unquote(m[2]); entries.push({ key: key }); }
      else if (key === 'description') { data.description = unquote(m[2]); markQuoted(data, key, m[2]); entries.push({ key: key }); }
      else if (key === 'categories' || key === 'tags') {
        data[key] = parseList(m[2], cont);
        entries.push({ key: key });
      } else {
        entries.push({ key: key, extra: true, lines: [line].concat(cont) });
      }
    }
    var extras = entries.filter(function (e) { return e.extra; });
    return { data: data, entries: entries, extras: extras, body: parts.body };
  }

  function yamlQuote(s) {
    s = String(s == null ? '' : s);
    if (s === '') return '""';
    var needs = /(^[ \t])|([ \t]$)|[:#\[\]{}&*!|>'"%@`,]/.test(s) ||
      /^(true|false|null|~|yes|no|on|off|-?\d+(\.\d+)?)$/i.test(s) ||
      /\n/.test(s);
    if (!needs) return s;
    return '"' + s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n') + '"';
  }

  function yamlText(s) {
    s = String(s == null ? '' : s);
    return '"' + s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r?\n/g, '\\n') + '"';
  }

  function yamlDate(v) {
    v = String(v || '').trim();
    if (/^\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}(:\d{2})?)?([ ]?[+-]\d{2}:?\d{2})?$/.test(v)) {
      return v.replace('T', ' ');
    }
    return yamlQuote(v);
  }

  function yamlList(arr) {
    return '[' + arr.map(yamlQuote).join(', ') + ']';
  }

  function buildFile(parsed, f) {
    var out = [];
    var seen = {};

    function textOut(key, val) {
      var q = parsed.data && parsed.data.q ? parsed.data.q[key] : false;
      return q ? yamlText(val) : yamlQuote(val);
    }

    function emit(key) {
      if (!key || seen[key]) return;
      seen[key] = true;
      if (key === 'title') { if (f.title) out.push('title: ' + textOut('title', f.title)); return; }
      if (key === 'heading') { if (f.heading) out.push('heading: ' + textOut('heading', f.heading)); return; }
      if (key === 'date') { if (f.date) out.push('date: ' + yamlDate(f.date)); return; }
      if (key === 'categories') { if (f.categories && f.categories.length) out.push('categories: ' + yamlList(f.categories)); return; }
      if (key === 'tags') { if (f.tags && f.tags.length) out.push('tags: ' + yamlList(f.tags)); return; }
      if (key === 'description') { if (f.description) out.push('description: ' + textOut('description', f.description)); return; }
    }

    (parsed.entries || parsed.extras || []).forEach(function (e) {
      if (e.extra) { e.lines.forEach(function (l) { out.push(l); }); return; }
      emit(e.key);
    });
    ['title', 'heading', 'date', 'categories', 'tags', 'description'].forEach(emit);

    var gap = (String(parsed.body || '').match(/^\n+/) || [''])[0];
    if (!parsed.body) gap = '\n';
    var body = String(f.body == null ? '' : f.body).replace(/^\n+/, '').replace(/\s+$/, '');
    return '---\n' + out.join('\n') + '\n---\n' + gap + body + '\n';
  }

  // ── 날짜 ──────────────────────────────────────────────
  function kstParts(dt) {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(dt || new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    if (o.hour === '24') o.hour = '00';
    return o;
  }

  function nowInput() {
    var p = kstParts();
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }

  function dateInputValue(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/.exec(String(s || ''));
    if (!m) return '';
    return m[1] + '-' + pad2(+m[2]) + '-' + pad2(+m[3]) + 'T' + pad2(+(m[4] == null ? 9 : m[4])) + ':' + (m[5] || '00');
  }

  function dateToYaml(inputValue) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(inputValue || ''));
    if (!m) return '';
    return m[1] + '-' + m[2] + '-' + m[3] + ' ' + m[4] + ':' + m[5] + ':00 +0900';
  }

  function dateStamp(inputValue) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(inputValue || ''));
    if (!m) return kstParts().year + '-' + kstParts().month + '-' + kstParts().day;
    return m[1] + '-' + m[2] + '-' + m[3];
  }

  function fmtDateKo(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
    if (!m) return '';
    var dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
    var days = ['일', '월', '화', '수', '목', '금', '토'];
    return m[1] + '년 ' + (+m[2]) + '월 ' + (+m[3]) + '일 (' + days[dt.getUTCDay()] + ')';
  }

  // ── 주소(영문 slug) ───────────────────────────────────
  var CHO = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
  var JUNG = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
  var JONG = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 'h'];

  function romanize(text) {
    var out = '';
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      if (code >= 0xAC00 && code <= 0xD7A3) {
        var idx = code - 0xAC00;
        out += CHO[Math.floor(idx / 588)] + JUNG[Math.floor((idx % 588) / 28)] + JONG[idx % 28];
      } else {
        out += text.charAt(i);
      }
    }
    return out;
  }

  function slugify(text) {
    var s = romanize(String(text || '')).toLowerCase();
    s = s.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-{2,}/g, '-');
    if (s.length > 60) s = s.slice(0, 60).replace(/-+$/, '');
    return s;
  }

  function postUrl(path) {
    var m = /^_posts\/(\d{4})-(\d{2})-(\d{2})-(.+)\.(md|markdown)$/.exec(String(path || ''));
    if (m) return SITE + '/' + m[1] + '/' + m[2] + '/' + m[3] + '/' + m[4] + '/';
    return SITE + '/posts/';
  }

  // ── 화면 전환 ─────────────────────────────────────────
  function showView(name) {
    if (name === 'editor') {
      hide($('view-list'));
      show($('view-editor'));
      window.scrollTo(0, 0);
    } else {
      hide($('view-editor'));
      show($('view-list'));
      window.scrollTo(0, 0);
    }
  }

  // ── 목록 불러오기 ─────────────────────────────────────
  function setListMessage(text) {
    var ul = $('post-list');
    ul.textContent = '';
    var li = document.createElement('li');
    li.className = 'empty';
    li.textContent = text;
    ul.appendChild(li);
  }

  function loadPosts() {
    setListMessage(state.token ? '글을 불러오는 중…' : '글을 불러오는 중… (토큰 없이도 읽을 수 있습니다)');
    $('post-count').textContent = '';
    $('list-hint').textContent = '';
    return api('/contents/' + POSTS_DIR + '?ref=' + BRANCH).then(function (items) {
      if (!Array.isArray(items)) throw new Error('목록을 읽지 못했습니다.');
      var files = items.filter(function (it) {
        return it.type === 'file' && /\.(md|markdown)$/i.test(it.name);
      });
      files.sort(function (a, b) { return a.name < b.name ? 1 : -1; });
      return Promise.all(files.map(function (f) {
        return api('/contents/' + POSTS_DIR + '/' + encodeURIComponent(f.name) + '?ref=' + BRANCH)
          .then(function (res) {
            var parsed = parseFile(b64ToText(res.content));
            return {
              kind: 'post',
              path: res.path,
              name: f.name,
              sha: res.sha,
              parsed: parsed,
              data: parsed.data,
              body: parsed.body
            };
          })
          .catch(function () { return null; });
      }));
    }).then(function (list) {
      state.posts = list.filter(Boolean);
      renderPosts();
      if (!state.posts.length) {
        $('list-hint').textContent = '글이 하나도 없습니다. 「새 글 쓰기」로 첫 글을 써 보세요.';
      } else if (!state.token) {
        $('list-hint').textContent = '토큰 없이도 목록은 볼 수 있습니다. 글을 쓰거나 고치려면 위에 토큰을 넣어 주세요.';
      }
    }).catch(function (err) {
      setListMessage('글 목록을 불러오지 못했습니다. ' + apiErrorText(err));
      var hint = $('list-hint');
      hint.textContent = '';
      var retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'btn btn-quiet btn-small';
      retry.textContent = '다시 불러오기';
      retry.addEventListener('click', function () { loadPosts(); });
      hint.appendChild(retry);
    });
  }

  function renderPosts() {
    var ul = $('post-list');
    ul.textContent = '';
    $('post-count').textContent = state.posts.length ? state.posts.length + '편' : '';
    if (!state.posts.length) {
      var li = document.createElement('li');
      li.className = 'empty';
      li.textContent = '아직 글이 없습니다. 「새 글 쓰기」로 첫 글을 써 보세요.';
      ul.appendChild(li);
      return;
    }
    state.posts.forEach(function (post) {
      ul.appendChild(postRow(post));
    });
  }

  function postRow(post) {
    var li = document.createElement('li');
    li.className = 'post-item';

    var main = document.createElement('div');
    main.className = 'post-main';

    var titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'post-title-btn';
    titleBtn.textContent = post.data.title || post.name;
    titleBtn.addEventListener('click', function () { openPost(post); });

    var meta = document.createElement('p');
    meta.className = 'post-meta';
    var bits = [];
    var d = fmtDateKo(post.data.date || post.name);
    if (d) bits.push(d);
    if (post.data.categories && post.data.categories.length) bits.push(post.data.categories.join(' · '));
    meta.textContent = bits.join(' · ');

    main.appendChild(titleBtn);
    main.appendChild(meta);

    var actions = document.createElement('div');
    actions.className = 'row-actions post-actions';

    var edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'btn btn-small';
    edit.textContent = '고치기';
    edit.addEventListener('click', function () { openPost(post); });

    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn btn-small btn-danger-quiet';
    del.textContent = '지우기';
    del.addEventListener('click', function () { askDelete(post); });

    actions.appendChild(edit);
    actions.appendChild(del);
    li.appendChild(main);
    li.appendChild(actions);
    return li;
  }

  function loadAbout() {
    var ul = $('page-list');
    return api('/contents/about.md?ref=' + BRANCH).then(function (res) {
      var parsed = parseFile(b64ToText(res.content));
      state.about = {
        kind: 'page', path: res.path, name: 'about.md', sha: res.sha,
        parsed: parsed, data: parsed.data, body: parsed.body
      };
      ul.textContent = '';
      ul.appendChild(pageRow(state.about));
    }).catch(function (err) {
      ul.textContent = '';
      var li = document.createElement('li');
      li.className = 'empty';
      li.textContent = '소개 페이지를 불러오지 못했습니다. ' + apiErrorText(err);
      ul.appendChild(li);
    });
  }

  function pageRow(page) {
    var li = document.createElement('li');
    li.className = 'post-item';
    var main = document.createElement('div');
    main.className = 'post-main';

    var titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'post-title-btn';
    titleBtn.textContent = page.data.heading || page.data.title || '판소리아르츠 소개';
    titleBtn.addEventListener('click', function () { openPage(); });

    var meta = document.createElement('p');
    meta.className = 'post-meta';
    meta.textContent = '주소 /about/ · 이 페이지는 지울 수 없습니다';

    main.appendChild(titleBtn);
    main.appendChild(meta);

    var actions = document.createElement('div');
    actions.className = 'row-actions post-actions';
    var edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'btn btn-small';
    edit.textContent = '고치기';
    edit.addEventListener('click', function () { openPage(); });
    actions.appendChild(edit);

    li.appendChild(main);
    li.appendChild(actions);
    return li;
  }

  // ── 본문 편집기 (블록 편집기) ─────────────────────────
  function ensureEditor() {
    if (state.editorReady) return;
    state.editorReady = true;
    if (!window.BlogBlocks) {
      toast('편집기를 불러오지 못했습니다. 새로 고침 해 주세요.', 'error');
      return;
    }
    state.blocks = window.BlogBlocks.create($('block-editor'), {
      onChange: function () {
        var raw = $('raw-editor');
        if (raw && state.mode === 'raw') raw.value = state.blocks.getMarkdown();
      },
      onImage: function (file) {
        if (!state.token) {
          toast('사진을 올리려면 먼저 GitHub 토큰을 넣어 주세요.', 'error');
          return Promise.reject(new Error('no-token'));
        }
        toast('사진을 올리는 중…');
        return prepareImage(file).then(uploadImage).then(function (url) {
          toast('사진을 올렸습니다. 저장을 누르면 블로그에 올라갑니다.');
          return url;
        }).catch(function (err) {
          if (err && err.message !== 'no-token') {
            toast(err && err.status ? apiErrorText(err) : (err && err.message) || '사진을 올리지 못했습니다.', 'error');
          }
          throw err;
        });
      }
    });
  }

  function setBody(text) {
    text = String(text == null ? '' : text);
    state.bodyOriginal = text;
    ensureEditor();
    var raw = $('raw-editor');
    if (raw) raw.value = text;
    if (state.blocks) state.blocks.setMarkdown(text);
  }

  function currentBody() {
    if (state.mode === 'raw') {
      var raw = $('raw-editor');
      return raw ? raw.value : state.bodyOriginal;
    }
    if (state.blocks) return state.blocks.getMarkdown();
    return state.bodyOriginal;
  }

  function setMode(mode) {
    if (state.mode === mode) return;
    if (mode === 'raw') {
      var text = currentBody();
      $('raw-editor').value = text;
      hide($('block-editor'));
      show($('raw-wrap'));
      $('tab-raw').classList.add('is-on');
      $('tab-wysiwyg').classList.remove('is-on');
      $('tab-raw').setAttribute('aria-selected', 'true');
      $('tab-wysiwyg').setAttribute('aria-selected', 'false');
      $('editor-mode-label').textContent = '글자 그대로 고칩니다 — 도해·서식은 여기서';
      state.mode = 'raw';
    } else {
      var t = $('raw-editor').value;
      if (state.blocks) state.blocks.setMarkdown(t);
      hide($('raw-wrap'));
      show($('block-editor'));
      $('tab-wysiwyg').classList.add('is-on');
      $('tab-raw').classList.remove('is-on');
      $('tab-wysiwyg').setAttribute('aria-selected', 'true');
      $('tab-raw').setAttribute('aria-selected', 'false');
      $('editor-mode-label').textContent = '블로그에 보이는 모습 그대로 고칩니다';
      state.mode = 'wysiwyg';
    }
  }

  // ── 사진 ──────────────────────────────────────────────
  function prepareImage(file) {
    return new Promise(function (resolve, reject) {
      if (!/^image\//.test(file.type || '')) {
        reject(new Error('사진 파일이 아닙니다.'));
        return;
      }
      var ext = /png/i.test(file.type) ? 'png' : /gif/i.test(file.type) ? 'gif' : /webp/i.test(file.type) ? 'webp' : 'jpg';
      if (ext === 'gif' || file.size <= 480 * 1024) {
        blobToB64(file).then(function (b64) {
          resolve({ base64: b64, ext: ext, name: file.name || '사진' });
        }, reject);
        return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var maxW = 1600;
        var w = img.naturalWidth || img.width;
        var h = img.naturalHeight || img.height;
        if (!w || !h) { reject(new Error('사진 크기를 읽지 못했습니다.')); return; }
        if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext('2d');
        var usePng = ext === 'png';
        if (!usePng) { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h); }
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(function (blob) {
          if (!blob) { reject(new Error('사진을 줄이지 못했습니다.')); return; }
          blobToB64(blob).then(function (b64) {
            resolve({ base64: b64, ext: usePng ? 'png' : 'jpg', name: file.name || '사진' });
          }, reject);
        }, usePng ? 'image/png' : 'image/jpeg', 0.85);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('사진을 읽지 못했습니다.'));
      };
      img.src = url;
    });
  }

  function uploadImage(prepared) {
    var p = kstParts();
    var stamp = p.year + p.month + p.day;
    var base = state.editing && state.editing.parsed
      ? slugify(state.editing.parsed.data.title || '')
      : '';
    if (!base) base = 'photo';
    var rand = Math.random().toString(36).slice(2, 8);
    var path = 'assets/images/' + stamp + '-' + base.slice(0, 28) + '-' + rand + '.' + prepared.ext;
    return api('/contents/' + encodePath(path), {
      method: 'PUT',
      body: {
        message: '사진 올림: ' + prepared.name,
        content: prepared.base64,
        branch: BRANCH
      }
    }).then(function () {
      return '/' + path;
    });
  }

  // ── 폼 채우기/읽기 ────────────────────────────────────
  function fillForm(item) {
    var d = item.data;
    $('f-title').value = (item.kind === 'page' ? (d.heading || d.title) : d.title) || '';
    $('f-date').value = d.date ? dateInputValue(d.date) : '';
    $('f-category').value = (d.categories || []).join(', ');
    $('f-tags').value = (d.tags || []).join(', ');
    $('f-desc').value = d.description || '';
    $('f-path').value = '';
    setBody(item.body || '');
    state.formSnapshot = snapshot();
  }

  function snapshot() {
    return JSON.stringify([
      $('f-title').value, $('f-date').value, $('f-category').value,
      $('f-tags').value, $('f-desc').value, $('f-path').value,
      currentBody()
    ]);
  }

  function isDirty() {
    return state.formSnapshot !== snapshot();
  }

  function collect() {
    var categories = $('f-category').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    var tags = $('f-tags').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    return {
      title: $('f-title').value.trim(),
      dateInput: $('f-date').value,
      dateYaml: dateToYaml($('f-date').value),
      categories: categories,
      tags: tags,
      description: $('f-desc').value.replace(/\s*\n\s*/g, ' ').trim()
    };
  }

  // ── 열기 ──────────────────────────────────────────────
  function focusTitle() {
    var el = $('f-title');
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    window.requestAnimationFrame(function () { window.scrollTo(0, 0); });
  }

  function openPost(post) {
    state.editing = { kind: 'post', path: post.path, name: post.name, sha: post.sha, parsed: post.parsed };
    state.loadedBody = post.body || '';
    hide($('field-path'));
    $('field-date').hidden = false;
    $('field-category').hidden = false;
    $('field-tags').hidden = false;
    $('page-note').hidden = true;
    $('editor-what').textContent = '글 고치기';
    $('save-result').hidden = true;
    showView('editor');
    ensureEditor();
    setMode('wysiwyg');
    fillForm(post);
    setUrlEdit(post.path);
    focusTitle();
  }

  function newPost() {
    var parsed = { data: { title: '', date: '', categories: [], tags: [], description: '', heading: '' }, extras: [], body: '' };
    state.editing = { kind: 'post', path: null, name: null, sha: null, parsed: parsed };
    state.loadedBody = '';
    $('field-path').hidden = false;
    $('field-date').hidden = false;
    $('field-category').hidden = false;
    $('field-tags').hidden = false;
    $('page-note').hidden = true;
    $('editor-what').textContent = '새 글';
    $('save-result').hidden = true;
    showView('editor');
    ensureEditor();
    setMode('wysiwyg');
    $('f-title').value = '';
    $('f-date').value = nowInput();
    $('f-category').value = '';
    $('f-tags').value = '';
    $('f-desc').value = '';
    $('f-path').value = '';
    updateSlugPrefix();
    setBody('');
    state.formSnapshot = snapshot();
    setUrlEdit('');
    focusTitle();
  }

  function openPage() {
    var about = state.about;
    if (!about) {
      toast('소개 페이지를 아직 불러오지 못했습니다. 잠시 뒤 다시 해 주세요.', 'error');
      return;
    }
    state.editing = { kind: 'page', path: about.path, name: about.name, sha: about.sha, parsed: about.parsed };
    state.loadedBody = about.body || '';
    $('field-path').hidden = true;
    $('field-date').hidden = true;
    $('field-category').hidden = true;
    $('field-tags').hidden = true;
    $('page-note').hidden = false;
    $('editor-what').textContent = '소개 페이지 고치기';
    $('save-result').hidden = true;
    showView('editor');
    ensureEditor();
    fillForm(about);
    setMode('raw');
    setUrlEdit(about.path);
    window.scrollTo(0, 0);
  }

  function updateSlugPrefix() {
    var p = dateStamp($('f-date').value).split('-');
    $('slug-prefix').textContent = '/' + p.join('/') + '/';
  }

  function backToList() {
    if (state.busy) return;
    if (isDirty()) {
      openModal('저장하지 않고 나갈까요?', '고친 내용이 아직 저장되지 않았습니다.', '나가기', function () {
        state.formSnapshot = snapshot();
        setUrlEdit('');
        showView('list');
      });
      return;
    }
    setUrlEdit('');
    showView('list');
  }

  // ── 저장 ──────────────────────────────────────────────
  function setSaving(on) {
    state.busy = on;
    var label = on ? '저장 중…' : '저장';
    if ($('save-btn')) { $('save-btn').disabled = on; $('save-btn').textContent = label; }
    if ($('save-btn-2')) { $('save-btn-2').disabled = on; $('save-btn-2').textContent = label; }
    if ($('back-btn')) $('back-btn').disabled = on;
  }

  // 원본 서식이 실수로 사라지지 않았는지 확인합니다.
  function formCounts(text) {
    text = String(text || '');
    return {
      svg: (text.match(/<svg[\s>]/g) || []).length,
      figure: (text.match(/<figure[\s>]/g) || []).length,
      box: (text.match(/markdown="1"/g) || []).length,
      liquid: (text.match(/\{\{/g) || []).length,
      strong: (text.match(/\*\*/g) || []).length
    };
  }

  function lossReport(before, after) {
    var a = formCounts(before);
    var b = formCounts(after);
    var lost = [];
    if (b.svg < a.svg) lost.push('도해 ' + (a.svg - b.svg) + '개');
    if (b.figure < a.figure) lost.push('그림 틀 ' + (a.figure - b.figure) + '개');
    if (b.box < a.box) lost.push('풀이 상자 ' + (a.box - b.box) + '개');
    if (b.liquid < a.liquid) lost.push('이미지 주소 ' + (a.liquid - b.liquid) + '곳');
    if (b.strong * 2 < a.strong) lost.push('굵은 글씨 절반 이상');
    return lost;
  }

  function save() {
    if (state.busy || !state.editing) return;
    var f = collect();
    if (!f.title) { toast('제목을 넣어 주세요.', 'error'); $('f-title').focus(); return; }
    if (state.editing.kind === 'post' && !f.dateYaml) { toast('날짜를 넣어 주세요.', 'error'); $('f-date').focus(); return; }
    var body = currentBody();
    if (!body.replace(/\s+/g, '')) { toast('본문을 넣어 주세요.', 'error'); return; }
    if (!state.token) {
      toast('저장하려면 GitHub 토큰이 필요합니다.', 'error');
      promptToken(function () { save(); });
      return;
    }

    var lost = lossReport(state.loadedBody, body);
    if (lost.length) {
      openModal('서식이 빠졌습니다',
        lost.join(', ') + '이(가) 원본보다 적습니다.\n일부러 지운 것이 아니라면 「취소」를 누르고 원본(HTML) 탭에서 확인해 주세요.',
        '그래도 저장', function () { doSave(body, f); });
      return;
    }
    doSave(body, f);
  }

  function doSave(body, f) {
    if (state.busy || !state.editing) return;
    var path = state.editing.path;
    if (!path) {
      var slug = slugify($('f-path').value) || slugify(f.title) || ('post-' + Date.now());
      path = POSTS_DIR + '/' + dateStamp(f.dateInput) + '-' + slug + '.md';
    }

    var isPage = state.editing.kind === 'page';
    var titleOut = f.title;
    var headingOut = '';
    if (isPage && state.editing.parsed.data.heading) {
      // 소개 페이지는 화면 맨 위에 보이는 이름(heading)을 고칩니다.
      headingOut = f.title;
      titleOut = state.editing.parsed.data.title || f.title;
    } else {
      headingOut = state.editing.parsed.data.heading || '';
    }

    var text = buildFile(state.editing.parsed, {
      title: titleOut,
      heading: headingOut,
      date: isPage ? '' : f.dateYaml,
      categories: isPage ? [] : f.categories,
      tags: isPage ? [] : f.tags,
      description: f.description,
      body: body
    });

    var commitMsg = isPage
      ? '소개 페이지 고치기'
      : (state.editing.sha ? '글 고치기: ' : '새 글: ') + f.title;

    var payload = { message: commitMsg, content: textToB64(text), branch: BRANCH };
    if (state.editing.sha) payload.sha = state.editing.sha;

    setSaving(true);
    $('save-result').hidden = true;

    api('/contents/' + encodePath(path), { method: 'PUT', body: payload }).then(function (res) {
      state.editing.sha = res.content.sha;
      state.editing.path = res.content.path;
      state.editing.name = res.content.path.split('/').pop();
      state.editing.parsed.body = body;
      state.editing.parsed.data.title = titleOut;
      if (headingOut) state.editing.parsed.data.heading = headingOut;
      state.bodyOriginal = body;
      state.loadedBody = body;
      if (state.blocks) state.blocks.commit();
      $('field-path').hidden = true;
      $('editor-what').textContent = state.editing.kind === 'page' ? '소개 페이지 고치기' : '글 고치기';
      state.formSnapshot = snapshot();
      if (!isPage) setUrlEdit(state.editing.path);
      setSaving(false);

      var url = isPage ? (SITE + '/about/') : postUrl(state.editing.path);
      $('save-link').href = url;
      $('save-link').textContent = isPage ? '소개 페이지 보기' : '글 보기';
      $('save-result').hidden = false;
      window.setTimeout(function () {
        $('save-result').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);

      toast(isPage
        ? '저장했습니다. 약 1분 뒤 소개 페이지에 반영됩니다.'
        : '저장했습니다. 약 1분 뒤 블로그에 반영됩니다.');

      loadPosts();
      loadAbout();
    }).catch(function (err) {
      setSaving(false);
      toast(apiErrorText(err), 'error');
    });
  }

  function askDelete(post) {
    openModal('글 지우기', '「' + (post.data.title || post.name) + '」 글을 지울까요?\n지운 글은 되돌릴 수 없습니다.', '지우기', function () {
      doDelete(post);
    });
  }

  function doDelete(post) {
    if (!state.token) {
      toast('글을 지우려면 GitHub 토큰이 필요합니다.', 'error');
      promptToken(function () { doDelete(post); });
      return;
    }
    api('/contents/' + encodePath(post.path), {
      method: 'DELETE',
      body: {
        message: '글 지우기: ' + (post.data.title || post.name),
        sha: post.sha,
        branch: BRANCH
      }
    }).then(function () {
      toast('글을 지웠습니다. 약 1분 뒤 블로그에서 사라집니다.');
      if (state.editing && state.editing.path === post.path) {
        state.formSnapshot = '';
        showView('list');
        state.editing = null;
      }
      loadPosts();
    }).catch(function (err) {
      toast(apiErrorText(err), 'error');
    });
  }

  // ── 토큰 ──────────────────────────────────────────────
  function getToken() {
    try { return window.localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; }
  }
  function setToken(t) {
    try { window.localStorage.setItem(TOKEN_KEY, t); } catch (e) { /* 저장 못 해도 이번에는 씀 */ }
  }
  function clearToken() {
    try { window.localStorage.removeItem(TOKEN_KEY); } catch (e) { /* 무시 */ }
  }

  function renderToken() {
    var has = !!state.token;
    var badge = $('token-badge');
    if (has) {
      badge.textContent = '저장됨';
      badge.className = 'badge is-ok';
      $('token-saved').hidden = false;
      $('token-body').hidden = true;
      $('token-status').textContent = '이 브라우저에 토큰이 저장되어 있습니다.';
      $('token-card').classList.add('is-collapsed');
    } else {
      badge.textContent = '필요';
      badge.className = 'badge';
      $('token-saved').hidden = true;
      $('token-body').hidden = false;
      $('token-status').textContent = '처음 한 번만 넣으면 이 브라우저에서 계속 씁니다.';
      $('token-card').classList.remove('is-collapsed');
    }
  }

  function submitToken(ev) {
    if (ev) ev.preventDefault();
    var input = $('token-input');
    var t = (input.value || '').trim();
    if (!t) { toast('토큰을 붙여넣어 주세요.', 'error'); input.focus(); return; }
    var prev = state.token;
    state.token = t;
    input.disabled = true;
    api('').then(function () {
      setToken(t);
      input.value = '';
      renderToken();
      toast('토큰을 저장했습니다.');
      loadPosts();
      if (state.about === null) loadAbout();
    }).catch(function (err) {
      state.token = prev;
      toast(apiErrorText(err), 'error');
    }).then(function () {
      input.disabled = false;
    });
  }

  function checkSavedToken() {
    if (!state.token) return;
    api('').catch(function (err) {
      if (err && (err.status === 401 || err.status === 403)) {
        $('token-badge').textContent = '다시 확인';
        $('token-badge').className = 'badge is-warn';
        $('token-status').textContent = '저장된 토큰으로 저장소를 열지 못했습니다. 새 토큰을 넣어 주세요.';
        $('token-body').hidden = false;
        $('token-card').classList.remove('is-collapsed');
      }
    });
  }

  // ── 확인 창 ───────────────────────────────────────────
  var modalCallback = null;

  function openModal(title, text, okLabel, cb) {
    $('modal-title').textContent = title;
    $('modal-text').textContent = text;
    $('modal-ok').textContent = okLabel || '확인';
    modalCallback = cb || null;
    $('modal').hidden = false;
    $('modal-ok').focus();
  }

  function closeModal() {
    $('modal').hidden = true;
    modalCallback = null;
  }

  // 토큰이 없을 때: 작업을 잃지 않도록 그 자리에서 토큰을 받고 이어서 진행
  var tokenModalAfter = null;

  function promptToken(cb) {
    tokenModalAfter = cb || null;
    $('token-modal').hidden = false;
    $('token-modal-input').value = '';
    $('token-modal-input').focus();
  }

  function closeTokenModal() {
    $('token-modal').hidden = true;
    tokenModalAfter = null;
  }

  function submitModalToken(ev) {
    if (ev) ev.preventDefault();
    var input = $('token-modal-input');
    var t = (input.value || '').trim();
    if (!t) { toast('토큰을 붙여넣어 주세요.', 'error'); input.focus(); return; }
    var prev = state.token;
    state.token = t;
    input.disabled = true;
    api('').then(function () {
      setToken(t);
      renderToken();
      $('token-modal').hidden = true;
      input.value = '';
      toast('토큰을 저장했습니다.');
      var cb = tokenModalAfter;
      tokenModalAfter = null;
      loadPosts();
      if (cb) cb();
    }).catch(function (err) {
      state.token = prev;
      toast(apiErrorText(err), 'error');
    }).then(function () {
      input.disabled = false;
    });
  }

  // ── 시작 ──────────────────────────────────────────────
  function bind() {
    on($('token-form'), 'submit', submitToken);
    on($('token-change'), 'click', function () {
      $('token-body').hidden = false;
      $('token-saved').hidden = true;
      $('token-card').classList.remove('is-collapsed');
      $('token-input').focus();
    });
    on($('token-clear'), 'click', function () {
      clearToken();
      state.token = '';
      renderToken();
      toast('토큰을 지웠습니다. 이 브라우저에서는 글을 쓰려면 다시 넣어야 합니다.');
    });
    on($('refresh-btn'), 'click', function () { loadPosts(); loadAbout(); });
    on($('new-post-btn'), 'click', newPost);
    on($('back-btn'), 'click', backToList);
    on($('cancel-btn'), 'click', backToList);
    on($('save-btn'), 'click', save);
    on($('save-btn-2'), 'click', save);
    on($('save-again'), 'click', function () { hide($('save-result')); });
    on($('tab-wysiwyg'), 'click', function () { setMode('wysiwyg'); });
    on($('tab-raw'), 'click', function () { setMode('raw'); });
    on($('f-date'), 'change', updateSlugPrefix);
    on($('modal-cancel'), 'click', closeModal);
    on($('token-modal-form'), 'submit', submitModalToken);
    on($('token-modal-cancel'), 'click', closeTokenModal);
    on($('token-modal'), 'click', function (ev) {
      if (ev.target === $('token-modal')) closeTokenModal();
    });
    on($('modal-ok'), 'click', function () {
      var cb = modalCallback;
      closeModal();
      if (cb) cb();
    });
    on($('modal'), 'click', function (ev) {
      if (ev.target === $('modal')) closeModal();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        if (!$('token-modal').hidden) { closeTokenModal(); return; }
        if (!$('modal').hidden) { closeModal(); return; }
      }
      if ((ev.metaKey || ev.ctrlKey) && (ev.key === 's' || ev.key === 'S')) {
        if (!$('view-editor').hidden) { ev.preventDefault(); save(); }
      }
    });
    window.addEventListener('beforeunload', function (ev) {
      if (!$('view-editor').hidden && isDirty()) {
        ev.preventDefault();
        ev.returnValue = '';
      }
    });
  }

  // ── 주소(?edit=)와 글 바로 열기 ───────────────────────
  var EDIT_PATH_RE = /^(_posts\/[A-Za-z0-9._-]+\.(md|markdown)|about\.md)$/;

  function setUrlEdit(path) {
    try {
      var url = window.location.pathname + (path ? '?edit=' + encodeURIComponent(path) : '');
      window.history.replaceState(null, '', url);
    } catch (e) { /* 주소를 못 바꿔도 편집은 됩니다 */ }
  }

  function openPath(path) {
    toast('글을 불러오는 중…');
    api('/contents/' + encodePath(path) + '?ref=' + BRANCH).then(function (res) {
      var parsed = parseFile(b64ToText(res.content));
      var item = {
        kind: path === 'about.md' ? 'page' : 'post',
        path: res.path,
        name: res.path.split('/').pop(),
        sha: res.sha,
        parsed: parsed,
        data: parsed.data,
        body: parsed.body
      };
      if (item.kind === 'page') { state.about = item; openPage(); }
      else openPost(item);
      toast('불러왔습니다. 고친 뒤 「저장」을 눌러 주세요.');
    }).catch(function (err) {
      toast('글을 열지 못했습니다. ' + apiErrorText(err), 'error');
    });
  }

  function openFromUrl() {
    var path = '';
    try {
      var params = new URLSearchParams(window.location.search);
      path = params.get('edit') || '';
    } catch (e) { path = ''; }
    if (!path) return false;
    try { path = decodeURIComponent(path); } catch (e) { /* 그대로 */ }
    path = path.replace(/^\/+/, '');
    if (!EDIT_PATH_RE.test(path)) {
      toast('편집 주소가 올바르지 않습니다. 글 목록에서 골라 주세요.', 'error');
      return false;
    }
    openPath(path);
    return true;
  }

  function start() {
    if (!$('view-list')) return;
    state.token = getToken();
    renderToken();
    bind();
    loadAbout();
    openFromUrl();
    loadPosts();
    checkSavedToken();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  // 확인용(개발·점검): 화면에서 직접 함수를 불러 볼 수 있게 열어 둡니다.
  window.BlogAdmin = {
    state: state,
    parseFile: parseFile,
    buildFile: buildFile,
    splitFile: splitFile,
    slugify: slugify,
    postUrl: postUrl,
    currentBody: currentBody,
    setBody: setBody,
    setMode: setMode,
    save: save,
    openPath: openPath,
    loadPosts: loadPosts
  };
})();
