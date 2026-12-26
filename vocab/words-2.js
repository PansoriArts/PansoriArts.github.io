/* 단어 데이터 2 — 감정·태도 (10단어) */
window.VOCAB_WORDS = (window.VOCAB_WORDS || []).concat([
  {
    id: 'anxious', word: 'anxious', pos: '형용사', ipa: '/ˈæŋkʃəs/', cat: 'emotion', level: '중2',
    coreTitle: '가슴이 조여 오는 불안',
    coreDesc: '가슴이 꽉 조여지고 “만약 잘못되면 어쩌지” 하며 마음을 졸이는 장면. ‘조여 온다’는 느낌이 ‘간절함’으로도 이어져요.',
    meanings: [
      { ko: '불안한, 걱정스러운', why: '가슴이 조여 오며 걱정스러운 핵심 느낌.', ex: 'She felt anxious before the test.', exKo: '그녀는 시험 전에 불안했다.' },
      { ko: '간절히 ~하고 싶은', why: '‘꼭 되었으면’ 하고 마음이 조마조마할 만큼 바라는 느낌 → be anxious to.', ex: 'He was anxious to see his family again.', exKo: '그는 가족을 다시 보고 싶어 안달이었다.' }
    ],
    parts: [{ k: '어근', t: 'anx', m: '조이다·숨 막히게 하다 (라틴어 angere에서 온 어간)' }, { k: '어미', t: '-ious', m: '~한 성질의' }],
    originNote: '라틴어 anxius “걱정스러운”에서 왔고, 뿌리는 angere “조이다, 숨 막히게 하다”. 가슴이 꽉 조여 오는 그림이에요.',
    network: {
      syn: [{ w: 'worried', d: '걱정하는 — 좀 더 가벼운 정도' }, { w: 'nervous', d: '긴장한 — 떨리고 초조함' }, { w: 'uneasy', d: '꺼림칙한·마음이 불편한' }],
      ant: [{ w: 'calm', d: '차분한' }, { w: 'relaxed', d: '느긋한' }],
      rel: [{ w: 'anxiety', d: '불안(명사)' }, { w: 'anxiously', d: '불안하게' }],
      col: [{ p: 'be anxious about', ko: '~을 걱정하다', d: '걱정거리가 가슴을 조임' }, { p: 'be anxious to', ko: '~하고 싶어 안달이다', d: '바라는 마음이 조마조마함' }, { p: 'feel anxious', ko: '불안을 느끼다', d: '' }]
    },
    spectrum: { points: [{ w: 'nervous', ko: '긴장한', d: '손에 땀이 슬쩍 날 정도' }, { w: 'anxious', ko: '불안한', d: '가슴이 조여 마음이 졸아듦' }, { w: 'panicked', ko: '공황에 빠진', d: '이성을 잃을 만큼 몹시' }], idx: 1 },
    quiz: {
      image: { q: '가슴이 꽉 조여 오고 “만약 잘못되면 어쩌지” 하며 마음을 졸이고 있다. 이 감정은?', c: ['anxious', 'calm', 'proud', 'eager'], a: 0, why: '가슴이 조여 오며 마음을 졸이는 핵심 이미지가 anxious예요.' },
      context: { q: 'She was ___ about the science test, so she could not sleep.', c: ['anxious', 'calm', 'proud', 'relieved'], a: 0, why: 'be anxious about = ~을 걱정하다.' },
      colloc: { q: '~을 몹시 걱정하다: be anxious ___ the result', c: ['about', 'of', 'to', 'for'], a: 0, why: 'be anxious about + 걱정거리, be anxious to + 동사원형(간절히 ~하고 싶다).' }
    }
  },
  {
    id: 'curious', word: 'curious', pos: '형용사', ipa: '/ˈkjʊriəs/', cat: 'emotion', level: '중1',
    coreTitle: '알고 싶어 몸이 앞으로',
    coreDesc: '“왜 그럴까?” 하고 목을 빼며 속을 들여다보고 싶어지는 장면. 이상하게 생긴 것을 보고 “별나다”고 할 때도 써요.',
    meanings: [
      { ko: '궁금한, 호기심 많은', why: '“왜?” 하고 알고 싶어 몸이 앞으로 쏠리는 핵심 느낌.', ex: 'Kids are curious about everything.', exKo: '아이들은 모든 것에 호기심이 많다.' },
      { ko: '별난, 기이한', why: '호기심이 갈 만큼 ‘이상하고 색다른’ 것.', ex: 'A curious smell came from the kitchen.', exKo: '부엌에서 별난 냄새가 났다.' }
    ],
    parts: [{ k: '어근', t: 'cur', m: '돌보다·살피다 (라틴어 cura “관심, 돌봄”)' }, { k: '어미', t: '-ious', m: '~한 성질의' }],
    originNote: '라틴어 curiosus “세심한, 살피는”에서 왔어요. cura “돌봄, 관심”이 뿌리라서 ‘관심을 기울여 들여다보는’ 느낌이에요.',
    network: {
      syn: [{ w: 'interested', d: '관심 있는 — 슬쩍 눈길' }, { w: 'inquisitive', d: '캐묻기를 좋아하는' }, { w: 'odd', d: '이상한·별난' }],
      ant: [{ w: 'uninterested', d: '무관심한' }, { w: 'bored', d: '지루해하는' }],
      rel: [{ w: 'curiosity', d: '호기심' }, { w: 'curiously', d: '궁금하게·별나게' }],
      col: [{ p: 'be curious about', ko: '~이 궁금하다', d: '관심이 그쪽으로 뻗침' }, { p: 'curious eyes', ko: '호기심 어린 눈', d: '' }, { p: 'a curious fact', ko: '별난 사실', d: '' }]
    },
    spectrum: { points: [{ w: 'interested', ko: '관심 있는', d: '슬쩍 눈길이 감' }, { w: 'curious', ko: '궁금한', d: '알고 싶어 들여다봄' }, { w: 'nosy', ko: '참견이 심한', d: '남의 일을 캐고 싶어 안달' }], idx: 1 },
    quiz: {
      image: { q: '“왜 이럴까?” 하고 돋보기를 들이대며 상자 속을 들여다본다. 이 마음은?', c: ['curious', 'calm', 'ashamed', 'relieved'], a: 0, why: '알고 싶어 들여다보는 핵심 이미지가 curious예요.' },
      context: { q: 'The little girl was ___ about how the magic trick worked.', c: ['curious', 'grateful', 'proud', 'calm'], a: 0, why: 'be curious about = ~이 궁금하다.' },
      colloc: { q: '~이 궁금하다: be curious ___ the stars', c: ['about', 'of', 'to', 'for'], a: 0, why: 'be curious about + 궁금한 대상.' }
    }
  },
  {
    id: 'relieved', word: 'relieved', pos: '형용사', ipa: '/rɪˈliːvd/', cat: 'emotion', level: '중2',
    coreTitle: '묵직하던 짐이 내려가 홀가분',
    coreDesc: '어깨를 짓누르던 걱정·무게가 내려가고 “휴~” 하고 길게 숨을 내쉬는 장면.',
    meanings: [
      { ko: '(근심이 사라져) 안도하는, 마음이 놓인', why: '묵직하던 짐이 내려가 홀가분해진 핵심 느낌.', ex: 'I was relieved to hear you were safe.', exKo: '네가 무사하다니 마음 놓였어.' },
      { ko: '(고통·불편이) 덜어진, 가벼워진', why: '‘가볍게 들어 올리다’는 원래 이미지 그대로 → 무게가 덜어짐.', ex: 'A relieved feeling washed over him.', exKo: '홀가분한 기분이 그를 감쌌다.' }
    ],
    parts: [{ k: '접두사', t: 're-', m: '다시, 완전히' }, { k: '어근', t: 'lieve', m: '가볍게 하다 (라틴어 levare, levis “가벼운”)' }, { k: '어미', t: '-ed', m: '~한 상태의' }],
    originNote: '라틴어 relevare “다시 들어 올리다, 가볍게 하다”(re- “다시” + levare “가볍게 하다”)에서 온 말. 짐을 들어 올려 가볍게 만드는 그림이에요.',
    network: {
      syn: [{ w: 'relaxed', d: '긴장이 풀린' }, { w: 'comforted', d: '위로받은' }, { w: 'easy', d: '마음이 편한(ease)' }],
      ant: [{ w: 'anxious', d: '불안한' }, { w: 'worried', d: '걱정스러운' }],
      rel: [{ w: 'relief', d: '안도(명사)' }, { w: 'relieve', d: '덜어 주다(동사)' }],
      col: [{ p: 'feel relieved', ko: '안도감을 느끼다', d: '' }, { p: 'a relieved smile', ko: '안도의 미소', d: '' }, { p: 'be relieved to hear', ko: '~를 듣고 마음 놓이다', d: '' }]
    },
    spectrum: { points: [{ w: 'relaxed', ko: '느긋한', d: '처음부터 긴장 없이 편안' }, { w: 'relieved', ko: '안도하는', d: '걱정이 사라져 “휴~”' }, { w: 'ecstatic', ko: '황홀한', d: '기쁨이 터져 나옴' }], idx: 1 },
    quiz: {
      image: { q: '어깨를 짓누르던 걱정이 사라지고 “휴~” 하고 길게 숨을 내쉰다. 이 느낌은?', c: ['relieved', 'anxious', 'frustrated', 'proud'], a: 0, why: '짐이 내려가 홀가분해진 핵심 이미지가 relieved예요.' },
      context: { q: 'I was ___ to hear that my dog came back home safely.', c: ['relieved', 'anxious', 'ashamed', 'eager'], a: 0, why: '마음이 놓이다 = be relieved.' },
      colloc: { q: '안도의 한숨을 쉬다: breathe a sigh of ___', c: ['relief', 'relieve', 'relieved', 'relieving'], a: 0, why: 'relieve(덜어 주다)의 명사형이 relief예요.' }
    }
  },
  {
    id: 'confident', word: 'confident', pos: '형용사', ipa: '/ˈkɑːnfɪdənt/', cat: 'emotion', level: '중2',
    coreTitle: '가슴을 펴고 당당히',
    coreDesc: '자기 자신을 꽉 믿고 가슴을 활짝 펴서 앞을 바라보는 장면.',
    meanings: [
      { ko: '자신감 있는, 자신만만한', why: '자신을 믿고 가슴을 펴는 핵심 느낌.', ex: 'She looks confident on stage.', exKo: '그녀는 무대 위에서 자신감 있어 보인다.' },
      { ko: '확신하는, 틀림없다고 믿는', why: '‘완전히 믿다’는 원래 이미지 그대로 — 어떤 사실을 확실히 여김.', ex: 'We are confident that our team will win.', exKo: '우리 팀이 이길 것이라고 확신한다.' }
    ],
    parts: [{ k: '접두사', t: 'con-', m: '완전히, 함께' }, { k: '어근', t: 'fid', m: '믿다 (라틴어 fidere)' }, { k: '어미', t: '-ent', m: '~한' }],
    originNote: '라틴어 confidere “완전히 믿다”(con- “완전히” + fidere “믿다”)에서 온 말. ‘스스로를 꽉 믿는’ 그림이에요.',
    network: {
      syn: [{ w: 'sure', d: '확실한' }, { w: 'self-assured', d: '자신만만한' }, { w: 'certain', d: '틀림없이 확신하는' }],
      ant: [{ w: 'anxious', d: '불안한' }, { w: 'doubtful', d: '의심하는' }],
      rel: [{ w: 'confidence', d: '자신감·확신' }, { w: 'confidently', d: '당당하게' }],
      col: [{ p: 'be confident of', ko: '~을 확신하다', d: '' }, { p: 'a confident smile', ko: '자신감 있는 미소', d: '' }, { p: 'feel confident', ko: '자신감을 느끼다', d: '' }]
    },
    spectrum: { points: [{ w: 'hopeful', ko: '기대하는', d: '잘되면 좋겠다' }, { w: 'confident', ko: '확신하는·자신감 있는', d: '될 거라고 믿음' }, { w: 'arrogant', ko: '거만한', d: '남보다 낫다고 뽐냄' }], idx: 1 },
    quiz: {
      image: { q: '가슴을 활짝 펴고 별을 쥔 채 당당하게 서 있다. 이 모습은?', c: ['confident', 'ashamed', 'frustrated', 'anxious'], a: 0, why: '자신을 믿고 가슴을 펴는 핵심 이미지가 confident예요.' },
      context: { q: 'After lots of practice, Mina felt ___ about her speech.', c: ['confident', 'ashamed', 'curious', 'grateful'], a: 0, why: '자신감을 느끼다 = feel confident.' },
      colloc: { q: '자신감 있는 미소: a ___ smile', c: ['confident', 'curious', 'anxious', 'ashamed'], a: 0, why: 'a confident smile = 자신감 있는 미소.' }
    }
  },
  {
    id: 'frustrated', word: 'frustrated', pos: '형용사', ipa: '/ˈfrʌstreɪtɪd/', cat: 'emotion', level: '중3',
    coreTitle: '아무리 해도 안 풀려 답답',
    coreDesc: '힘껏 밀었는데 벽에 막혀 꼼짝도 안 되는 장면. “왜 안 되지!” 하고 속이 답답하고 짜증 나는 느낌.',
    meanings: [
      { ko: '좌절한, 답답해하는', why: '애쓴 것이 벽에 막혀 힘이 쭉 빠지는 핵심 느낌.', ex: 'He felt frustrated after failing the test again.', exKo: '그는 시험에 또 떨어지고 좌절했다.' },
      { ko: '짜증 나는, 답답한', why: '원하는 대로 안 풀려 속이 부글부글 끓는 느낌.', ex: 'It is frustrating when the internet is slow.', exKo: '인터넷이 느리면 정말 답답하다.' }
    ],
    parts: [{ k: '어근', t: 'frustr', m: '헛되이 (라틴어 frustra “헛되이, 소용없이”)' }, { k: '어미', t: '-ated', m: '~하게 된' }],
    originNote: '라틴어 frustrari “헛되게 하다”에서 온 말. frustra “헛되이”가 뿌리라서 ‘애쓴 것이 헛되어 답답하고 좌절하는’ 느낌이에요.',
    network: {
      syn: [{ w: 'disappointed', d: '실망한 — 아쉬움이 남음' }, { w: 'annoyed', d: '짜증 난' }, { w: 'discouraged', d: '기운이 빠진' }],
      ant: [{ w: 'satisfied', d: '만족한' }, { w: 'encouraged', d: '기운을 얻은' }],
      rel: [{ w: 'frustration', d: '좌절·답답함' }, { w: 'frustrating', d: '답답하게 만드는' }],
      col: [{ p: 'feel frustrated', ko: '좌절감을 느끼다', d: '' }, { p: 'frustrated with', ko: '~에 짜증이 나다', d: '' }, { p: 'a frustrated sigh', ko: '답답한 한숨', d: '' }]
    },
    spectrum: { points: [{ w: 'disappointed', ko: '실망한', d: '아쉬움이 남음' }, { w: 'frustrated', ko: '좌절한·답답한', d: '애쓴 것이 막혀 속이 답답' }, { w: 'furious', ko: '몹시 화난', d: '불이 날 만큼' }], idx: 1 },
    quiz: {
      image: { q: '아무리 퍼즐을 맞춰도 조각이 안 들어가 “왜 안 되지!” 하고 머리를 쥐어뜯는다. 이 감정은?', c: ['frustrated', 'relieved', 'proud', 'calm'], a: 0, why: '벽에 막혀 답답하고 좌절하는 핵심 이미지가 frustrated예요.' },
      context: { q: 'I felt ___ when my computer crashed right before I saved my report.', c: ['frustrated', 'grateful', 'calm', 'proud'], a: 0, why: '일이 안 풀려 답답하고 짜증 날 때 feel frustrated.' },
      colloc: { q: '좌절감을 느끼다: feel ___', c: ['frustrated', 'frustrating', 'frustrate', 'frustration'], a: 0, why: '내가 느끼는 감정은 -ed, 상황이 짜증나게 하면 frustrating이에요.' }
    }
  },
  {
    id: 'grateful', word: 'grateful', pos: '형용사', ipa: '/ˈɡreɪtfl/', cat: 'emotion', level: '중2',
    coreTitle: '받은 마음에 고마움이 차오름',
    coreDesc: '누군가 건넨 따뜻한 마음이 가슴에 닿아 “정말 고마워!” 하고 되돌려 주고 싶은 장면.',
    meanings: [
      { ko: '감사하는, 고마워하는', why: '받은 호의에 가슴이 따뜻해지며 고마워하는 핵심 느낌.', ex: 'I am grateful for your help.', exKo: '도와줘서 정말 고마워.' },
      { ko: '고마움이 담긴 (표정·말)', why: '마음속 고마움이 겉으로 드러난 모습.', ex: 'She gave me a grateful smile.', exKo: '그녀는 고마운 미소를 지어 보였다.' }
    ],
    parts: [{ k: '어근', t: 'grat', m: '고맙다·반갑다 (라틴어 gratus)' }, { k: '어미', t: '-ful', m: '~로 가득한' }],
    originNote: '라틴어 gratus “고마운, 반가운”에서 온 어간에 -ful “가득한”이 붙었어요. ‘고마움으로 가득 찬’ 그림이에요.',
    network: {
      syn: [{ w: 'thankful', d: '감사하는' }, { w: 'appreciative', d: '고마워하는' }],
      ant: [{ w: 'ungrateful', d: '은혜를 모르는' }],
      rel: [{ w: 'gratitude', d: '감사(명사)' }, { w: 'gratefully', d: '고맙게' }],
      col: [{ p: 'be grateful for', ko: '~에 감사하다', d: '고마운 대상' }, { p: 'be grateful to', ko: '~에게 감사하다', d: '고마운 사람' }, { p: 'deeply grateful', ko: '더없이 고마운', d: '' }]
    },
    spectrum: { points: [{ w: 'polite', ko: '예의 바른', d: '겉으로 공손한' }, { w: 'grateful', ko: '고마워하는', d: '진심으로 가슴이 따뜻해짐' }, { w: 'indebted', ko: '신세를 진', d: '꼭 갚아야 할 만큼' }], idx: 1 },
    quiz: {
      image: { q: '누군가 건넨 따뜻한 마음에 가슴이 환해지며 “고마워!”가 터져 나온다. 이 마음은?', c: ['grateful', 'ashamed', 'frustrated', 'anxious'], a: 0, why: '받은 마음에 고마움이 차오르는 핵심 이미지가 grateful이에요.' },
      context: { q: 'I am so ___ to my friends for cheering for me.', c: ['grateful', 'proud', 'curious', 'calm'], a: 0, why: '사람에게 고마울 때는 be grateful to + 사람.' },
      colloc: { q: '~에 감사하다: be grateful ___ your help', c: ['for', 'to', 'of', 'at'], a: 0, why: '도움 같은 것에는 for, 고마운 사람에는 to를 써요.' }
    }
  },
  {
    id: 'ashamed', word: 'ashamed', pos: '형용사', ipa: '/əˈʃeɪmd/', cat: 'emotion', level: '중3',
    coreTitle: '얼굴이 화끈, 고개가 푹',
    coreDesc: '잘못이 드러나 얼굴이 빨개지고 남들이 볼까 봐 고개를 푹 숙이는 장면.',
    meanings: [
      { ko: '부끄러워하는, 창피한', why: '얼굴이 화끈 달아오르고 고개가 푹 숙여지는 핵심 느낌.', ex: 'He was ashamed of his lie.', exKo: '그는 거짓말을 한 것이 부끄러웠다.' },
      { ko: '(be ashamed to) ~하기가 부끄러운', why: '너무 창피해서 차마 ~하지 못하는 느낌.', ex: 'I was ashamed to tell my mom the truth.', exKo: '나는 엄마에게 사실을 말하기가 너무 창피했다.' }
    ],
    parts: [{ k: '접두사', t: 'a-', m: '~한 상태로' }, { k: '어근', t: 'shame', m: '부끄러움' }, { k: '어미', t: '-ed', m: '~하게 된' }],
    originNote: '고대 영어 aseamod “부끄러움을 느끼는”에서 온 말. a- “~한 상태로” + shame “부끄러움” + -ed “~하게 된”으로 나뉘어요.',
    network: {
      syn: [{ w: 'embarrassed', d: '어쩔 줄 모르게 쑥스러운' }, { w: 'guilty', d: '죄책감이 드는' }, { w: 'humiliated', d: '망신당한' }],
      ant: [{ w: 'proud', d: '자랑스러운' }, { w: 'shameless', d: '뻔뻔한' }],
      rel: [{ w: 'shame', d: '부끄러움·수치' }, { w: 'shameful', d: '부끄러운 일인' }],
      col: [{ p: 'be ashamed of', ko: '~을 부끄러워하다', d: '' }, { p: 'be ashamed to', ko: '~하기가 부끄럽다', d: '' }, { p: 'feel ashamed', ko: '창피함을 느끼다', d: '' }]
    },
    spectrum: { points: [{ w: 'shy', ko: '수줍은', d: '낯가림·쑥스러움' }, { w: 'ashamed', ko: '부끄러운·창피한', d: '잘못이 드러나 얼굴이 화끈' }, { w: 'humiliated', ko: '망신당한', d: '남들 앞에서 무너질 만큼' }], idx: 1 },
    quiz: {
      image: { q: '얼굴이 빨개지고 두 손으로 얼굴을 가리며 고개를 푹 숙였다. 이 감정은?', c: ['ashamed', 'proud', 'confident', 'relieved'], a: 0, why: '얼굴이 화끈 달고 고개를 숙이는 핵심 이미지가 ashamed이에요.' },
      context: { q: 'She was ___ of being late again and said sorry to her teacher.', c: ['ashamed', 'curious', 'eager', 'grateful'], a: 0, why: 'be ashamed of = ~을 부끄러워하다.' },
      colloc: { q: '~을 부끄러워하다: be ashamed ___', c: ['of', 'to', 'for', 'with'], a: 0, why: 'be ashamed of + 명사(대상), be ashamed to + 동사원형.' }
    }
  },
  {
    id: 'eager', word: 'eager', pos: '형용사', ipa: '/ˈiːɡər/', cat: 'emotion', level: '중3',
    coreTitle: '어서 저것을! 몸이 앞으로',
    coreDesc: '“어서 해 보고 싶어!” 하고 몸을 앞으로 쏠리며 팔을 뻗는 장면. 마음이 불꽃처럼 앞으로 튀어 나가는 느낌.',
    meanings: [
      { ko: '열망하는, 간절히 ~하고 싶은', why: '하고 싶어 몸이 앞으로 쏠리는 핵심 느낌.', ex: 'The kids were eager to start the game.', exKo: '아이들은 게임을 시작하고 싶어 안달이 나 있었다.' },
      { ko: '열의가 넘치는, 적극적인', why: '무엇이든 해 보려고 눈이 반짝이는 모습.', ex: 'He is an eager learner.', exKo: '그는 배우려는 열의가 넘치는 사람이다.' }
    ],
    parts: [],
    originNote: '라틴어 acer “날카로운, 격렬한”에서 옛 프랑스어 aigre를 거쳐 온 말. 원래 ‘날카롭고 격한’ 느낌이 오늘날 ‘간절히 ~하고 싶은’으로 바뀌었어요.',
    network: {
      syn: [{ w: 'keen', d: '열심인·열망하는' }, { w: 'excited', d: '들뜬' }, { w: 'enthusiastic', d: '열정적인' }],
      ant: [{ w: 'reluctant', d: '꺼리는' }, { w: 'indifferent', d: '무관심한' }],
      rel: [{ w: 'eagerly', d: '간절히' }, { w: 'eagerness', d: '열망' }],
      col: [{ p: 'be eager to', ko: '~하고 싶어 안달이다', d: '' }, { p: 'be eager for', ko: '~을 열망하다', d: '' }, { p: 'an eager student', ko: '열의가 넘치는 학생', d: '' }]
    },
    spectrum: { points: [{ w: 'willing', ko: '기꺼이 하려는', d: '하라면 하겠음' }, { w: 'eager', ko: '열망하는', d: '하고 싶어 몸이 앞으로' }, { w: 'desperate', ko: '필사적인', d: '수단을 가리지 않을 만큼' }], idx: 1 },
    quiz: {
      image: { q: '“어서 저 별을 잡고 싶어!” 하고 몸을 앞으로 쏠리며 팔을 뻗었다. 이 마음은?', c: ['eager', 'calm', 'ashamed', 'relieved'], a: 0, why: '하고 싶어 몸이 앞으로 쏠리는 핵심 이미지가 eager예요.' },
      context: { q: 'Everyone was ___ to hear the good news, and their eyes were shining.', c: ['eager', 'ashamed', 'frustrated', 'calm'], a: 0, why: '간절히 ~하고 싶어 하는 모습 = be eager to.' },
      colloc: { q: '~하고 싶어 안달이다: be eager ___ win', c: ['to', 'for', 'of', 'at'], a: 0, why: 'be eager to + 동사원형, be eager for + 명사.' }
    }
  },
  {
    id: 'calm', word: 'calm', pos: '형용사·명사·동사', ipa: '/kɑːm/', cat: 'emotion', level: '중1',
    coreTitle: '바람이 멎은 호수처럼',
    coreDesc: '바람도 멎고 물결도 잔잔한 호수처럼, 마음이 가라앉아 고요하고 차분한 장면.',
    meanings: [
      { ko: '차분한, 침착한', why: '물결이 잔잔한 호수처럼 마음이 가라앉은 핵심 느낌.', ex: 'Stay calm and think carefully.', exKo: '침착하게 생각해.' },
      { ko: '(날씨·바다가) 잔잔한, 고요한', why: '원래 의미 그대로 — 바람이 멎어 물결이 없음.', ex: 'The sea was calm this morning.', exKo: '오늘 아침 바다는 잔잔했다.' },
      { ko: '가라앉히다, 진정시키다', why: '동사로 쓰이면 ‘잔잔하게 만든다’는 느낌.', ex: 'Take a deep breath to calm yourself.', exKo: '숨을 깊게 쉬며 마음을 가라앉혀.' }
    ],
    parts: [],
    originNote: '어원은 확실하지 않아요. 옛 프랑스어 calme “고요함, 잔잔함”에서 왔으며, 원래 ‘바람이 멈춰 바다가 잔잔한’ 상태를 가리키다가 마음의 평온으로 넓어졌어요.',
    network: {
      syn: [{ w: 'peaceful', d: '평화로운' }, { w: 'relaxed', d: '느긋한' }, { w: 'quiet', d: '조용한' }],
      ant: [{ w: 'anxious', d: '불안한' }, { w: 'nervous', d: '긴장한' }],
      rel: [{ w: 'calmly', d: '차분하게' }, { w: 'calm down', d: '진정하다' }],
      col: [{ p: 'stay calm', ko: '침착함을 유지하다', d: '' }, { p: 'calm down', ko: '진정하다', d: '' }, { p: 'a calm sea', ko: '잔잔한 바다', d: '' }]
    },
    spectrum: { points: [{ w: 'quiet', ko: '조용한', d: '소리만 없는 상태' }, { w: 'calm', ko: '차분한·잔잔한', d: '마음과 바다 모두 가라앉음' }, { w: 'frozen', ko: '얼어붙은', d: '꼼짝도 못 하게 멎음' }], idx: 1 },
    quiz: {
      image: { q: '바람이 멎고 물결이 하나 없이 잔잔한 호수 — 마음도 이렇게 가라앉아 있다. 이 상태는?', c: ['calm', 'anxious', 'eager', 'frustrated'], a: 0, why: '바람이 멎은 호수처럼 차분한 이미지가 calm이에요.' },
      context: { q: 'Before the big match, the coach told the players to stay ___.', c: ['calm', 'ashamed', 'grateful', 'curious'], a: 0, why: 'stay calm = 침착함을 유지하다.' },
      colloc: { q: '진정하다: ___ down', c: ['calm', 'drop', 'turn', 'hold'], a: 0, why: 'calm down = 마음을 가라앉히다.' }
    }
  },
  {
    id: 'proud', word: 'proud', pos: '형용사', ipa: '/praʊd/', cat: 'emotion', level: '중2',
    coreTitle: '가슴을 활짝 펴고 뿌듯',
    coreDesc: '해낸 일이 자랑스러워 가슴을 내밀고 메달을 반짝이며 서 있는 장면. 그 마음이 지나치면 ‘거만한’으로 보이기도 해요.',
    meanings: [
      { ko: '자랑스러운, 뿌듯한', why: '해낸 것이 자랑스러워 가슴을 펴는 핵심 느낌.', ex: 'I am proud of my little brother.', exKo: '나는 동생이 자랑스러워.' },
      { ko: '거만한, 오만한', why: '‘자랑스러움’이 지나쳐 남을 내려다보는 느낌.', ex: 'He was too proud to say sorry.', exKo: '그는 너무 거만해서 미안하다고 말하지 않았다.' }
    ],
    parts: [],
    originNote: '옛 프랑스어 prud “용감한, 훌륭한”에서 온 말(라틴어 prode “이로운, 쓸모 있는”과 관련). 원래 ‘뛰어나고 대단한’ 느낌이 ‘자랑스러운’과 ‘거만한’ 양쪽으로 갈라졌어요.',
    network: {
      syn: [{ w: 'pleased', d: '기쁜·만족스러운' }, { w: 'satisfied', d: '만족한' }, { w: 'arrogant', d: '거만한' }],
      ant: [{ w: 'ashamed', d: '부끄러운' }, { w: 'humble', d: '겸손한' }],
      rel: [{ w: 'pride', d: '자부심·자존심' }, { w: 'proudly', d: '자랑스럽게' }],
      col: [{ p: 'be proud of', ko: '~을 자랑스러워하다', d: '' }, { p: 'a proud moment', ko: '자랑스러운 순간', d: '' }, { p: 'proud parents', ko: '뿌듯한 부모', d: '' }]
    },
    spectrum: { points: [{ w: 'glad', ko: '반가운·기쁜', d: '좋은 일이 있어 기쁨' }, { w: 'proud', ko: '자랑스러운·뿌듯한', d: '이룬 것이 자랑스러움' }, { w: 'arrogant', ko: '거만한', d: '남보다 위에 있음을 뽐냄' }], idx: 1 },
    quiz: {
      image: { q: '메달을 가슴에 달고 가슴을 활짝 펴며 뿌듯하게 웃고 있다. 이 감정은?', c: ['proud', 'ashamed', 'curious', 'frustrated'], a: 0, why: '해낸 일이 자랑스러워 가슴을 펴는 핵심 이미지가 proud예요.' },
      context: { q: 'My parents were ___ of me when I showed them my report card.', c: ['proud', 'ashamed', 'curious', 'calm'], a: 0, why: 'be proud of = ~을 자랑스러워하다.' },
      colloc: { q: '~을 자랑스러워하다: be proud ___', c: ['of', 'to', 'for', 'at'], a: 0, why: 'be proud of + 자랑스러운 대상.' }
    }
  }
]);
