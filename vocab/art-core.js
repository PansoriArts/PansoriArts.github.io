/* 중학 영단어 이미지 학습 — 단어별 핵심 이미지 SVG 도우미
   모든 그림은 viewBox="0 0 320 200" 안에 그립니다. 글자·도형을 짧게 만들기 위한 도우미 모음. */
window.VOCAB_ART = window.VOCAB_ART || {};
window.VOCAB_ART_LIB = (function () {
  var FONT = "'Pretendard','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif";

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  /* 글자: T(x, y, 글, 크기, 색, 정렬, 굵기) */
  function T(x, y, s, size, fill, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" font-family="' + FONT + '" font-size="' + (size || 13) +
      '" font-weight="' + (weight || 800) + '" fill="' + (fill || '#1f2937') + '" text-anchor="' + (anchor || 'middle') +
      '">' + esc(s) + '</text>';
  }
  function R(x, y, w, h, fill, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 8 : rx) +
      '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function C(cx, cy, r, fill, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function E(cx, cy, rx, ry, fill, extra) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function L(x1, y1, x2, y2, stroke, sw, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke +
      '" stroke-width="' + (sw || 3) + '" stroke-linecap="round" ' + (extra || '') + '/>';
  }
  function P(d, fill, stroke, sw, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" ' +
      (stroke ? 'stroke="' + stroke + '" stroke-width="' + (sw || 3) + '" stroke-linecap="round" stroke-linejoin="round" ' : '') +
      (extra || '') + '/>';
  }
  function G(pts, fill, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  /* 화살표: 선 + 촉 */
  function A(x1, y1, x2, y2, color, sw) {
    var ang = Math.atan2(y2 - y1, x2 - x1), hl = 9 + (sw || 4) * 0.9;
    var a1 = ang + Math.PI - 0.48, a2 = ang + Math.PI + 0.48;
    return L(x1, y1, x2, y2, color, sw || 4) + G(
      x2 + ',' + y2 + ' ' + (x2 + hl * Math.cos(a1)).toFixed(1) + ',' + (y2 + hl * Math.sin(a1)).toFixed(1) +
      ' ' + (x2 + hl * Math.cos(a2)).toFixed(1) + ',' + (y2 + hl * Math.sin(a2)).toFixed(1), color);
  }
  /* 양쪽 화살표 */
  function A2(x1, y1, x2, y2, color, sw) {
    return A(x2, y2, x1, y1, color, sw) + A(x1, y1, x2, y2, color, sw);
  }
  /* 배경: 위아래 부드러운 색 그라데이션 (id는 단어마다 고유) */
  function bg(u, c1, c2) {
    var id = 'bg-' + u;
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="320" height="200" fill="url(#' + id + ')"/>';
  }
  /* 사람: 머리 + 몸통. by = 발이 닿는 높이 */
  function person(cx, by, color, opt) {
    opt = opt || {};
    var s = opt.s || 1, r = 12 * s, head = opt.head || color, sk = opt.skin || '#FCD9B6';
    return C(cx, by - 62 * s, r, sk) + R(cx - 16 * s, by - 62 * s + r + 2, 32 * s, 44 * s, color, 14 * s) +
      L(cx - 10 * s, by, cx - 10 * s, by - 4 * s, '#334155', 5 * s) + L(cx + 10 * s, by, cx + 10 * s, by - 4 * s, '#334155', 5 * s);
  }
  /* 말풍선 */
  function bubble(x, y, w, h, fill, tailX) {
    return R(x, y, w, h, fill, 14) + G((tailX - 9) + ',' + (y + h - 1) + ' ' + (tailX + 9) + ',' + (y + h - 1) + ' ' + tailX + ',' + (y + h + 13), fill);
  }
  /* 별 모양(반짝) */
  function star(cx, cy, r, fill) {
    var p = [];
    for (var i = 0; i < 10; i++) {
      var rr = (i % 2 === 0) ? r : r * 0.45, a = -Math.PI / 2 + i * Math.PI / 5;
      p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1));
    }
    return G(p.join(' '), fill);
  }
  /* 해 */
  function sun(cx, cy, r, fill) {
    var s = C(cx, cy, r, fill || '#FBBF24');
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += L(cx + Math.cos(a) * (r + 4), cy + Math.sin(a) * (r + 4), cx + Math.cos(a) * (r + 11), cy + Math.sin(a) * (r + 11), fill || '#FBBF24', 3.5);
    }
    return s;
  }
  /* 구름 */
  function cloud(cx, cy, s, fill) {
    s = s || 1;
    return C(cx - 20 * s, cy, 15 * s, fill) + C(cx, cy - 9 * s, 20 * s, fill) + C(cx + 21 * s, cy, 16 * s, fill) + R(cx - 34 * s, cy, 69 * s, 16 * s, fill, 8 * s);
  }
  function scene(u, c1, c2, inner) { return bg(u, c1, c2) + inner; }

  return { T: T, R: R, C: C, E: E, L: L, P: P, G: G, A: A, A2: A2, bg: bg, person: person, bubble: bubble, star: star, sun: sun, cloud: cloud, scene: scene };
})();
