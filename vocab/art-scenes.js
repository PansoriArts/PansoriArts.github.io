/* 중학 영단어 v2 — 조합형 장면 SVG 라이브러리
   모든 그림은 viewBox="0 0 320 200" 안에 그립니다.
   카테고리 색 + 개념 장면(85종) + 단어별 랜덤 장식 + 캡션으로 모든 확장 단어에 그림을 만들어 줍니다. */
(function () {
  var K = window.VOCAB_ART_LIB;
  if (!K) return;
  var T = K.T, R = K.R, C = K.C, E = K.E, L = K.L, P = K.P, G = K.G, A = K.A, star = K.star, sun = K.sun, cloud = K.cloud;

  var PAL = {
    polysemy: ['#EEF2FF', '#E0E7FF', '#4F46E5', '#312E81', '#6366F1'],
    emotion: ['#FFF1F2', '#FFE4E6', '#E11D48', '#9F1239', '#FB7185'],
    thought: ['#E0F2FE', '#BAE6FD', '#0284C7', '#075985', '#38BDF8'],
    relation: ['#FFF7ED', '#FFEDD5', '#D97706', '#92400E', '#F59E0B'],
    growth: ['#ECFDF5', '#D1FAE5', '#059669', '#065F46', '#34D399'],
    society: ['#F5F3FF', '#EDE9FE', '#7C3AED', '#5B21B6', '#A78BFA'],
    school: ['#EFF6FF', '#DBEAFE', '#2563EB', '#1E40AF', '#60A5FA'],
    placetime: ['#ECFEFF', '#CFFAFE', '#0891B2', '#155E75', '#22D3EE'],
    bodyhealth: ['#F0FDF4', '#DCFCE7', '#16A34A', '#166534', '#4ADE80'],
    foodshop: ['#FFF7ED', '#FFEDD5', '#EA580C', '#9A3412', '#FB923C'],
    culturetech: ['#FAF5FF', '#F3E8FF', '#9333EA', '#6B21A8', '#C084FC'],
    naturework: ['#F7FEE7', '#ECFCCB', '#65A30D', '#3F6212', '#A3E635']
  };

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  var W = '#FFFFFF', INK = '#1F2937', SKY = '#38BDF8', GRN = '#22C55E', RED = '#EF4444', YEL = '#FBBF24', ORG = '#F97316', PINK = '#F472B6', PUR = '#A78BFA', BLU = '#3B82F6', BRN = '#A16207', GRAY = '#94A3B8', DARK = '#334155';

  /* 사람 (단순 실루엣) */
  function pp(cx, by, col, s, head) {
    s = s || 1;
    return C(cx, by - 58 * s, 11 * s, head || '#FCD9B6') + R(cx - 14 * s, by - 44 * s, 28 * s, 42 * s, col, 12 * s) +
      L(cx - 8 * s, by, cx - 8 * s, by - 3 * s, DARK, 5 * s) + L(cx + 8 * s, by, cx + 8 * s, by - 3 * s, DARK, 5 * s);
  }
  function book(x, y, col, acc) {
    return P('M' + x + ',' + (y + 12) + ' Q' + (x + 28) + ',' + (y + 4) + ' ' + (x + 56) + ',' + (y + 12) + ' L' + (x + 56) + ',' + (y + 52) + ' Q' + (x + 28) + ',' + (y + 44) + ' ' + x + ',' + (y + 52) + ' Z', col, acc, 3) +
      P('M' + (x + 56) + ',' + (y + 12) + ' Q' + (x + 84) + ',' + (y + 4) + ' ' + (x + 112) + ',' + (y + 12) + ' L' + (x + 112) + ',' + (y + 52) + ' Q' + (x + 84) + ',' + (y + 44) + ' ' + (x + 56) + ',' + (y + 52) + ' Z', col, acc, 3) +
      L(x + 56, y + 12, x + 56, y + 52, acc, 3);
  }
  function balloonShape(cx, cy, col) {
    return E(cx, cy, 20, 24, col) + G(cx + ',' + (cy + 34) + ' ' + (cx - 5) + ',' + (cy + 25) + ' ' + (cx + 5) + ',' + (cy + 25), col) +
      P('M' + cx + ',' + (cy + 34) + ' Q' + (cx + 8) + ',' + (cy + 48) + ' ' + (cx - 2) + ',' + (cy + 60), 'none', GRAY, 2);
  }

  var S = {};

  S.book = function (p) { return book(100, 60, '#DBEAFE', p.ink) + L(156, 74, 186, 56, p.ink, 3) + L(156, 86, 190, 78, p.ink, 3) + C(214, 58, 13, '#FDE68A') + P('M201,58 Q214,44 227,58 Q214,72 201,58 Z', 'none', '#B45309', 2.5) + C(214, 58, 4, p.ink); };
  S.pencil = function (p) { return R(70, 44, 130, 24, '#FDE68A', 5) + G('200,44 230,56 200,68', '#FCD9B6') + G('222,52 230,56 222,60', p.ink) + R(70, 44, 18, 24, PINK, 5) + L(80, 90, 230, 110, p.ink, 3) + R(84, 112, 160, 24, W, 6) + L(100, 122, 200, 122, GRAY, 2.5) + L(100, 130, 170, 130, GRAY, 2.5); };
  S.backpack = function (p) { return P('M110,64 Q160,40 210,64 L216,148 Q160,160 104,148 Z', p.acc, p.deep, 4) + P('M128,62 Q160,84 192,62', 'none', W, 5) + R(130, 104, 60, 34, W, 10, 'opacity="0.9"') + L(160, 104, 160, 138, p.ink, 3) + R(104, 80, 16, 50, p.deep, 8) + R(200, 80, 16, 50, p.deep, 8); };
  S.school = function (p) { return R(74, 74, 172, 80, '#FDE68A', 8) + G('64,76 160,34 256,76', p.ink) + R(146, 112, 28, 42, BRN, 4) + R(92, 94, 22, 22, '#BFDBFE', 4) + R(206, 94, 22, 22, '#BFDBFE', 4) + R(120, 94, 22, 22, '#BFDBFE', 4) + R(178, 94, 22, 22, '#BFDBFE', 4) + L(160, 34, 160, 12, GRAY, 3) + G('160,12 182,18 160,24', RED); };
  S.classroom = function (p) { return R(54, 34, 212, 72, '#166534', 8) + R(62, 42, 196, 56, '#14532D', 4) + L(80, 60, 200, 60, W, 4) + L(80, 76, 160, 76, '#BBF7D0', 4) + R(96, 126, 128, 16, BRN, 5) + L(112, 142, 108, 160, BRN, 5) + L(208, 142, 212, 160, BRN, 5) + R(138, 112, 44, 16, '#FDE68A', 4); };
  S.test = function (p) { return R(104, 36, 112, 124, W, 8, 'stroke="' + p.ink + '" stroke-width="3"') + T(160, 74, 'A+', 32, p.ink) + L(124, 96, 196, 96, GRAY, 3) + L(124, 110, 196, 110, GRAY, 3) + L(124, 124, 180, 124, GRAY, 3) + star(220, 46, 11, YEL); };
  S.clock = function (p) { return C(160, 92, 50, W, 'stroke="' + p.ink + '" stroke-width="6"') + C(160, 92, 42, '#EFF6FF') + L(160, 92, 160, 64, p.ink, 5) + L(160, 92, 186, 104, p.ink, 5) + C(160, 92, 4, p.ink) + R(134, 32, 14, 14, p.ink, 4) + R(172, 32, 14, 14, p.ink, 4) + L(128, 142, 122, 156, p.ink, 5) + L(192, 142, 198, 156, p.ink, 5); };
  S.calendar = function (p) { return R(92, 48, 136, 108, W, 12, 'stroke="' + p.ink + '" stroke-width="4"') + R(92, 48, 136, 32, p.acc, 12) + R(120, 36, 10, 22, p.ink, 4) + R(190, 36, 10, 22, p.ink, 4); for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) { var hi = (r === 1 && c === 2); C(112 + c * 24, 98 + r * 20, hi ? 8 : 4, hi ? ORG : p.soft); } };
  S.map = function (p) { return P('M60,60 L120,44 L180,62 L240,48 L244,140 L184,152 L124,136 L64,150 Z', '#FEF9C3', p.ink, 3) + P('M120,44 L124,136 M180,62 L184,152', 'none', p.ink, 2.5) + L(96, 112, 140, 86, W, 6) + L(140, 86, 190, 110, W, 6) + L(190, 110, 214, 86, W, 6) + C(196, 92, 11, RED) + C(196, 92, 4, W); };
  S.compass = function (p) { return C(160, 96, 52, W, 'stroke="' + p.ink + '" stroke-width="6"') + C(160, 96, 42, '#EFF6FF') + G('160,58 172,96 160,88 148,96', RED) + G('160,134 148,96 160,104 172,96', p.ink) + T(160, 124, 'N', 11, p.deep) + T(160, 50, 'S', 10, GRAY); };
  S.bus = function (p) { return R(56, 64, 208, 78, '#FDE68A', 14) + R(70, 78, 48, 30, '#BFDBFE', 6) + R(126, 78, 48, 30, '#BFDBFE', 6) + R(182, 78, 56, 30, '#BFDBFE', 6) + C(100, 146, 16, p.ink) + C(220, 146, 16, p.ink) + C(100, 146, 6, GRAY) + C(220, 146, 6, GRAY) + C(86, 140, 5, YEL) + C(234, 140, 5, RED); };
  S.train = function (p) { return R(50, 74, 200, 66, p.acc, 16) + R(66, 56, 84, 48, p.acc, 12) + R(74, 62, 30, 22, '#BFDBFE', 4) + R(210, 60, 14, 22, p.deep, 4) + C(92, 146, 14, p.ink) + C(150, 146, 14, p.ink) + C(208, 146, 14, p.ink) + L(66, 156, 240, 156, GRAY, 4) + R(110, 60, 28, 22, '#BFDBFE', 4); };
  S.plane = function (p) { return P('M60,112 Q150,72 258,96 L214,116 L250,138 L198,126 L170,148 L150,124 Z', W, p.ink, 3.5) + P('M110,92 L150,52 L176,92', W, p.ink, 3) + C(86, 108, 5, p.acc) + cloud(66, 150, 0.5, 'rgba(255,255,255,0.8)') + cloud(248, 54, 0.55, 'rgba(255,255,255,0.8)'); };
  S.car = function (p) { return P('M56,122 L72,92 Q118,74 160,74 Q206,76 236,98 L262,104 L262,128 L56,128 Z', p.acc, p.deep, 3.5) + P('M104,82 Q128,74 154,74 L154,100 L86,100 Z', '#BFDBFE', p.ink, 2.5) + P('M164,74 Q196,78 224,96 L164,100 Z', '#BFDBFE', p.ink, 2.5) + C(98, 132, 17, INK) + C(216, 132, 17, INK) + C(98, 132, 6, GRAY) + C(216, 132, 6, GRAY); };
  S.walk = function (p) { return L(70, 164, 240, 164, GRAY, 5) + pp(160, 150, p.acc, 1.25) + L(160, 124, 192, 112, p.acc, 7) + L(160, 124, 132, 118, p.acc, 7) + L(146, 150, 128, 162, DARK, 7) + L(174, 150, 192, 158, DARK, 7) + L(78, 80, 110, 80, GRAY, 4) + L(60, 96, 100, 96, GRAY, 4); };
  S.home = function (p) { return G('70,92 160,46 250,92', '#EF4444') + R(86, 92, 148, 68, '#FDE68A', 5) + R(140, 118, 30, 42, BRN, 4) + R(102, 108, 24, 22, '#BFDBFE', 4) + R(196, 108, 24, 22, '#BFDBFE', 4) + R(196, 62, 12, 30, '#B45309', 3); };
  S.hospital = function (p) { return R(80, 62, 160, 96, W, 10, 'stroke="' + p.ink + '" stroke-width="4"') + R(144, 76, 32, 12, RED, 3) + R(154, 66, 12, 32, RED, 3) + R(136, 120, 48, 38, '#BFDBFE', 4) + R(98, 86, 22, 22, '#DBEAFE', 4) + R(200, 86, 22, 22, '#DBEAFE', 4); };
  S.store = function (p) { return R(84, 82, 152, 76, W, 6, 'stroke="' + p.ink + '" stroke-width="4"') + P('M74,82 L92,52 L228,52 L246,82 Z', p.acc, p.ink, 3) + P('M92,52 L108,82 L128,82 L122,52 Z M152,52 L148,82 L172,82 L172,52 Z M202,52 L200,82 L226,82 L228,52 Z', 'none', W, 4) + R(140, 110, 40, 48, p.deep, 4) + R(104, 110, 22, 22, '#BFDBFE', 4) + R(194, 110, 22, 22, '#BFDBFE', 4); };
  S.bank = function (p) { return G('70,84 160,42 250,84', p.ink) + R(84, 84, 152, 12, p.acc, 3); for (var i = 0; i < 4; i++) R(96 + i * 38, 100, 16, 42, W, 4, 'stroke="' + p.ink + '" stroke-width="3"'); R(78, 146, 164, 12, p.ink, 4) + C(160, 72, 10, YEL) + T(160, 77, '$', 14, BRN); };
  S.park = function (p) { return R(42, 164, 236, 10, GRN, 5) + R(110, 96, 14, 68, BRN, 5) + C(117, 76, 32, '#16A34A') + C(88, 94, 24, '#22C55E') + C(146, 94, 24, '#22C55E') + R(178, 124, 76, 12, '#B45309', 4) + R(184, 136, 8, 20, p.ink, 3) + R(240, 136, 8, 20, p.ink, 3) + R(178, 112, 22, 14, '#B45309', 4); };
  S.mountain = function (p) { return G('30,164 120,58 170,112 210,70 300,164', p.acc) + G('120,58 146,92 134,100 120,88 106,98 94,90', W) + G('210,70 232,98 220,104 208,94 198,102 190,94', W) + C(252, 56, 18, YEL) + L(40, 164, 290, 164, p.ink, 4); };
  S.sea = function (p) { return P('M28,118 Q60,104 92,118 T156,118 T220,118 T292,118 L292,156 L28,156 Z', p.acc) + P('M28,138 Q60,126 92,138 T156,138 T220,138 T292,138', 'none', W, 4) + G('212,88 212,122 262,122', W, 'stroke="' + p.ink + '" stroke-width="3"') + P('M210,112 L264,112 L256,124 L218,124 Z', p.deep) + C(76, 56, 18, YEL); };
  S.sun = function (p) { return sun(160, 96, 38, YEL) + C(152, 90, 4, INK) + C(168, 90, 4, INK) + P('M150,104 Q160,114 170,104', 'none', INK, 3.5) + cloud(70, 158, 0.5, 'rgba(255,255,255,0.85)') + cloud(252, 152, 0.45, 'rgba(255,255,255,0.85)'); };
  S.cloud = function (p) { return cloud(120, 84, 1.5, W) + cloud(216, 112, 1.05, 'rgba(255,255,255,0.85)') + L(96, 118, 84, 144, p.acc, 4) + L(130, 118, 118, 148, p.acc, 4) + L(164, 118, 152, 144, p.acc, 4) + cloud(60, 146, 0.55, 'rgba(255,255,255,0.7)'); };
  S.rain = function (p) { return cloud(160, 66, 1.5, W) + L(120, 106, 108, 136, p.acc, 4) + L(150, 106, 138, 146, p.acc, 4) + L(180, 106, 168, 136, p.acc, 4) + L(210, 106, 198, 146, p.acc, 4) + E(160, 160, 70, 6, 'rgba(255,255,255,0.6)'); };
  S.snow = function (p) { var s = cloud(160, 56, 1.4, W) + L(50, 150, 270, 150, W, 5); for (var i = 0; i < 9; i++) { var x = 66 + i * 24, y = 88 + (i % 3) * 20; s += star(x, y, 6, W); } return s; };
  S.wind = function (p) { return P('M40,74 Q100,56 150,74 Q190,90 232,70', 'none', p.acc, 5) + P('M70,102 Q120,86 170,104 Q206,116 246,100', 'none', p.acc, 5) + P('M52,130 Q104,114 150,130 Q186,144 220,130', 'none', p.acc, 5) + C(260, 66, 7, p.acc) + C(272, 96, 5, p.acc); };
  S.tree = function (p) { return R(146, 100, 28, 64, BRN, 6) + R(100, 132, 56, 14, BRN, 7) + R(164, 132, 56, 14, BRN, 7) + C(160, 72, 46, '#16A34A') + C(118, 94, 30, '#22C55E') + C(202, 94, 30, '#22C55E') + C(160, 46, 28, '#4ADE80'); };
  S.flower = function (p) { var s = P('M160,162 L160,100', 'none', GRN, 6) + P('M160,130 Q136,120 128,136 Q148,144 160,132', GRN) + P('M160,122 Q184,112 192,128 Q172,136 160,124', GRN); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; s += C(160 + 24 * Math.cos(a), 82 + 24 * Math.sin(a), 16, PINK); } return s + C(160, 82, 15, YEL); };
  S.plant = function (p) { return R(96, 140, 128, 20, BRN, 6) + P('M160,140 L160,86', 'none', GRN, 6) + P('M160,112 Q126,96 112,112 Q138,126 160,118', GRN) + P('M160,96 Q194,80 208,96 Q182,110 160,102', '#4ADE80') + E(160, 142, 56, 8, '#7C2D12'); };
  S.animal = function (p) { return C(160, 104, 46, p.acc) + C(120, 62, 18, p.acc) + C(200, 62, 18, p.acc) + E(160, 114, 24, 18, W) + C(146, 92, 6, INK) + C(174, 92, 6, INK) + C(160, 108, 7, INK) + P('M148,120 Q160,130 172,120', 'none', INK, 3) + L(122, 118, 92, 112, p.deep, 4) + L(122, 128, 94, 132, p.deep, 4) + L(198, 118, 228, 112, p.deep, 4) + L(198, 128, 226, 132, p.deep, 4); };
  S.heart = function (p) { return P('M160,148 C96,108 74,82 88,62 C102,44 138,56 160,80 C182,56 218,44 232,62 C246,82 224,108 160,148 Z', '#FB7185', '#BE123C', 4) + P('M108,72 Q112,62 124,62', 'none', W, 4); };
  S.brain = function (p) { return P('M92,112 Q70,74 104,58 Q118,36 148,48 Q160,30 182,44 Q214,42 222,74 Q246,94 224,120 Q206,146 164,140 Q120,146 92,112 Z', p.acc, p.deep, 4) + P('M126,72 Q146,64 160,78 Q174,64 194,72 M112,102 Q132,96 146,108 M174,108 Q188,96 208,102', 'none', W, 4) + L(160, 78, 160, 134, p.deep, 3); };
  S.smile = function (p) { return C(160, 96, 54, '#FDE68A', 'stroke="' + p.ink + '" stroke-width="4"') + C(140, 82, 7, INK) + C(180, 82, 7, INK) + P('M128,108 Q160,140 192,108', 'none', INK, 6) + C(118, 104, 9, PINK, 'opacity="0.5"') + C(202, 104, 9, PINK, 'opacity="0.5"'); };
  S.person = function (p) { return E(160, 168, 46, 8, 'rgba(0,0,0,0.08)') + pp(160, 160, p.acc, 1.5) + L(146, 118, 118, 132, p.acc, 8) + L(174, 118, 202, 132, p.acc, 8) + C(150, 92, 3, INK) + C(170, 92, 3, INK) + P('M151,102 Q160,110 169,102', 'none', INK, 3); };
  S.people = function (p) { return pp(104, 158, p.acc, 1.05) + pp(216, 158, p.deep, 1.05) + pp(160, 164, p.ink, 1.2) + C(160, 66, 0, 'none'); };
  S.talk = function (p) { return R(60, 46, 104, 56, W, 16, 'stroke="' + p.ink + '" stroke-width="3.5"') + G('92,101 116,101 104,118', W, 'stroke="' + p.ink + '" stroke-width="3"') + L(82, 70, 140, 70, p.ink, 4) + L(82, 84, 124, 84, GRAY, 4) + R(158, 92, 104, 52, p.acc, 16) + G('198,143 222,143 210,160', p.acc) + L(178, 112, 240, 112, W, 4) + L(178, 126, 220, 126, W, 4); };
  S.handshake = function (p) { return R(54, 96, 76, 30, p.acc, 15) + R(190, 96, 76, 30, p.deep, 15) + C(160, 110, 28, '#FCD9B6', 'stroke="' + p.ink + '" stroke-width="3.5"') + L(146, 100, 174, 100, p.ink, 3) + L(142, 112, 178, 112, p.ink, 3) + L(146, 124, 174, 124, p.ink, 3) + star(160, 56, 10, YEL); };
  S.run = function (p) { return L(40, 164, 280, 164, GRAY, 4) + C(170, 58, 15, '#FCD9B6') + L(160, 76, 136, 118, p.acc, 9) + L(156, 86, 188, 76, p.acc, 7) + L(156, 86, 124, 96, p.acc, 7) + L(136, 118, 172, 140, DARK, 8) + L(172, 140, 190, 134, DARK, 7) + L(136, 118, 104, 138, DARK, 8) + L(104, 138, 88, 130, DARK, 7) + L(194, 116, 230, 116, GRAY, 4) + L(202, 132, 238, 132, GRAY, 4); };
  S.jump = function (p) { return L(40, 166, 280, 166, GRAY, 4) + C(160, 52, 15, '#FCD9B6') + L(160, 70, 160, 108, p.acc, 9) + L(160, 78, 196, 56, p.acc, 7) + L(160, 78, 124, 56, p.acc, 7) + L(160, 108, 128, 124, DARK, 8) + L(128, 124, 122, 144, DARK, 7) + L(160, 108, 192, 124, DARK, 8) + L(192, 124, 198, 144, DARK, 7) + L(206, 40, 238, 40, p.acc, 4) + L(196, 54, 228, 54, p.acc, 4); };
  S.swim = function (p) { return P('M28,120 Q60,104 92,120 T156,120 T220,120 T292,120 L292,166 L28,166 Z', '#7DD3FC') + P('M28,144 Q60,130 92,144 T156,144 T220,144 T292,144', 'none', W, 4) + C(176, 76, 13, '#FCD9B6') + L(164, 92, 132, 100, p.acc, 8) + L(164, 92, 206, 86, p.acc, 8) + L(206, 86, 224, 104, p.acc, 6); };
  S.dance = function (p) { return C(170, 56, 14, '#FCD9B6') + P('M170,72 Q150,92 176,118 Q196,136 160,154', 'none', p.acc, 9) + L(170, 78, 206, 56, p.acc, 7) + L(170, 82, 134, 72, p.acc, 7) + L(176, 120, 204, 150, DARK, 8) + L(162, 146, 132, 156, DARK, 8) + T(70, 88, '♪', 30, p.ink) + T(84, 60, '♬', 24, p.deep) + T(246, 100, '♪', 26, p.ink); };
  S.sport = function (p) { return C(160, 104, 46, W, 'stroke="' + p.ink + '" stroke-width="5"') + G('160,74 178,84 178,104 160,114 142,104 142,84', p.ink) + G('142,84 128,78 124,96 142,104', p.acc) + G('178,84 192,78 196,96 178,104', p.acc) + G('160,114 160,134 142,140 132,128', p.acc) + G('160,114 160,134 178,140 188,128', p.acc) + L(40, 158, 280, 158, GRAY, 4); };
  S.music = function (p) { return T(128, 112, '♫', 76, p.ink) + T(206, 96, '♪', 54, p.deep) + T(226, 140, '♩', 40, p.acc) + L(60, 152, 260, 152, p.soft, 6); };
  S.movie = function (p) { return R(74, 62, 168, 92, p.ink, 8) + R(86, 74, 144, 68, '#1E293B', 4) + G('142,88 142,128 180,108', W) + R(74, 50, 168, 14, W, 4, 'stroke="' + p.ink + '" stroke-width="3"') + L(104, 50, 96, 64, p.ink, 3) + L(126, 50, 118, 64, p.ink, 3) + L(148, 50, 140, 64, p.ink, 3) + L(170, 50, 162, 64, p.ink, 3) + L(192, 50, 184, 64, p.ink, 3) + L(214, 50, 206, 64, p.ink, 3); };
  S.camera = function (p) { return R(70, 70, 180, 84, p.ink, 14) + R(100, 56, 48, 20, p.ink, 6) + C(160, 112, 32, p.acc, 'stroke="' + W + '" stroke-width="5"') + C(160, 112, 16, '#1E293B') + C(160, 112, 6, W) + R(216, 82, 18, 10, W, 3) + C(90, 88, 5, RED); };
  S.computer = function (p) { return R(64, 52, 192, 108, p.ink, 10) + R(74, 62, 172, 86, '#E0F2FE', 4) + L(96, 86, 190, 86, p.acc, 5) + L(96, 104, 160, 104, p.acc, 5) + L(96, 122, 208, 122, GRAY, 5) + R(44, 158, 232, 12, p.deep, 6); };
  S.phone = function (p) { return R(122, 34, 76, 132, INK, 16) + R(130, 48, 60, 98, '#E0F2FE', 4) + C(160, 154, 6, GRAY) + R(132, 58, 34, 8, p.acc, 4) + R(132, 74, 56, 10, W, 4) + R(132, 90, 44, 10, W, 4) + C(190, 44, 4, p.acc) + C(80, 60, 8, p.acc) + C(240, 96, 10, p.deep) + C(72, 140, 6, p.deep); };
  S.internet = function (p) { return C(160, 98, 46, '#DBEAFE', 'stroke="' + p.ink + '" stroke-width="4"') + E(160, 98, 20, 46, 'none', 'stroke="' + p.ink + '" stroke-width="3"') + L(114, 98, 206, 98, p.ink, 3) + P('M120,76 Q160,90 200,76 M120,120 Q160,106 200,120', 'none', p.ink, 3) + C(58, 126, 9, p.acc) + C(262, 70, 9, p.acc) + C(252, 140, 7, p.deep) + L(160, 52, 160, 30, p.ink, 3) + C(160, 26, 6, RED) + L(66, 126, 116, 104, GRAY, 3) + L(254, 72, 204, 88, GRAY, 3); };
  S.gear = function (p) { function g(cx, cy, r, col) { var s = C(cx, cy, r, col); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += R(cx + Math.cos(a) * (r + 5) - 5, cy + Math.sin(a) * (r + 5) - 5, 10, 10, col, 2); } return s + C(cx, cy, r * 0.4, W); } return g(126, 100, 32, p.acc) + g(204, 72, 24, p.deep) + g(216, 132, 18, p.acc); };
  S.science = function (p) { return P('M132,64 L152,64 L152,90 L188,146 Q194,160 180,160 L108,160 Q94,160 100,146 L132,90 Z', '#DBEAFE', p.ink, 4) + R(128, 54, 28, 12, p.ink, 4) + P('M126,120 L166,120 L184,150 Q188,158 178,158 L112,158 Q102,158 106,150 Z', p.acc) + C(140, 110, 6, W) + C(156, 98, 4, W) + C(150, 86, 3, W); };
  S.medicine = function (p) { return R(102, 82, 116, 70, W, 14, 'stroke="' + p.ink + '" stroke-width="4"') + R(128, 62, 64, 22, p.acc, 8, 'stroke="' + p.ink + '" stroke-width="3"') + R(146, 98, 28, 10, RED, 3) + R(155, 89, 10, 28, RED, 3) + C(188, 126, 14, '#FDE68A', 'stroke="' + p.ink + '" stroke-width="3"') + L(188, 114, 188, 138, p.ink, 3); };
  S.food = function (p) { return E(160, 112, 62, 30, W, 'stroke="' + p.ink + '" stroke-width="4"') + E(160, 108, 42, 18, p.acc) + R(46, 74, 10, 94, GRAY, 5) + R(40, 74, 6, 28, GRAY, 3) + R(56, 74, 6, 28, GRAY, 3) + R(264, 74, 10, 94, GRAY, 5) + E(269, 74, 9, 16, GRAY); };
  S.fruit = function (p) { return C(160, 112, 44, RED) + C(148, 100, 8, '#FCA5A5') + L(160, 68, 164, 48, BRN, 5) + P('M164,58 Q188,40 198,56 Q178,68 164,58', GRN) + P('M128,150 Q160,160 192,150', 'none', 'rgba(0,0,0,0.08)', 4); };
  S.drink = function (p) { return P('M112,74 L208,74 L196,158 L124,158 Z', W, p.ink, 4) + P('M120,100 L200,100 L192,150 L128,150 Z', p.acc) + L(160, 44, 168, 120, RED, 6) + P('M112,74 Q160,92 208,74', 'none', p.ink, 4) + C(136, 118, 5, W) + C(182, 132, 4, W); };
  S.cook = function (p) { return R(78, 100, 164, 56, p.acc, 12) + E(160, 100, 82, 14, p.deep) + R(70, 96, 180, 10, p.ink, 5) + R(64, 112, 16, 10, p.ink, 4) + R(240, 112, 16, 10, p.ink, 4) + P('M132,82 Q124,66 138,56 M160,80 Q152,60 168,48 M188,82 Q180,66 194,56', 'none', W, 5) + L(40, 164, 280, 164, GRAY, 4); };
  S.cart = function (p) { return P('M66,72 L96,72 L118,128 L226,128', 'none', p.ink, 6) + P('M96,72 L110,120 L236,120 L252,80 L106,80', W, p.ink, 4) + C(130, 146, 13, p.ink) + C(214, 146, 13, p.ink) + R(126, 84, 30, 24, p.acc, 4) + R(164, 84, 30, 24, p.deep, 4) + R(202, 84, 24, 24, YEL, 4); };
  S.clothes = function (p) { return P('M110,60 L134,48 Q160,64 186,48 L210,60 L232,88 L206,102 L198,88 L198,154 L122,154 L122,88 L114,102 L88,88 Z', p.acc, p.deep, 4) + P('M134,48 Q160,72 186,48', 'none', W, 4) + C(160, 118, 14, W) + T(160, 123, '★', 16, p.deep); };
  S.gift = function (p) { return R(96, 88, 128, 66, p.acc, 8) + R(84, 70, 152, 26, p.deep, 8) + R(150, 70, 20, 84, YEL, 3) + P('M160,70 Q126,42 116,58 Q132,72 160,70', YEL, p.deep, 3) + P('M160,70 Q194,42 204,58 Q188,72 160,70', YEL, p.deep, 3); };
  S.money = function (p) { return C(120, 120, 34, YEL, 'stroke="' + BRN + '" stroke-width="4"') + T(120, 130, '$', 34, BRN) + C(180, 104, 30, '#FDE68A', 'stroke="' + BRN + '" stroke-width="4"') + T(180, 113, '$', 30, BRN) + C(226, 132, 22, YEL, 'stroke="' + BRN + '" stroke-width="3"') + T(226, 139, '$', 22, BRN) + R(70, 70, 100, 48, '#BBF7D0', 8, 'stroke="#15803D" stroke-width="3"') + C(120, 94, 14, '#15803D') + T(120, 100, '$', 18, W); };
  S.key = function (p) { return C(110, 100, 34, YEL, 'stroke="' + BRN + '" stroke-width="5"') + C(110, 100, 12, p.bg2 || W) + R(140, 92, 112, 16, YEL, 8, 'stroke="' + BRN + '" stroke-width="4"') + R(206, 106, 12, 24, YEL, 4, 'stroke="' + BRN + '" stroke-width="4"') + R(232, 106, 12, 20, YEL, 4, 'stroke="' + BRN + '" stroke-width="4"'); };
  S.lock = function (p) { return P('M124,96 L124,74 Q124,44 160,44 Q196,44 196,74 L196,96', 'none', p.ink, 10) + R(102, 94, 116, 76, p.acc, 14, 'stroke="' + p.deep + '" stroke-width="4"') + C(160, 124, 10, W) + R(156, 124, 8, 20, W, 4); };
  S.door = function (p) { return R(106, 44, 108, 118, p.acc, 8, 'stroke="' + p.deep + '" stroke-width="5"') + R(122, 60, 76, 40, '#BFDBFE', 4) + R(122, 108, 76, 40, '#BFDBFE', 4) + C(196, 108, 6, YEL) + L(86, 162, 234, 162, p.ink, 5) + L(110, 46, 110, 162, p.deep, 3); };
  S.bridge = function (p) { return P('M40,132 Q160,62 280,132', 'none', p.ink, 7) + R(40, 128, 240, 14, p.acc, 4) + L(86, 112, 86, 160, p.deep, 5) + L(160, 96, 160, 160, p.deep, 5) + L(234, 112, 234, 160, p.deep, 5) + P('M40,160 Q90,138 140,160 M180,160 Q230,138 280,160', 'none', SKY, 5); };
  S.road = function (p) { return P('M96,164 L136,44 L184,44 L224,164 Z', GRAY) + L(160, 148, 160, 128, W, 6) + L(160, 108, 160, 88, W, 6) + L(160, 68, 160, 52, W, 6) + R(60, 80, 50, 34, GRN, 6) + T(85, 103, '역', 15, W) + R(214, 68, 46, 34, BLU, 6) + T(237, 91, 'P', 16, W); };
  S.fire = function (p) { return P('M160,158 Q118,142 128,110 Q134,90 150,100 Q148,70 168,50 Q170,78 190,90 Q208,102 202,128 Q198,148 160,158 Z', ORG) + P('M160,150 Q140,136 150,116 Q160,128 172,112 Q184,134 160,150 Z', YEL) + C(160, 126, 6, '#FEF3C7'); };
  S.star = function (p) { return star(160, 96, 46, YEL) + star(86, 66, 14, W) + star(238, 122, 12, W) + star(232, 54, 9, YEL) + C(70, 130, 4, W) + C(256, 76, 3, W); };
  S.moon = function (p) { return P('M200,52 Q132,68 132,110 Q132,150 200,158 Q148,136 160,104 Q166,74 200,52 Z', '#FDE68A', '#B45309', 3) + star(232, 66, 10, W) + star(246, 118, 7, W) + star(210, 140, 6, W) + C(80, 76, 3, W) + C(100, 130, 3, W); };
  S.earth = function (p) { return C(160, 98, 50, '#3B82F6') + P('M122,86 Q142,70 162,84 Q176,94 162,108 Q144,112 130,102 Z', GRN) + P('M176,104 Q198,98 206,114 Q200,134 182,132 Q170,120 176,104 Z', GRN) + P('M140,132 Q156,126 168,138 Q156,150 142,144 Z', GRN) + C(160, 98, 50, 'none', 'stroke="' + p.ink + '" stroke-width="4"'); };
  S.recycle = function (p) { return P('M160,48 L194,106 L168,106', 'none', GRN, 12) + P('M194,112 L216,150 L172,150', 'none', GRN, 12) + P('M164,150 L108,150 L126,114', 'none', GRN, 12) + G('160,34 178,58 142,58', GRN) + G('224,148 198,158 204,136', GRN) + G('98,142 116,120 130,144', GRN) + T(160, 176, '', 1, p.ink); };
  S.bulb = function (p) { return P('M124,110 Q124,66 160,66 Q196,66 196,110 Q196,128 180,138 L140,138 Q124,128 124,110 Z', YEL, '#B45309', 4) + R(140, 138, 40, 14, GRAY, 4) + R(144, 152, 32, 10, GRAY, 4) + L(160, 34, 160, 48, YEL, 4) + L(110, 56, 122, 64, YEL, 4) + L(210, 56, 198, 64, YEL, 4) + P('M152,92 Q160,80 168,92 Q160,104 152,92', 'none', '#B45309', 3); };
  S.question = function (p) { return T(160, 128, '?', 96, p.ink) + C(160, 152, 7, p.deep) + C(74, 74, 10, p.acc, 'opacity="0.4"') + C(252, 110, 12, p.acc, 'opacity="0.4"'); };
  S.check = function (p) { return R(84, 40, 152, 124, W, 12, 'stroke="' + p.ink + '" stroke-width="4"') + R(104, 62, 24, 24, '#DCFCE7', 6, 'stroke="' + GRN + '" stroke-width="3"') + P('M110,74 L116,80 L126,66', 'none', GRN, 4) + L(140, 74, 216, 74, p.ink, 4) + R(104, 98, 24, 24, '#DCFCE7', 6, 'stroke="' + GRN + '" stroke-width="3"') + P('M110,110 L116,116 L126,102', 'none', GRN, 4) + L(140, 110, 216, 110, p.ink, 4) + L(104, 142, 216, 142, GRAY, 4); };
  S.balance = function (p) { return L(160, 46, 160, 150, p.ink, 6) + L(80, 72, 240, 72, p.ink, 6) + R(130, 148, 60, 12, p.ink, 5) + P('M80,72 L58,118 L102,118 Z', 'none', p.ink, 4) + P('M240,72 L218,118 L262,118 Z', 'none', p.ink, 4) + E(80, 120, 26, 8, p.acc) + E(240, 120, 26, 8, p.deep) + C(160, 46, 8, YEL); };
  S.arrowup = function (p) { return A(70, 150, 220, 54, GRN, 12) + C(70, 150, 10, GRN) + C(220, 54, 10, GRN) + L(60, 160, 260, 160, GRAY, 4); };
  S.target = function (p) { return C(160, 98, 50, W, 'stroke="' + p.ink + '" stroke-width="4"') + C(160, 98, 36, p.acc) + C(160, 98, 22, W) + C(160, 98, 10, p.deep) + A(230, 40, 166, 90, RED, 5) + G('230,40 212,42 222,56', RED); };
  S.puzzle = function (p) { return P('M88,72 Q88,52 108,52 Q128,52 128,72 L152,72 L152,102 Q132,102 132,120 Q132,138 152,138 L152,154 L88,154 Z', p.acc, p.deep, 4) + P('M160,72 L222,72 L222,154 L176,154 L176,132 Q196,132 196,114 Q196,96 176,96 L176,72 Z', p.deep, p.ink, 4); };
  S.flag = function (p) { return L(100, 40, 100, 162, p.ink, 6) + P('M104,48 Q160,36 216,52 L216,104 Q160,88 104,100 Z', RED) + C(160, 74, 10, W) + L(84, 162, 124, 162, p.ink, 6); };
  S.medal = function (p) { return P('M132,44 L146,44 L160,92 L148,94 Z', BLU) + P('M174,44 L188,44 L172,94 L160,92 Z', BLU) + C(160, 118, 36, YEL, 'stroke="' + BRN + '" stroke-width="5"') + star(160, 118, 20, W) + C(160, 118, 36, 'none', 'stroke="' + BRN + '" stroke-width="5"'); };
  S.paper = function (p) { return R(96, 40, 128, 124, W, 8, 'stroke="' + p.ink + '" stroke-width="4"') + P('M196,40 L196,68 L224,68', '#E2E8F0', p.ink, 3) + L(114, 76, 206, 76, GRAY, 4) + L(114, 94, 206, 94, GRAY, 4) + L(114, 112, 184, 112, GRAY, 4) + L(114, 130, 196, 130, GRAY, 4) + R(66, 132, 62, 10, p.acc, 4) + G('128,132 128,142 140,137', p.acc); };
  S.mail = function (p) { return R(76, 62, 168, 104, W, 10, 'stroke="' + p.ink + '" stroke-width="4"') + P('M78,66 L160,120 L242,66', 'none', p.ink, 4) + C(160, 40, 14, RED) + T(160, 46, '!', 18, W); };
  S.news = function (p) { return R(72, 54, 176, 104, W, 8, 'stroke="' + p.ink + '" stroke-width="4"') + R(88, 70, 64, 48, '#BFDBFE', 4) + L(164, 76, 232, 76, p.ink, 5) + L(164, 92, 232, 92, GRAY, 4) + L(88, 130, 232, 130, GRAY, 4) + L(88, 144, 196, 144, GRAY, 4) + R(72, 44, 176, 12, p.acc, 4); };
  S.art = function (p) { return P('M160,44 Q238,44 242,104 Q242,138 206,140 Q190,140 194,126 Q198,110 180,110 L156,110 Q96,110 92,88 Q96,44 160,44 Z', W, p.ink, 4) + C(132, 74, 10, RED) + C(168, 62, 10, YEL) + C(204, 82, 10, BLU) + C(126, 100, 10, GRN) + C(160, 124, 8, p.acc) + L(204, 132, 250, 92, BRN, 7) + P('M246,84 Q262,72 266,88 Q262,100 244,100 Z', BRN); };
  S.game = function (p) { return R(88, 86, 144, 62, p.ink, 28) + R(110, 106, 12, 12, W, 3) + R(134, 106, 12, 12, W, 3) + R(122, 96, 12, 12, W, 3) + R(122, 116, 12, 12, W, 3) + C(194, 104, 7, RED) + C(212, 116, 7, YEL) + C(212, 96, 7, GRN) + C(194, 122, 6, BLU) + L(150, 60, 150, 86, GRAY, 4) + L(150, 60, 190, 60, GRAY, 3); };
  S.tent = function (p) { return G('160,44 72,156 248,156', p.acc, 'stroke="' + p.deep + '" stroke-width="4"') + G('160,78 124,156 196,156', p.bg1 || W) + L(160, 44, 160, 30, p.ink, 4) + G('160,30 184,36 160,42', YEL) + L(40, 160, 280, 160, GRN, 6) + C(260, 60, 14, YEL); };
  S.city = function (p) { var s = R(54, 96, 44, 66, p.acc, 4) + R(102, 70, 46, 92, p.deep, 4) + R(152, 52, 52, 110, p.acc, 4) + R(208, 84, 48, 78, p.deep, 4); for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) s += R(162 + c * 12, 64 + r * 20, 8, 10, YEL, 2) + R(112 + c * 12, 82 + r * 20, 8, 10, '#BFDBFE', 2); s += C(232, 46, 14, YEL) + L(40, 162, 280, 162, p.ink, 4); return s; };
  S.church = function (p) { return R(110, 96, 100, 66, W, 6, 'stroke="' + p.ink + '" stroke-width="4"') + G('104,98 160,60 216,98', p.acc) + R(154, 40, 12, 40, p.acc, 3) + R(144, 48, 32, 10, p.acc, 3) + R(146, 128, 28, 34, BRN, 4) + C(160, 84, 10, '#FDE68A', 'stroke="' + p.ink + '" stroke-width="3"') + R(122, 118, 14, 18, '#BFDBFE', 3) + R(184, 118, 14, 18, '#BFDBFE', 3); };
  S.fountain = function (p) { return E(160, 148, 76, 16, p.acc) + R(148, 100, 24, 48, p.deep, 6) + E(160, 100, 44, 12, p.deep) + P('M160,98 Q128,70 118,52 M160,98 Q192,70 202,52 M160,96 Q160,60 160,40', 'none', SKY, 4) + C(118, 50, 5, SKY) + C(202, 50, 5, SKY) + C(160, 38, 5, SKY) + L(60, 162, 260, 162, p.ink, 4); };
  S.playground = function (p) { return L(96, 64, 96, 160, p.ink, 6) + L(196, 64, 196, 160, p.ink, 6) + L(96, 64, 196, 64, p.ink, 6) + L(110, 64, 110, 124, GRAY, 3) + L(182, 64, 182, 124, GRAY, 3) + R(100, 124, 92, 12, p.acc, 5) + P('M140,140 L220,140 L220,158 L140,158 Z', p.deep) + P('M140,158 L220,158 L236,166 L156,166 Z', p.deep) + L(40, 164, 280, 164, GRN, 6); };
  S.tower = function (p) { return R(128, 54, 64, 110, p.acc, 6, 'stroke="' + p.deep + '" stroke-width="4"') + G('120,56 160,26 200,56', p.deep) + R(146, 84, 28, 28, W, 6) + L(160, 84, 160, 112, p.ink, 3) + L(146, 98, 174, 98, p.ink, 3) + R(142, 136, 36, 28, p.deep, 4) + L(40, 164, 280, 164, p.ink, 4) + C(228, 50, 14, YEL); };
  S.bicycle = function (p) { return C(96, 128, 34, 'none', 'stroke="' + p.ink + '" stroke-width="5"') + C(224, 128, 34, 'none', 'stroke="' + p.ink + '" stroke-width="5"') + P('M96,128 L140,128 L160,76 L196,128 L140,128 M160,76 L206,76 L224,128 M160,76 L152,64 L170,64', 'none', p.acc, 5) + C(96, 128, 6, p.ink) + C(224, 128, 6, p.ink) + L(196, 76, 224, 66, p.deep, 5); };
  S.boat = function (p) { return P('M72,120 L248,120 L224,152 L96,152 Z', p.acc, p.deep, 4) + L(160, 48, 160, 120, p.ink, 5) + G('166,52 166,112 226,112', W) + G('154,62 154,112 112,112', '#DBEAFE') + P('M40,162 Q90,150 140,162 T240,162 T292,162', 'none', '#60A5FA', 4); };
  S.leaf = function (p) { return P('M160,52 Q228,74 208,138 Q160,166 112,138 Q92,74 160,52 Z', GRN, '#166534', 4) + L(160, 60, 160, 158, '#166534', 4) + L(160, 92, 190, 78, '#166534', 3) + L(160, 112, 128, 98, '#166534', 3) + L(160, 130, 190, 118, '#166534', 3); };

  function render(w) {
    var pal = PAL[w.cat] || PAL.school;
    var u = 'sc-' + String(w.id).replace(/[^a-z0-9]/g, '');
    var r = rng(hash(String(w.id) + '|' + w.scene));
    var p = { bg1: pal[0], bg2: pal[1], ink: pal[3], deep: pal[3], acc: pal[4], soft: pal[2] };
    var id = 'sc-' + u;
    var s = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pal[0] + '"/><stop offset="1" stop-color="' + pal[1] + '"/></linearGradient></defs>';
    s += '<rect x="0" y="0" width="320" height="200" fill="url(#' + id + ')"/>';
    /* 단어별 랜덤 장식 */
    for (var i = 0; i < 5; i++) {
      var dx = 20 + r() * 280, dy = 26 + r() * 126, dr = 2 + r() * 4;
      s += C(Math.round(dx * 10) / 10, Math.round(dy * 10) / 10, Math.round(dr * 10) / 10, W, 'opacity="' + (0.35 + r() * 0.35).toFixed(2) + '"');
    }
    for (var j = 0; j < 2; j++) {
      var sx = 40 + r() * 240, sy = 30 + r() * 90;
      s += star(Math.round(sx * 10) / 10, Math.round(sy * 10) / 10, Math.round((4 + r() * 4) * 10) / 10, 'rgba(255,255,255,0.85)');
    }
    /* 바닥 그림자 띠 */
    s += R(0, 166, 320, 34, 'rgba(255,255,255,0.42)');
    var fn = S[w.scene] || S.school;
    try { s += fn(p); } catch (e) { s += S.school(p); }
    /* 왼쪽 위 단어 칩 */
    var word = String(w.word || '');
    var chipW = Math.min(156, Math.max(46, word.length * 7.4 + 20));
    s += R(10, 9, chipW, 21, 'rgba(255,255,255,0.88)', 10.5, 'stroke="rgba(0,0,0,0.06)" stroke-width="1"');
    s += T(10 + chipW / 2, 24, word, word.length > 12 ? 10 : 11.5, p.ink, 'middle', 900);
    /* 아래 캡션 */
    var cap = String(w.coreTitle || '');
    var capFont = cap.length > 22 ? 10.5 : (cap.length > 16 ? 11.5 : 12.5);
    s += R(16, 171, 288, 24, 'rgba(255,255,255,0.9)', 12);
    s += T(160, 188, cap, capFont, p.ink, 'middle', 800);
    return s;
  }

  window.VOCAB_SCENES = { render: render, keys: Object.keys(S) };
})();
