/* ============================================================
   판소리아르츠 블로그 — 본문 블록 편집기 (WYSIWYG)
   ------------------------------------------------------------
   글 본문을 "블록"(문단·소제목·목록·인용·그림·풀이 상자·원본 HTML)으로
   나눠서, 블로그에서 보이는 모습 그대로 고칠 수 있게 합니다.

   가장 중요한 규칙
   · 사용자가 건드리지 않은 블록은 원본 글자(마크다운)를 **그대로** 씁니다.
     → 아무것도 고치지 않고 저장하면 본문이 1바이트도 달라지지 않습니다.
   · 도해(<svg>), 그림(<figure>), 목록(<ul>), 인용(<blockquote>) 같은
     원본 HTML 블록은 편집기에서 모습만 보여 주고 손대지 않습니다.
     (원본 보기 탭에서 고칩니다.)
   · <div class="tip" markdown="1"> 풀이 상자는 안의 글만 바로 고칠 수 있습니다.
   ============================================================ */
(function () {
  'use strict';

  var BLOCK_TAGS = ('div figure table blockquote ul ol dl p section article aside header footer nav ' +
    'svg iframe video audio pre hr details summary form picture').split(' ');
  var VOID_TAGS = { hr: 1, img: 1, br: 1, input: 1, source: 1, track: 1 };

  // ── 작은 도구 ─────────────────────────────────────────
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function closest(node, sel) {
    while (node && node !== document) {
      if (node.nodeType === 1 && node.matches(sel)) return node;
      node = node.parentNode;
    }
    return null;
  }

  function uid() { return 'b' + (Date.now().toString(36) + Math.random().toString(36).slice(2, 6)); }

  // 사이트에서 쓰는 Liquid 이미지 주소를 화면에 보이게 바꿉니다. (원본은 건드리지 않음)
  function resolveLiquid(html) {
    return String(html)
      .replace(/\{\{\s*'([^']+)'\s*\|\s*relative_url\s*\}\}/g, '$1')
      .replace(/\{\{\s*"([^"]+)"\s*\|\s*relative_url\s*\}\}/g, '$1')
      .replace(/\{\{\s*site\.url\s*\}\}/g, '')
      .replace(/\{\{\s*site\.baseurl\s*\}\}/g, '');
  }

  // ── 본문 → 블록 나누기 ────────────────────────────────
  function parseBody(body) {
    body = String(body == null ? '' : body);
    var lines = body.split('\n');
    var lineStart = [];
    var acc = 0;
    for (var k = 0; k < lines.length; k++) { lineStart.push(acc); acc += lines[k].length + 1; }
    var blocks = [];
    var prevEnd = 0;
    var i = 0;
    var n = lines.length;

    while (i < n) {
      if (!/^\s*$/.test(lines[i])) break;
      i++;
    }

    while (i < n) {
      if (/^\s*$/.test(lines[i])) { i++; continue; }
      var startLine = i;
      var s = lines[i].replace(/^ {0,3}/, '');
      var type = 'para';
      var tag = '';
      var level = 0;
      var m;

      if ((m = /^<([A-Za-z][A-Za-z0-9]*)(?=[\s/>])/.exec(s)) && BLOCK_TAGS.indexOf(m[1].toLowerCase()) >= 0) {
        tag = m[1].toLowerCase();
        type = 'html';
        i = scanHtml(lines, i, tag);
      } else if ((m = /^(#{1,6})\s+/.exec(s))) {
        level = m[1].length;
        type = 'heading';
        i++;
      } else if (/^([-*_])\s*(\1\s*){2,}$/.test(s)) {
        type = 'hr';
        i++;
      } else if (/^\s*([-*+]|\d+[.)])\s+/.test(lines[i])) {
        type = 'list';
        i = scanList(lines, i);
      } else if (/^\s*>/.test(lines[i])) {
        type = 'quote';
        i = scanQuote(lines, i);
      } else {
        i = scanPara(lines, i);
      }

      var raw = lines.slice(startLine, i).join('\n');
      var b = {
        uid: uid(),
        type: type,
        tag: tag,
        level: level,
        raw: raw,
        prefix: body.slice(prevEnd, lineStart[startLine]),
        dirty: false,
        el: null
      };
      if (type === 'html') classifyHtml(b);
      blocks.push(b);
      prevEnd = lineStart[i - 1] + lines[i - 1].length;
    }

    return { blocks: blocks, tail: body.slice(prevEnd) };
  }

  function scanHtml(lines, i, tag) {
    if (VOID_TAGS[tag]) return i + 1;
    var openRe = new RegExp('<' + tag + '(?=[\\s/>])', 'gi');
    var closeRe = new RegExp('</' + tag + '\\s*>', 'gi');
    var depth = 0;
    var n = lines.length;
    do {
      var l = lines[i] || '';
      var opens = (l.match(openRe) || []).length;
      var closes = (l.match(closeRe) || []).length;
      // <figure/> 처럼 스스로 닫는 꼴은 세지 않습니다.
      var selfClosed = (l.match(new RegExp('<' + tag + '(?=[^>]*?/>)', 'gi')) || []).length;
      depth += opens - selfClosed - closes;
      i++;
    } while (i < n && depth > 0);
    return i;
  }

  function scanList(lines, i) {
    var n = lines.length;
    while (i < n && lines[i].trim() && (/^\s*([-*+]|\d+[.)])\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) i++;
    return i;
  }

  function scanQuote(lines, i) {
    var n = lines.length;
    while (i < n && /^\s*>/.test(lines[i])) i++;
    return i;
  }

  function startsBlock(line) {
    var s = line.replace(/^ {0,3}/, '');
    if (/^#{1,6}\s+/.test(s)) return true;
    if (/^([-*_])\s*(\1\s*){2,}$/.test(s)) return true;
    if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) return true;
    if (/^\s*>/.test(line)) return true;
    var m = /^<([A-Za-z][A-Za-z0-9]*)(?=[\s/>])/.exec(s);
    if (m && BLOCK_TAGS.indexOf(m[1].toLowerCase()) >= 0) return true;
    return false;
  }

  function scanPara(lines, i) {
    var n = lines.length;
    var start = i;
    while (i < n && lines[i].trim()) {
      if (i > start && startsBlock(lines[i])) break;
      i++;
    }
    return i;
  }

  // HTML 블록의 성질 파악: 풀이 상자(안의 글을 고칠 수 있음)인지, 그냥 원본 HTML인지
  function classifyHtml(b) {
    var raw = b.raw;
    var m = /^<div\b([^>]*)>([\s\S]*)<\/div>\s*$/i.exec(raw);
    if (m && /\bmarkdown\s*=\s*["']1["']/i.test(m[1]) && m[2].indexOf('<') < 0) {
      b.type = 'box';
      b.openTag = raw.slice(0, raw.indexOf('>') + 1);
      b.inner = m[2].replace(/^\n+/, '').replace(/\s+$/, '');
    }
  }

  // ── 마크다운 → 화면(DOM) ─────────────────────────────
  function renderInline(container, src) {
    src = String(src == null ? '' : src);
    var i = 0;
    var n = src.length;
    var buf = '';
    function flush() { if (buf) { container.appendChild(document.createTextNode(buf)); buf = ''; } }

    while (i < n) {
      var c = src.charAt(i);

      if (c === '\\' && i + 1 < n) { buf += src.charAt(i + 1); i += 2; continue; }

      if (c === '*' && src.charAt(i + 1) === '*') {
        var end = src.indexOf('**', i + 2);
        if (end > i + 2) {
          flush();
          var st = el('strong');
          st.setAttribute('data-md', 'b');
          renderInline(st, src.slice(i + 2, end));
          container.appendChild(st);
          i = end + 2;
          continue;
        }
      }
      if (c === '*' && src.charAt(i + 1) !== ' ') {
        var e2 = src.indexOf('*', i + 1);
        if (e2 > i + 1) {
          flush();
          var em = el('em');
          em.setAttribute('data-md', 'i');
          renderInline(em, src.slice(i + 1, e2));
          container.appendChild(em);
          i = e2 + 1;
          continue;
        }
      }
      if (c === '!' && src.charAt(i + 1) === '[') {
        var mi = /^!\[([^\]]*)\]\(([^)\s]+)\)/.exec(src.slice(i));
        if (mi) {
          flush();
          var img = el('img');
          img.setAttribute('data-md', 'img');
          img.setAttribute('src', resolveLiquid(mi[2]));
          img.setAttribute('alt', mi[1]);
          container.appendChild(img);
          i += mi[0].length;
          continue;
        }
      }
      if (c === '[') {
        var ml = /^\[([^\]]*)\]\(([^)\s]+)\)/.exec(src.slice(i));
        if (ml) {
          flush();
          var a = el('a');
          a.setAttribute('data-md', 'a');
          a.setAttribute('href', resolveLiquid(ml[2]));
          if (/^https?:/i.test(ml[2])) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
          renderInline(a, ml[1]);
          container.appendChild(a);
          i += ml[0].length;
          continue;
        }
      }
      if (c === '`') {
        var ec = src.indexOf('`', i + 1);
        if (ec > i + 1) {
          flush();
          var code = el('code');
          code.setAttribute('data-md', 'c');
          code.textContent = src.slice(i + 1, ec);
          container.appendChild(code);
          i = ec + 1;
          continue;
        }
      }
      if (c === '<') {
        var mt = /^<([A-Za-z][A-Za-z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/.exec(src.slice(i));
        if (mt) {
          var tag = mt[1].toLowerCase();
          var whole = mt[0];
          var endPos = i + whole.length;
          if (!VOID_TAGS[tag] && !/\/>$/.test(whole)) {
            var cm = new RegExp('</' + tag + '\\s*>', 'i').exec(src.slice(endPos));
            if (cm) endPos = endPos + cm.index + cm[0].length;
            else endPos = i; // 짝이 없으면 그냥 글자로
          }
          if (endPos > i) {
            flush();
            appendRaw(container, src.slice(i, endPos));
            i = endPos;
            continue;
          }
        }
      }
      buf += c;
      i++;
    }
    flush();
  }

  function appendRaw(container, html) {
    var t = document.createElement('template');
    t.innerHTML = html;
    var first = t.content.firstChild;
    if (first && first.nodeType === 1) first.setAttribute('data-raw-html', '1');
    container.appendChild(document.importNode(t.content, true));
  }

  function renderParagraphs(container, md) {
    var parts = String(md == null ? '' : md).split(/\n{2,}/);
    parts.forEach(function (p) {
      if (!p.trim()) return;
      var pe = el('p');
      renderInline(pe, p.replace(/\n+$/, '').replace(/\n/g, '\n'));
      container.appendChild(pe);
    });
  }

  function parseListItems(raw) {
    var out = [];
    var ordered = false;
    var cur = null;
    String(raw).split('\n').forEach(function (line) {
      var m = /^\s*([-*+]|\d+[.)])\s+(.*)$/.exec(line);
      if (m) {
        if (/^\d/.test(m[1])) ordered = true;
        cur = { text: m[2] };
        out.push(cur);
      } else if (cur && /^\s+\S/.test(line)) {
        cur.text += ' ' + line.trim();
      }
    });
    return { items: out, ordered: ordered };
  }

  // ── 화면(DOM) → 마크다운 ─────────────────────────────
  function escMd(s) {
    return String(s)
      .replace(/\\/g, '\\\\')
      .replace(/([*`\[\]<])/g, '\\$1');
  }

  function inlineMd(node) {
    var out = '';
    var kids = node ? node.childNodes : [];
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i];
      if (n.nodeType === 3) { out += escMd(n.nodeValue); continue; }
      if (n.nodeType !== 1) continue;
      var tag = n.nodeName;
      if (tag === 'STRONG' || tag === 'B') out += '**' + inlineMd(n) + '**';
      else if (tag === 'EM' || tag === 'I') out += '*' + inlineMd(n) + '*';
      else if (tag === 'CODE' && n.getAttribute('data-md') === 'c') out += '`' + n.textContent + '`';
      else if (tag === 'A' && n.getAttribute('data-md') === 'a') out += '[' + inlineMd(n) + '](' + (n.getAttribute('href') || '') + ')';
      else if (tag === 'IMG' && n.getAttribute('data-md') === 'img') out += '![' + (n.getAttribute('alt') || '') + '](' + (n.getAttribute('src') || '') + ')';
      else if (tag === 'BR') out += '  \n';
      else if (tag === 'DIV' || tag === 'P') {
        var inner = inlineMd(n);
        if (!inner) continue;
        out += (out && !/\n$/.test(out) ? '\n\n' : '') + inner;
      } else out += n.outerHTML;
    }
    return out;
  }

  function fixParaStart(md) {
    if (/^([#>+-]|\d+[.)]\s)/.test(md)) return '\\' + md;
    return md;
  }

  // ── 편집기 본체 ───────────────────────────────────────
  function Editor(host, opts) {
    this.host = host;
    this.opts = opts || {};
    this.blocks = [];
    this.tail = '';
    this.structDirty = false;
    this.lastBlock = null;
    this.build();
  }

  Editor.prototype.onChange = function () {
    if (typeof this.opts.onChange === 'function') this.opts.onChange();
  };

  Editor.prototype.build = function () {
    var self = this;
    this.host.innerHTML = '';
    this.host.className = 'blk-editor';

    var bar = el('div', 'blk-toolbar');
    bar.innerHTML =
      '<div class="blk-tgroup">' +
      '<button type="button" class="blk-tool" data-act="h2" title="소제목">소제목</button>' +
      '<button type="button" class="blk-tool" data-act="h3" title="작은 제목">작은 제목</button>' +
      '<button type="button" class="blk-tool" data-act="para" title="보통 글">보통 글</button>' +
      '</div>' +
      '<div class="blk-tgroup">' +
      '<button type="button" class="blk-tool is-icon" data-act="bold" title="굵게"><b>가</b></button>' +
      '<button type="button" class="blk-tool is-icon" data-act="italic" title="기울임"><span style="font-style:italic">가</span></button>' +
      '<button type="button" class="blk-tool" data-act="link" title="링크">링크</button>' +
      '</div>' +
      '<div class="blk-tgroup">' +
      '<button type="button" class="blk-tool" data-act="list" title="목록">목록</button>' +
      '<button type="button" class="blk-tool" data-act="quote" title="인용">인용</button>' +
      '</div>' +
      '<div class="blk-tgroup">' +
      '<button type="button" class="blk-tool" data-act="photo" title="사진 넣기">사진</button>' +
      '<button type="button" class="blk-tool" data-act="box" title="쉬운 풀이 상자 넣기">풀이 상자</button>' +
      '<button type="button" class="blk-tool" data-act="hr" title="구분선">구분선</button>' +
      '</div>';
    this.host.appendChild(bar);
    this.bar = bar;

    this.body = el('div', 'blk-body');
    this.host.appendChild(this.body);

    var foot = el('div', 'blk-foot');
    var add = el('button', 'blk-add', '＋ 문단 이어 쓰기');
    add.type = 'button';
    add.addEventListener('click', function () {
      var idx = self.blocks.length;
      self.insertBlock('para', null, '');
      self.focusBlock(self.blocks.length - 1);
    });
    foot.appendChild(add);
    this.host.appendChild(foot);

    this.photo = el('input');
    this.photo.type = 'file';
    this.photo.accept = 'image/*';
    this.photo.multiple = true;
    this.photo.hidden = true;
    this.host.appendChild(this.photo);
    this.photo.addEventListener('change', function (ev) { self.onPhotoPicked(ev); });

    bar.addEventListener('mousedown', function (ev) {
      if (closest(ev.target, '.blk-tool')) ev.preventDefault();
    });
    bar.addEventListener('click', function (ev) {
      var btn = closest(ev.target, '.blk-tool');
      if (!btn) return;
      self.runTool(btn.getAttribute('data-act'));
    });

    this.body.addEventListener('input', function (ev) {
      self.markDirtyFrom(ev.target);
    });
    this.body.addEventListener('beforeinput', function (ev) {
      self.markDirtyFrom(ev.target);
    });
    this.body.addEventListener('focusin', function (ev) {
      var wrap = closest(ev.target, '.blk');
      if (wrap) self.lastBlock = self.byUid(wrap.getAttribute('data-uid'));
    });
    this.body.addEventListener('keydown', function (ev) { self.onKeydown(ev); });
    this.body.addEventListener('paste', function (ev) { self.onPaste(ev); });
    this.body.addEventListener('click', function (ev) {
      var mb = closest(ev.target, '.blk-menu');
      if (mb) { ev.preventDefault(); self.openMenu(mb); }
    });
  };

  Editor.prototype.markDirtyFrom = function (target) {
    var wrap = closest(target, '.blk');
    if (!wrap) return;
    var b = this.byUid(wrap.getAttribute('data-uid'));
    if (!b) return;
    b.dirty = true;
    this.lastBlock = b;
    this.onChange();
  };

  Editor.prototype.byUid = function (u) {
    for (var i = 0; i < this.blocks.length; i++) if (this.blocks[i].uid === u) return this.blocks[i];
    return null;
  };

  Editor.prototype.indexOf = function (b) { return this.blocks.indexOf(b); };

  // ── 블록 DOM 만들기 ───────────────────────────────────
  Editor.prototype.renderBlock = function (b) {
    var self = this;
    var wrap = el('div', 'blk');
    wrap.className = 'blk blk-t-' + b.type;
    wrap.setAttribute('data-uid', b.uid);

    var tools = el('div', 'blk-tools');
    var mb = el('button', 'blk-menu', '⋮');
    mb.type = 'button';
    mb.setAttribute('title', '이 블록 다루기');
    tools.appendChild(mb);
    wrap.appendChild(tools);

    var content;
    if (b.type === 'html') {
      wrap.classList.add('is-protected');
      content = el('div', 'blk-html');
      content.setAttribute('contenteditable', 'false');
      content.innerHTML = resolveLiquid(b.raw);
      var badge = el('span', 'blk-badge', '도해·원본 서식 · 원본 보기에서 고칩니다');
      wrap.appendChild(badge);
    } else if (b.type === 'box') {
      content = el('div', 'blk-box');
      var cm = /class\s*=\s*["']([^"']*)["']/.exec(b.openTag);
      content.className = 'blk-box ' + (cm ? cm[1] : '');
      content.setAttribute('contenteditable', 'true');
      renderParagraphs(content, b.inner);
    } else if (b.type === 'heading') {
      content = el('h' + Math.min(6, Math.max(2, b.level)));
      content.setAttribute('contenteditable', 'true');
      renderInline(content, b.raw.replace(/^#{1,6}\s+/, ''));
    } else if (b.type === 'list') {
      var parsed = parseListItems(b.raw);
      content = el(parsed.ordered ? 'ol' : 'ul');
      content.setAttribute('contenteditable', 'true');
      parsed.items.forEach(function (it) {
        var li = el('li');
        renderInline(li, it.text);
        content.appendChild(li);
      });
    } else if (b.type === 'quote') {
      content = el('blockquote');
      content.setAttribute('contenteditable', 'true');
      var qtxt = String(b.raw).split('\n').map(function (l) { return l.replace(/^\s*>\s?/, ''); }).join(' ');
      var qp = el('p');
      renderInline(qp, qtxt);
      content.appendChild(qp);
    } else if (b.type === 'hr') {
      content = el('hr', 'blk-hr');
      content.setAttribute('contenteditable', 'false');
    } else {
      content = el('p');
      content.setAttribute('contenteditable', 'true');
      b.type = 'para';
      renderInline(content, b.raw);
      if (!content.childNodes.length) {
        content.appendChild(document.createElement('br'));
      }
    }
    wrap.appendChild(content);
    b.el = wrap;
    b.content = content;
    return wrap;
  };

  Editor.prototype.renderAll = function (focusUid) {
    var self = this;
    this.body.innerHTML = '';
    if (!this.blocks.length) {
      var blank = { uid: uid(), type: 'para', raw: '', prefix: '', dirty: true, level: 0, tag: '' };
      this.blocks.push(blank);
      this.structDirty = true;
    }
    this.blocks.forEach(function (b) { self.body.appendChild(self.renderBlock(b)); });
  };

  Editor.prototype.setMarkdown = function (text) {
    var parsed = parseBody(text);
    this.blocks = parsed.blocks;
    this.tail = parsed.tail;
    this.structDirty = false;
    this.lastBlock = null;
    this.renderAll();
    this.onChange();
  };

  Editor.prototype.serializeBlock = function (b) {
    var self = this;
    switch (b.type) {
      case 'heading':
        return (new Array(Math.min(6, Math.max(2, b.level)) + 1)).join('#') + ' ' + inlineMd(b.content).trim();
      case 'list': {
        var li = b.content.querySelectorAll('li');
        var ordered = b.content.nodeName === 'OL';
        var out = [];
        for (var i = 0; i < li.length; i++) {
          var t = inlineMd(li[i]).replace(/\s+$/, '');
          out.push((ordered ? (i + 1) + '. ' : '- ') + t);
        }
        return out.join('\n') || '- ';
      }
      case 'quote': {
        var ps = b.content.querySelectorAll('p');
        var lines = [];
        for (var j = 0; j < ps.length; j++) {
          var t2 = inlineMd(ps[j]).trim();
          if (t2) lines.push(t2);
        }
        if (!lines.length) lines.push(inlineMd(b.content).trim());
        return lines.map(function (l) { return '> ' + l; }).join('\n');
      }
      case 'hr':
        return '---';
      case 'box': {
        var parts = [];
        var cps = b.content.querySelectorAll('p');
        if (cps.length) {
          for (var k = 0; k < cps.length; k++) {
            var t3 = inlineMd(cps[k]).replace(/\s+$/, '');
            if (t3.trim()) parts.push(t3);
          }
        } else {
          var t4 = inlineMd(b.content).trim();
          if (t4) parts.push(t4);
        }
        var open = b.openTag || '<div class="tip" markdown="1">';
        return open + '\n' + parts.join('\n\n') + '\n</div>';
      }
      case 'html':
        return b.raw;
      default:
        return fixParaStart(inlineMd(b.content).replace(/\s+$/, ''));
    }
  };

  Editor.prototype.getMarkdown = function () {
    var out = '';
    for (var i = 0; i < this.blocks.length; i++) {
      var b = this.blocks[i];
      out += b.prefix + (b.dirty ? this.serializeBlock(b) : b.raw);
    }
    return out + this.tail;
  };

  Editor.prototype.isDirty = function () {
    if (this.structDirty) return true;
    for (var i = 0; i < this.blocks.length; i++) if (this.blocks[i].dirty) return true;
    return false;
  };

  Editor.prototype.markClean = function () {
    var self = this;
    this.blocks.forEach(function (b) {
      if (b.dirty) { b.raw = self.serializeBlock(b); b.dirty = false; }
    });
    this.structDirty = false;
  };

  Editor.prototype.commit = function () { this.markClean(); };

  // ── 블록 넣기 / 고치기 ────────────────────────────────
  Editor.prototype.makeBlock = function (type, text) {
    var b = {
      uid: uid(), type: type, raw: text || '', prefix: '\n\n',
      dirty: true, level: type === 'h3' ? 3 : 2, tag: ''
    };
    if (type === 'h2' || type === 'h3') { b.type = 'heading'; b.level = type === 'h3' ? 3 : 2; b.raw = text || ''; }
    if (type === 'box') {
      b.type = 'box';
      b.openTag = '<div class="tip" markdown="1">';
      b.inner = text || '';
      b.raw = b.openTag + '\n' + b.inner + '\n</div>';
    }
    if (type === 'hr') { b.type = 'hr'; b.raw = '---'; }
    return b;
  };

  Editor.prototype.insertBlock = function (type, afterIdx, text) {
    var b = this.makeBlock(type, text);
    var idx = (afterIdx == null) ? this.blocks.length : afterIdx + 1;
    if (idx > this.blocks.length) idx = this.blocks.length;
    if (idx > 0 && this.blocks.length) {
      var prev = this.blocks[idx - 1];
      if (prev) { b.prefix = '\n\n'; }
    } else b.prefix = this.blocks.length ? '\n\n' : '';
    this.blocks.splice(idx, 0, b);
    var node = this.renderBlock(b);
    if (idx >= this.blocks.length - 1 || idx >= this.body.children.length) this.body.appendChild(node);
    else this.body.insertBefore(node, this.body.children[idx]);
    this.structDirty = true;
    this.onChange();
    return b;
  };

  Editor.prototype.removeBlock = function (b) {
    var idx = this.indexOf(b);
    if (idx < 0) return;
    if (this.blocks.length === 1) {
      // 마지막 하나는 비우기만 합니다.
      b.type = 'para'; b.raw = ''; b.dirty = true;
      var node = this.renderBlock(b);
      this.body.replaceChild(node, this.body.children[idx]);
      this.structDirty = true;
      this.onChange();
      return;
    }
    this.blocks.splice(idx, 1);
    if (b.el && b.el.parentNode) b.el.parentNode.removeChild(b.el);
    this.structDirty = true;
    this.onChange();
  };

  Editor.prototype.focusBlock = function (idx) {
    var b = this.blocks[idx];
    if (!b || !b.content) return;
    var target = b.content;
    if (!target.getAttribute('contenteditable') || target.getAttribute('contenteditable') === 'false') target = b.el;
    try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
    var sel = window.getSelection();
    var r = document.createRange();
    r.selectNodeContents(b.content || target);
    r.collapse(false);
    sel.removeAllRanges();
    sel.addRange(r);
  };

  Editor.prototype.plainText = function (b) {
    if (!b.content) return '';
    var i, out = [];
    if (b.type === 'list') {
      var li = b.content.querySelectorAll('li');
      for (i = 0; i < li.length; i++) out.push(inlineMd(li[i]).trim());
      return out.join('\n');
    }
    if (b.type === 'quote') {
      var ps = b.content.querySelectorAll('p');
      for (i = 0; i < ps.length; i++) out.push(inlineMd(ps[i]).trim());
      if (!out.length) out.push(inlineMd(b.content).trim());
      return out.join('\n');
    }
    if (b.type === 'box') {
      var cps = b.content.querySelectorAll('p');
      for (i = 0; i < cps.length; i++) out.push(inlineMd(cps[i]).trim());
      return out.join('\n');
    }
    return inlineMd(b.content).trim();
  };

  Editor.prototype.setType = function (b, type) {
    var idx = this.indexOf(b);
    if (idx < 0) return;
    var text = this.plainText(b);
    var lines = text.split('\n');
    var body = text;
    if (type === 'para' || type === 'h2' || type === 'h3') body = lines.join(' ');
    if (type === 'list') body = lines.map(function (l) { return '- ' + l.replace(/^\s*[-*+]\s*/, ''); }).join('\n');
    if (type === 'quote') body = lines.map(function (l) { return '> ' + l.replace(/^\s*>\s*/, ''); }).join('\n');
    var nb = this.makeBlock(type, body);
    nb.uid = b.uid;
    nb.prefix = b.prefix;
    this.blocks[idx] = nb;
    var node = this.renderBlock(nb);
    if (b.el && b.el.parentNode) b.el.parentNode.replaceChild(node, b.el);
    this.structDirty = true;
    this.onChange();
    this.focusBlock(idx);
  };

  // ── 도구 막대 동작 ────────────────────────────────────
  Editor.prototype.editableTarget = function () {
    var sel = window.getSelection();
    if (sel && sel.rangeCount) {
      var node = sel.getRangeAt(0).startContainer;
      var ed = closest(node, '[contenteditable="true"]');
      if (ed) return closest(ed, '.blk');
    }
    if (this.lastBlock && this.lastBlock.el) return this.lastBlock.el;
    return null;
  };

  Editor.prototype.exec = function (cmd, val) {
    try { document.execCommand('styleWithCSS', false, false); } catch (e) { /* 무시 */ }
    document.execCommand(cmd, false, val == null ? undefined : val);
  };

  Editor.prototype.runTool = function (act) {
    var self = this;
    var wrap = this.editableTarget();
    var b = wrap ? this.byUid(wrap.getAttribute('data-uid')) : null;

    if (act === 'photo') { this.photo.click(); return; }

    if (act === 'h2' || act === 'h3' || act === 'para') {
      if (!b) { b = this.insertBlock(act === 'para' ? 'para' : act, null, ''); }
      else if (b.type === 'html') { b = this.insertBlock(act === 'para' ? 'para' : act, this.indexOf(b), ''); }
      else this.setType(b, act);
      this.focusBlock(this.indexOf(b));
      return;
    }
    if (act === 'list' || act === 'quote') {
      if (!b) b = this.insertBlock(act, null, '');
      else if (b.type === 'html') b = this.insertBlock(act, this.indexOf(b), '');
      else this.setType(b, act);
      this.focusBlock(this.indexOf(b));
      return;
    }
    if (act === 'box') {
      var idx = b ? this.indexOf(b) : this.blocks.length - 1;
      var nb = this.insertBlock('box', idx, '여기에 쉬운 풀이를 적어 주세요.');
      this.focusBlock(this.indexOf(nb));
      return;
    }
    if (act === 'hr') {
      var hi = b ? this.indexOf(b) : this.blocks.length - 1;
      this.insertBlock('hr', hi, '');
      return;
    }
    if (!b) { this.body.focus(); return; }
    if (b.content && b.content.getAttribute('contenteditable') === 'false') return;

    if (act === 'bold') { this.exec('bold'); b.dirty = true; this.onChange(); return; }
    if (act === 'italic') { this.exec('italic'); b.dirty = true; this.onChange(); return; }
    if (act === 'link') {
      var url = window.prompt('링크 주소를 넣어 주세요. (예: /posts/ 또는 https://...)', '');
      if (!url) return;
      this.exec('createLink', url);
      var links = b.content.querySelectorAll('a:not([data-md])');
      for (var i = 0; i < links.length; i++) links[i].setAttribute('data-md', 'a');
      b.dirty = true; this.onChange();
    }
  };

  Editor.prototype.onPhotoPicked = function (ev) {
    var self = this;
    var files = Array.prototype.slice.call(ev.target.files || []);
    ev.target.value = '';
    if (!files.length) return;
    if (typeof this.opts.onImage !== 'function') return;
    var chain = Promise.resolve();
    files.forEach(function (file) {
      chain = chain.then(function () {
        return self.opts.onImage(file).then(function (url) {
          var name = (file.name || '사진').replace(/[[\]]/g, '');
          var b = self.insertBlock('para', self.lastBlock ? self.indexOf(self.lastBlock) : null, '![' + name + '](' + url + ')');
          self.lastBlock = b;
        });
      });
    });
    chain.catch(function (err) {
      if (self.opts.onError) self.opts.onError(err);
    });
  };

  // ── 키보드 ────────────────────────────────────────────
  Editor.prototype.onKeydown = function (ev) {
    var self = this;
    if (ev.isComposing) return;
    var wrap = closest(ev.target, '.blk');
    if (!wrap) return;
    var b = this.byUid(wrap.getAttribute('data-uid'));
    if (!b) return;
    var editable = closest(ev.target, '[contenteditable="true"]');
    if (!editable) return;

    if (ev.key === 'Enter' && !ev.shiftKey) {
      if (b.type === 'list') return;            // 브라우저가 새 목록 항목을 만듭니다
      if (b.type === 'box' || b.type === 'quote') {
        // 상자·인용 안에서는 새 문단
        ev.preventDefault();
        this.exec('insertParagraph');
        return;
      }
      if (b.type === 'heading' || b.type === 'para') {
        ev.preventDefault();
        this.splitBlock(b, editable);
        return;
      }
    }

    if (ev.key === 'Backspace') {
      var text = (b.content ? b.content.textContent : '').replace(/\u200b/g, '').trim();
      var hasImg = b.content && b.content.querySelector('img');
      if (!text && !hasImg && b.type !== 'html') {
        ev.preventDefault();
        var idx = this.indexOf(b);
        this.removeBlock(b);
        if (this.blocks.length) this.focusBlock(Math.max(0, Math.min(idx - 1, this.blocks.length - 1)));
        return;
      }
    }
  };

  Editor.prototype.splitBlock = function (b, editable) {
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    var range = sel.getRangeAt(0);
    if (!editable.contains(range.startContainer)) return;

    var after = document.createRange();
    after.setStart(range.startContainer, range.startOffset);
    after.setEnd(editable, editable.childNodes.length);
    var frag = after.extractContents();

    var idx = this.indexOf(b);
    var nb = {
      uid: uid(), type: 'para', raw: '', prefix: '\n\n', dirty: true, level: 0, tag: ''
    };
    var tmp = el('p');
    tmp.appendChild(frag);
    var text = inlineMd(tmp);
    nb.raw = text;

    this.blocks.splice(idx + 1, 0, nb);

    // 원래 블록의 남은 내용을 마크다운으로 다시 반영
    b.dirty = true;
    if (b.type === 'heading') {
      b.raw = (new Array(b.level + 1)).join('#') + ' ' + inlineMd(editable).trim();
    } else {
      b.raw = fixParaStart(inlineMd(editable).replace(/\s+$/, ''));
    }

    var node = this.renderBlock(nb);
    if (b.el && b.el.parentNode) b.el.parentNode.insertBefore(node, b.el.nextSibling);
    else this.body.appendChild(node);

    // 빈 문단이면 빈 줄 표시용 <br>을 넣습니다
    if (!nb.content.childNodes.length) nb.content.appendChild(document.createElement('br'));

    this.structDirty = true;
    this.onChange();

    try {
      nb.content.focus();
      var r = document.createRange();
      r.selectNodeContents(nb.content);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
    } catch (e) { /* 무시 */ }
    this.lastBlock = nb;
  };

  Editor.prototype.onPaste = function (ev) {
    var text = '';
    try {
      text = (ev.clipboardData || window.clipboardData).getData('text/plain') || '';
    } catch (e) { return; }
    if (!text) return;
    ev.preventDefault();
    var self = this;
    var parts = text.replace(/\r\n/g, '\n').split(/\n{2,}/);
    parts.forEach(function (p, i) {
      var clean = p.replace(/\n+/g, ' ');
      if (i === 0) {
        self.exec('insertText', clean);
      } else {
        var wrap = closest(window.getSelection().anchorNode, '.blk');
        var b = wrap ? self.byUid(wrap.getAttribute('data-uid')) : null;
        var nb = self.insertBlock('para', b ? self.indexOf(b) : null, '');
        renderInline(nb.content, clean);
        nb.content.normalize();
      }
    });
  };

  // ── 블록 메뉴 ─────────────────────────────────────────
  Editor.prototype.openMenu = function (btn) {
    var self = this;
    var wrap = closest(btn, '.blk');
    var b = this.byUid(wrap.getAttribute('data-uid'));
    if (!b) return;
    if (this.menu) { this.menu.parentNode && this.menu.parentNode.removeChild(this.menu); this.menu = null; }

    var menu = el('div', 'blk-pop');
    var items = [];
    items.push({ label: '위로 올리기', fn: function () { self.move(b, -1); } });
    items.push({ label: '아래로 내리기', fn: function () { self.move(b, 1); } });
    if (b.type === 'para') items.push({ label: '소제목으로', fn: function () { self.setType(b, 'h2'); } });
    if (b.type === 'heading') items.push({ label: '보통 글로', fn: function () { self.setType(b, 'para'); } });
    items.push({ label: '이 블록 지우기', fn: function () { self.removeBlock(b); }, danger: true });

    items.forEach(function (it) {
      var bi = el('button', 'blk-pop-item' + (it.danger ? ' is-danger' : ''), it.label);
      bi.type = 'button';
      bi.addEventListener('click', function () {
        self.closeMenu();
        it.fn();
      });
      menu.appendChild(bi);
    });

    document.body.appendChild(menu);
    var r = btn.getBoundingClientRect();
    menu.style.top = (window.scrollY + r.bottom + 6) + 'px';
    menu.style.left = Math.max(8, Math.min(window.innerWidth - menu.offsetWidth - 8, window.scrollX + r.left - 120)) + 'px';
    this.menu = menu;
    this.menuBlock = b;
  };

  Editor.prototype.closeMenu = function () {
    if (this.menu && this.menu.parentNode) this.menu.parentNode.removeChild(this.menu);
    this.menu = null;
  };

  Editor.prototype.move = function (b, dir) {
    var i = this.indexOf(b);
    var j = i + dir;
    if (i < 0 || j < 0 || j >= this.blocks.length) return;
    this.blocks.splice(i, 1);
    this.blocks.splice(j, 0, b);
    var node = b.el;
    var ref = this.body.children[j];
    if (dir < 0) this.body.insertBefore(node, this.body.children[j]);
    else {
      if (this.body.children[j + 1]) this.body.insertBefore(node, this.body.children[j + 1]);
      else this.body.appendChild(node);
    }
    this.structDirty = true;
    this.onChange();
  };

  // ── 공개 ──────────────────────────────────────────────
  window.BlogBlocks = {
    create: function (host, opts) { return new Editor(host, opts); },
    parseBody: parseBody,
    resolveLiquid: resolveLiquid
  };
})();
