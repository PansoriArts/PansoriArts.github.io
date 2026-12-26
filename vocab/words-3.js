/* 단어 데이터 3 — 생각·판단 (10단어) */
window.VOCAB_WORDS = (window.VOCAB_WORDS || []).concat([
  {
    id: 'predict', word: 'predict', pos: '동사', ipa: '/prɪˈdɪkt/', cat: 'thought', level: '중2',
    coreTitle: '앞날의 선을 미리 그어 봄',
    coreDesc: '아직 오지 않은 일을 “이렇게 될 거야” 하고 점선으로 미리 그어 보는 장면.',
    meanings: [
      { ko: '(앞으로 일어날 일을) 예측하다', why: '아직 오지 않은 결과를 미리 점쳐 그리는 핵심 느낌.', ex: 'Scientists predict that the summer will be hotter.', exKo: '과학자들은 올여름이 더 덥다고 예측한다.' },
      { ko: '내다보다, 점치다', why: '자료나 경험을 바탕으로 앞날을 미리 말해 놓는 느낌.', ex: 'It is hard to predict what she will do next.', exKo: '그녀가 다음에 무엇을 할지 내다보기 어렵다.' }
    ],
    parts: [{ k: '접두사', t: 'pre-', m: '미리' }, { k: '어근', t: 'dict', m: '말하다 (라틴어 dicere)' }],
    originNote: '라틴어 praedicere “미리 말하다”(prae “미리” + dicere “말하다”)에서 온 말. 앞일을 미리 말해 놓는 그림이에요.',
    network: {
      syn: [{ w: 'forecast', d: '예보하다 — 날씨·앞날을 미리 알림' }, { w: 'foresee', d: '앞일을 내다보다' }, { w: 'expect', d: '예상하다' }],
      ant: [{ w: 'remember', d: '기억하다 — 이미 지난 일을 떠올림' }],
      rel: [{ w: 'prediction', d: '예측' }, { w: 'predictable', d: '예측 가능한' }],
      col: [{ p: 'predict the future', ko: '미래를 예측하다', d: '' }, { p: 'predict the weather', ko: '날씨를 예보하다', d: '' }, { p: 'hard to predict', ko: '예측하기 어려운', d: '' }]
    },
    spectrum: { points: [{ w: 'guess', ko: '짐작하다', d: '근거 없이 찍어 말함' }, { w: 'predict', ko: '예측하다', d: '자료·경험을 근거로 미리 말함' }, { w: 'foretell', ko: '예언하다', d: '신비한 힘으로 앞일을 미리 앎' }], idx: 1 },
    quiz: {
      image: { q: '아직 오지 않은 내일 날씨를 점선 그래프로 미리 그어 보고 있다. 핵심 단어는?', c: ['predict', 'reflect', 'observe', 'assume'], a: 0, why: '앞날의 선을 미리 그어 보는 핵심 이미지가 predict예요.' },
      context: { q: 'Scientists ___ that sea levels will rise in the next 50 years.', c: ['predict', 'remember', 'ignore', 'compare'], a: 0, why: '자료를 근거로 앞일을 미리 말하다 = predict.' },
      colloc: { q: '날씨를 예보하다: ___ the weather', c: ['predict', 'imagine', 'decide', 'explain'], a: 0, why: 'predict the weather = 날씨를 예보하다.' }
    }
  },
  {
    id: 'compare', word: 'compare', pos: '동사', ipa: '/kəmˈper/', cat: 'thought', level: '중1',
    coreTitle: '나란히 놓고 견줌',
    coreDesc: '두 물건을 나란히 놓고 어느 쪽이 더 큰지, 무엇이 같은지 자로 재듯 견주는 장면.',
    meanings: [
      { ko: '비교하다, 견주다', why: '두 개를 나란히 놓고 재 보는 핵심 동작.', ex: 'Compare the two pictures and find the differences.', exKo: '두 그림을 비교해 보고 다른 점을 찾아보세요.' },
      { ko: '~을 ~에 비유하다', why: '한쪽의 특징을 다른 쪽에 견주어 말하는 느낌 → compare life to a journey.', ex: 'Poets often compare life to a journey.', exKo: '시인들은 흔히 인생을 여행에 비유한다.' }
    ],
    parts: [{ k: '접두사', t: 'com-', m: '함께' }, { k: '어근', t: 'par(e)', m: '같은·동등한 (라틴어 par)' }],
    originNote: '라틴어 comparare “나란히 맞세우다”(com- “함께” + par “같은”)에서 온 말. ‘같은 자리에 놓고 견주는’ 그림이에요.',
    network: {
      syn: [{ w: 'contrast', d: '대조하다 — 다른 점을 콕 집어 맞세움' }, { w: 'weigh', d: '저울에 달다·견주다' }, { w: 'match', d: '짝지어 견주다' }],
      ant: [{ w: 'separate', d: '따로 떼어 놓다 — 견주지 않음' }],
      rel: [{ w: 'comparison', d: '비교' }, { w: 'comparable', d: '비교할 만한' }],
      col: [{ p: 'compare A with B', ko: 'A를 B와 비교하다', d: '' }, { p: 'compare prices', ko: '가격을 비교하다', d: '' }, { p: 'compared to', ko: '~에 비하면', d: '' }]
    },
    spectrum: { points: [{ w: 'look at', ko: '보다', d: '그냥 눈에 담음' }, { w: 'compare', ko: '비교하다', d: '나란히 놓고 견줌' }, { w: 'contrast', ko: '대조하다', d: '다른 점만 콕 집어 맞세움' }], idx: 1 },
    quiz: {
      image: { q: '빨간 사과와 주황 사과를 나란히 놓고 자로 길이를 재며 견주고 있다. 핵심 단어는?', c: ['compare', 'connect', 'predict', 'reflect'], a: 0, why: '나란히 놓고 견주는 핵심 이미지가 compare예요.' },
      context: { q: 'Let us ___ the two phones before we decide which one to buy.', c: ['compare', 'imagine', 'ignore', 'assume'], a: 0, why: '두 개를 견주다 = compare.' },
      colloc: { q: 'A를 B와 비교하다: ___ A with B', c: ['compare', 'connect', 'share', 'explain'], a: 0, why: 'compare A with B = A를 B와 견주다.' }
    }
  },
  {
    id: 'connect', word: 'connect', pos: '동사', ipa: '/kəˈnekt/', cat: 'thought', level: '중1',
    coreTitle: '두 점을 이어 묶음',
    coreDesc: '떨어져 있던 두 점을 고리로 이어 하나로 묶는 장면. 기차·전화가 이어지거나 마음이 통하는 것도 여기서 나와요.',
    meanings: [
      { ko: '잇다, 연결하다', why: '두 점을 고리로 이어 묶는 핵심 이미지.', ex: 'Connect the cable to the TV.', exKo: '케이블을 TV에 연결해.' },
      { ko: '이어지다, (교통·통신이) 통하다', why: '끊겨 있던 길이나 선이 서로 통해지는 느낌.', ex: 'This train connects to the airport bus.', exKo: '이 기차는 공항 버스와 이어져 있다.' },
      { ko: '(마음이) 통하다, 와닿다', why: '사람과 사람 사이에 마음의 선이 이어지는 느낌.', ex: 'I felt connected to the story.', exKo: '나는 그 이야기에 마음이 와닿았다.' }
    ],
    parts: [{ k: '접두사', t: 'con-', m: '함께' }, { k: '어근', t: 'nect', m: '묶다 (라틴어 nectere)' }],
    originNote: '라틴어 connectere “함께 묶다”(con- “함께” + nectere “묶다”)에서 온 말. 이어서 묶는 그림이에요.',
    network: {
      syn: [{ w: 'link', d: '잇다' }, { w: 'join', d: '이어 붙이다' }, { w: 'attach', d: '붙이다' }],
      ant: [{ w: 'separate', d: '떼어 놓다' }, { w: 'disconnect', d: '연결을 끊다' }],
      rel: [{ w: 'connection', d: '연결' }, { w: 'connected', d: '이어진' }],
      col: [{ p: 'connect A to B', ko: 'A를 B에 연결하다', d: '' }, { p: 'connect with people', ko: '사람들과 마음이 통하다', d: '' }, { p: 'connect the dots', ko: '점들을 이어 선을 긋다', d: '' }]
    },
    spectrum: { points: [{ w: 'touch', ko: '맞닿다', d: '가장자리가 스침' }, { w: 'connect', ko: '연결하다', d: '고리로 이어 묶음' }, { w: 'combine', ko: '합치다', d: '하나로 아예 합침' }], idx: 1 },
    quiz: {
      image: { q: '떨어져 있던 두 점이 고리 세 개로 이어져 하나로 묶였다. 핵심 단어는?', c: ['connect', 'compare', 'ignore', 'shrink'], a: 0, why: '두 점을 고리로 이어 묶는 핵심 이미지가 connect예요.' },
      context: { q: 'You can ___ your phone to the classroom screen to show the video.', c: ['connect', 'predict', 'decide', 'observe'], a: 0, why: '기기를 이어 연결하다 = connect.' },
      colloc: { q: '점들을 이어 그림을 완성하다: ___ the dots', c: ['connect', 'compare', 'reflect', 'assume'], a: 0, why: 'connect the dots = 점들을 이어 선을 긋다.' }
    }
  },
  {
    id: 'imagine', word: 'imagine', pos: '동사', ipa: '/ɪˈmædʒɪn/', cat: 'thought', level: '중1',
    coreTitle: '머릿속에 장면을 띄움',
    coreDesc: '보고 있지 않은 것도 머릿속에 그림처럼 떠올리는 장면. “아마 그렇겠지” 하고 짐작할 때도 써요.',
    meanings: [
      { ko: '상상하다', why: '머릿속에 없는 장면을 그림처럼 띄우는 핵심 느낌.', ex: 'Imagine a world without trees.', exKo: '나무가 없는 세상을 상상해 봐.' },
      { ko: '(아마 ~라고) 짐작하다, 생각하다', why: '머릿속에 그려 보니 그럴 것 같다는 느낌.', ex: 'I imagine she is still at school.', exKo: '아마 그녀는 아직 학교에 있을 거야.' }
    ],
    parts: [{ k: '어근', t: 'imagin', m: '그림·모습 (라틴어 imago에서 온 어간)' }],
    originNote: '라틴어 imaginari “머릿속에 그림을 그리다”에서 온 말. imago “그림, 모습”이 뿌리예요.',
    network: {
      syn: [{ w: 'picture', d: '머릿속에 그리다' }, { w: 'envision', d: '미래를 그려 보다' }, { w: 'suppose', d: '짐작하다' }],
      ant: [{ w: 'experience', d: '실제로 겪다 — 상상이 아니라 현실' }],
      rel: [{ w: 'imagination', d: '상상력' }, { w: 'imaginary', d: '상상 속의' }],
      col: [{ p: 'imagine a world', ko: '세상을 상상하다', d: '' }, { p: 'I imagine so', ko: '그럴 것 같아', d: '' }, { p: 'hard to imagine', ko: '상상하기 어려운', d: '' }]
    },
    spectrum: { points: [{ w: 'guess', ko: '대충 짐작하다', d: '근거 없이 찍음' }, { w: 'imagine', ko: '상상하다', d: '머릿속에 장면을 띄움' }, { w: 'daydream', ko: '꿈에 빠져 상상하다', d: '현실을 잊을 만큼' }], idx: 1 },
    quiz: {
      image: { q: '눈을 감고 머릿속에 행성과 로켓이 뜬 장면을 띄우고 있다. 핵심 단어는?', c: ['imagine', 'observe', 'compare', 'explain'], a: 0, why: '머릿속에 그림을 띄우는 핵심 이미지가 imagine이에요.' },
      context: { q: 'Can you ___ what life will be like in 2100?', c: ['imagine', 'observe', 'ignore', 'connect'], a: 0, why: '머릿속에 그려 보다 = imagine.' },
      colloc: { q: '그럴 것 같아: I ___ so.', c: ['imagine', 'explain', 'observe', 'ignore'], a: 0, why: 'I imagine so = 그럴 것 같아.' }
    }
  },
  {
    id: 'assume', word: 'assume', pos: '동사', ipa: '/əˈsuːm/', cat: 'thought', level: '중3',
    coreTitle: '확인 없이 “그렇겠지” 하고 딛는 발',
    coreDesc: '다리를 놓기 전에 “단단하겠지” 하고 일단 딛어 보는 장면. 확인 없이 짐작하는 것, 그리고 일을 떠맡는 것.',
    meanings: [
      { ko: '~라고 가정하다, 짐작하다', why: '확인하지 않고 “그러겠지” 하고 딛는 핵심 느낌.', ex: 'Let us assume that the story is true.', exKo: '그 이야기가 사실이라고 가정해 보자.' },
      { ko: '(책임·역할을) 떠맡다', why: '“내가 맡겠습니다” 하고 그 자리를 딛고 서는 느낌.', ex: 'She assumed the role of leader.', exKo: '그녀는 리더 역할을 떠맡았다.' }
    ],
    parts: [{ k: '접두사', t: 'as-(ad-)', m: '~쪽으로' }, { k: '어근', t: 'sume', m: '취하다·잡다 (라틴어 sumere)' }],
    originNote: '라틴어 assumere “자기 쪽으로 취하다, 떠맡다”(ad- “~쪽으로” + sumere “취하다”)에서 온 말. ‘내 쪽으로 가져와 의지하는’ 그림이에요.',
    network: {
      syn: [{ w: 'suppose', d: '가정하다' }, { w: 'presume', d: '미루어 짐작하다' }, { w: 'take on', d: '떠맡다' }],
      ant: [{ w: 'prove', d: '증명하다 — 확인해서 참임을 밝힘' }, { w: 'verify', d: '확인하다' }],
      rel: [{ w: 'assumption', d: '가정·가정 사항' }, { w: 'assumed', d: '가정된' }],
      col: [{ p: 'assume that', ko: '~라고 가정하다', d: '' }, { p: 'assume responsibility', ko: '책임을 떠맡다', d: '' }, { p: 'let us assume', ko: '가정해 보자', d: '' }]
    },
    spectrum: { points: [{ w: 'guess', ko: '찍어 말하다', d: '근거 없이 말함' }, { w: 'assume', ko: '가정하다', d: '확인 없이 사실이라고 딛음' }, { w: 'believe', ko: '굳게 믿다', d: '진심으로 참이라고 여김' }], idx: 1 },
    quiz: {
      image: { q: '확인도 안 한 “?” 표지판을 “단단하겠지” 하고 밟고 건너가는 사람. 핵심 단어는?', c: ['assume', 'observe', 'compare', 'reflect'], a: 0, why: '확인 없이 ~겠지 하고 딛는 핵심 이미지가 assume이에요.' },
      context: { q: 'Do not ___ that everyone agrees with you. Ask them first.', c: ['assume', 'explain', 'connect', 'shrink'], a: 0, why: '확인 없이 ~라고 짐작하다 = assume.' },
      colloc: { q: '책임을 떠맡다: ___ responsibility', c: ['assume', 'predict', 'imagine', 'compare'], a: 0, why: 'assume responsibility = 책임을 떠맡다.' }
    }
  },
  {
    id: 'decide', word: 'decide', pos: '동사', ipa: '/dɪˈsaɪd/', cat: 'thought', level: '중1',
    coreTitle: '갈림길에서 하나를 고름',
    coreDesc: '두 길이 갈라지는 곳에 서서 재 보고 나서 한쪽을 딱 잘라 고르는 장면.',
    meanings: [
      { ko: '(고민 끝에) 결정하다', why: '갈림길에서 하나를 딱 고르는 핵심 느낌.', ex: 'We need to decide where to go for the trip.', exKo: '우리는 여행지를 정해야 한다.' },
      { ko: '판정하다, 가리다', why: '여러 것 중 답을 잘라 딱 정하는 느낌.', ex: 'The judge will decide who wins.', exKo: '심사위원이 누가 이길지 가릴 것이다.' }
    ],
    parts: [{ k: '접두사', t: 'de-', m: '~에서 떨어져' }, { k: '어근', t: 'cide', m: '자르다 (라틴어 caedere)' }],
    originNote: '라틴어 decidere “잘라 내다, 결정하다”(de- “~에서 떨어져” + caedere “자르다”)에서 온 말. 고민거리를 ‘딱 잘라 내어’ 정하는 그림이에요.',
    network: {
      syn: [{ w: 'choose', d: '고르다' }, { w: 'determine', d: '결정하다·가리다' }, { w: 'settle', d: '매듭짓다' }],
      ant: [{ w: 'hesitate', d: '망설이다' }, { w: 'delay', d: '미루다' }],
      rel: [{ w: 'decision', d: '결정' }, { w: 'decisive', d: '결단력 있는' }],
      col: [{ p: 'decide to', ko: '~하기로 결정하다', d: '' }, { p: 'decide on', ko: '~을 선택하다', d: '' }, { p: 'make a decision', ko: '결정을 내리다', d: '' }]
    },
    spectrum: { points: [{ w: 'consider', ko: '곰곰이 따지다', d: '아직 고르지 못함' }, { w: 'decide', ko: '결정하다', d: '잘라 내듯 딱 고름' }, { w: 'determine', ko: '단단히 정하다', d: '뜻을 굳혀 못 박음' }], idx: 1 },
    quiz: {
      image: { q: '두 갈래 길 앞에 서서 고민하다가 한쪽에 체크 표시를 하고 나아갔다. 핵심 단어는?', c: ['decide', 'imagine', 'observe', 'connect'], a: 0, why: '갈림길에서 하나를 딱 고르는 핵심 이미지가 decide예요.' },
      context: { q: 'After thinking for a long time, she ___ to join the art club.', c: ['decided', 'imagined', 'observed', 'compared'], a: 0, why: 'decide to + 동사원형 = ~하기로 결정하다.' },
      colloc: { q: '~하기로 결정하다: ___ to join', c: ['decide', 'predict', 'reflect', 'assume'], a: 0, why: 'decide to join = 가입하기로 결정하다.' }
    }
  },
  {
    id: 'reflect', word: 'reflect', pos: '동사', ipa: '/rɪˈflekt/', cat: 'thought', level: '중3',
    coreTitle: '비친 모습을 다시 봄',
    coreDesc: '빛이 거울·물에 되튀어 비치는 장면. ‘다시 되돌아 본다’는 느낌이 ‘곱씹어 생각하다’로도 이어져요.',
    meanings: [
      { ko: '반사하다, 비추다', why: '빛이나 모습이 거울·물에 되튀는 핵심 이미지.', ex: 'The lake reflects the mountains.', exKo: '호수에 산이 비친다.' },
      { ko: '곱씹어 생각하다, 되돌아보다', why: '지난 일을 ‘다시 비춰 보듯’ 돌아보는 느낌.', ex: 'Take time to reflect on your day.', exKo: '하루를 되돌아보는 시간을 가져 봐.' },
      { ko: '(속을) 드러내다, 나타내다', why: '겉에 비치는 것처럼 속을 보여 주는 느낌.', ex: 'The test reflects how hard you studied.', exKo: '그 시험은 얼마나 열심히 공부했는지 보여 준다.' }
    ],
    parts: [{ k: '접두사', t: 're-', m: '뒤로, 다시' }, { k: '어근', t: 'flect', m: '굽히다 (라틴어 flectere)' }],
    originNote: '라틴어 reflectere “뒤로 굽히다, 되돌리다”(re- “뒤로” + flectere “굽히다”)에서 온 말. 빛이 튕겨 뒤로 굽어 나가는 그림이에요.',
    network: {
      syn: [{ w: 'mirror', d: '비추다·거울처럼 보여 주다' }, { w: 'show', d: '나타내다' }, { w: 'consider', d: '곰곰이 생각하다' }],
      ant: [{ w: 'ignore', d: '무시하다 — 돌아보지 않음' }],
      rel: [{ w: 'reflection', d: '반사·곱씹음' }, { w: 'reflective', d: '반사하는·생각이 깊은' }],
      col: [{ p: 'reflect on', ko: '되돌아보다', d: '' }, { p: 'be reflected in', ko: '~에 비치다', d: '' }, { p: 'reflect light', ko: '빛을 반사하다', d: '' }]
    },
    spectrum: { points: [{ w: 'glimpse', ko: '스쳐 보기', d: '잠깐 눈에 담음' }, { w: 'reflect', ko: '되돌아보다·비치다', d: '거울처럼 다시 마주 봄' }, { w: 'overthink', ko: '지나치게 곱씹다', d: '끝없이 되새겨 지침' }], idx: 1 },
    quiz: {
      image: { q: '호수에 나무 그림자가 거울처럼 비치고, 그 물을 내려다보며 생각에 잠긴 사람. 핵심 단어는?', c: ['reflect', 'predict', 'connect', 'shrink'], a: 0, why: '비친 모습을 다시 보는 핵심 이미지가 reflect예요.' },
      context: { q: 'Before you go to bed, ___ on what you learned today.', c: ['reflect', 'assume', 'imagine', 'ignore'], a: 0, why: 'reflect on = 되돌아보다, 곱씹다.' },
      colloc: { q: '하루를 되돌아보다: ___ on your day', c: ['reflect', 'predict', 'observe', 'decide'], a: 0, why: 'reflect on your day = 하루를 돌아보다.' }
    }
  },
  {
    id: 'explain', word: 'explain', pos: '동사', ipa: '/ɪkˈspleɪn/', cat: 'thought', level: '중1',
    coreTitle: '복잡한 것을 납작하게 펴서 보여 줌',
    coreDesc: '접혀서 알쏭달쏭하던 것을 활짝 펴서 “이래서 이래!” 하고 보여 주는 장면.',
    meanings: [
      { ko: '설명하다', why: '복잡한 것을 펴서 알아듣기 쉽게 보여 주는 핵심 느낌.', ex: 'Can you explain this rule to me?', exKo: '이 규칙을 나에게 설명해 줄래?' },
      { ko: '이유를 밝히다, 해명하다', why: '“왜 그랬는지”를 풀어서 밝히는 느낌.', ex: 'He explained why he was late.', exKo: '그는 왜 늦었는지 해명했다.' }
    ],
    parts: [{ k: '접두사', t: 'ex-', m: '밖으로' }, { k: '어근', t: 'plain', m: '평평한·명백한 (라틴어 planus)' }],
    originNote: '라틴어 explanare “평평하게 펴다, 밝히다”(ex- “밖으로” + planus “평평한”)에서 온 말. 구겨진 것을 펴서 납작하게 보여 주는 그림이에요.',
    network: {
      syn: [{ w: 'describe', d: '설명하다·묘사하다' }, { w: 'clarify', d: '명확히 하다' }, { w: 'show', d: '보여 주다' }],
      ant: [{ w: 'confuse', d: '헷갈리게 하다' }, { w: 'hide', d: '숨기다' }],
      rel: [{ w: 'explanation', d: '설명' }, { w: 'explain away', d: '변명으로 넘기다' }],
      col: [{ p: 'explain how', ko: '~하는 방법을 설명하다', d: '' }, { p: 'explain why', ko: '왜인지 설명하다', d: '' }, { p: 'explain the rules', ko: '규칙을 설명하다', d: '' }]
    },
    spectrum: { points: [{ w: 'mention', ko: '언뜻 말하다', d: '스치듯 화제에 올림' }, { w: 'explain', ko: '설명하다', d: '펴서 알아듣게 보여 줌' }, { w: 'prove', ko: '증명하다', d: '근거로 확실히 밝힘' }], idx: 1 },
    quiz: {
      image: { q: '칠판에 A에서 B로 가는 그림을 그리며 “왜냐면…” 하고 풀어서 알려 준다. 핵심 단어는?', c: ['explain', 'predict', 'ignore', 'shrink'], a: 0, why: '복잡한 것을 펴서 보여 주는 핵심 이미지가 explain이에요.' },
      context: { q: 'Could you ___ how this game works? I have never played it.', c: ['explain', 'compare', 'assume', 'reflect'], a: 0, why: '방법을 알려 주다 = explain how.' },
      colloc: { q: '규칙을 설명하다: ___ the rules', c: ['explain', 'predict', 'decide', 'observe'], a: 0, why: 'explain the rules = 규칙을 알려 주다.' }
    }
  },
  {
    id: 'observe', word: 'observe', pos: '동사', ipa: '/əbˈzɜːrv/', cat: 'thought', level: '중3',
    coreTitle: '눈을 크게 뜨고 낱낱이 봄',
    coreDesc: '돋보기로 잎사귀의 무늬와 벌레까지 유심히 살피는 장면. “지키고 살핀다”는 원래 느낌이 규칙을 지키는 데도 남아 있어요.',
    meanings: [
      { ko: '관찰하다, 주의 깊게 살펴보다', why: '돋보기로 유심히 살피는 핵심 이미지.', ex: 'We observed the ants carrying food.', exKo: '우리는 개미들이 먹이를 나르는 것을 관찰했다.' },
      { ko: '(법·규칙을) 준수하다, 지키다', why: '‘눈여겨 지킨다’는 원래 느낌 → 규칙을 그대로 따름.', ex: 'Drivers must observe the speed limit.', exKo: '운전자는 속도 제한을 지켜야 한다.' },
      { ko: '알아채다, 눈에 띄다', why: '유심히 보다가 “어?” 하고 발견하는 느낌.', ex: 'I observed a small change in her voice.', exKo: '나는 그녀 목소리의 작은 변화를 알아챘다.' }
    ],
    parts: [{ k: '접두사', t: 'ob-', m: '~앞에, ~쪽으로' }, { k: '어근', t: 'serve', m: '지키다·살피다 (라틴어 servare)' }],
    originNote: '라틴어 observare “지켜보다, 주의 깊게 살피다”(ob- “~쪽으로” + servare “지키다”)에서 온 말. 눈을 붙여 놓고 지켜보는 그림이에요.',
    network: {
      syn: [{ w: 'watch', d: '지켜보다' }, { w: 'notice', d: '알아채다' }, { w: 'obey', d: '따르다 — 규칙에' }],
      ant: [{ w: 'ignore', d: '무시하다' }, { w: 'overlook', d: '못 보고 지나치다' }],
      rel: [{ w: 'observation', d: '관찰' }, { w: 'observer', d: '관찰자' }],
      col: [{ p: 'observe carefully', ko: '자세히 관찰하다', d: '' }, { p: 'observe the rules', ko: '규칙을 지키다', d: '' }, { p: 'a careful observation', ko: '면밀한 관찰', d: '' }]
    },
    spectrum: { points: [{ w: 'glance', ko: '흘깃 보다', d: '잠깐 스침' }, { w: 'observe', ko: '유심히 살피다·지키다', d: '돋보기로 오래 들여다봄' }, { w: 'stare', ko: '빤히 쳐다보다', d: '눈을 떼지 못하고' }], idx: 1 },
    quiz: {
      image: { q: '돋보기로 잎사귀 위의 무당벌레를 낱낱이 살피고 기록하고 있다. 핵심 단어는?', c: ['observe', 'ignore', 'predict', 'imagine'], a: 0, why: '유심히 낱낱이 살피는 핵심 이미지가 observe예요.' },
      context: { q: 'Scientists ___ the birds every spring to learn where they fly.', c: ['observe', 'assume', 'decide', 'shrink'], a: 0, why: '유심히 살펴보다 = observe.' },
      colloc: { q: '규칙을 지키다: ___ the rules', c: ['observe', 'predict', 'reflect', 'assume'], a: 0, why: 'observe the rules = 규칙을 지키다(원래 느낌: 눈여겨 지킴).' }
    }
  },
  {
    id: 'ignore', word: 'ignore', pos: '동사', ipa: '/ɪɡˈnɔːr/', cat: 'thought', level: '중2',
    coreTitle: '보고도 못 본 척, 귀를 닫음',
    coreDesc: '알림이 울리고 부르는데 이어폰을 꽂고 못 들은 척 고개를 돌리는 장면. “알지 못하다”가 원래 뜻이에요.',
    meanings: [
      { ko: '무시하다, 거들떠보지 않다', why: '보고도 못 본 척 등을 돌리는 핵심 느낌.', ex: 'He ignored my text message all day.', exKo: '그는 하루 종일 내 문자를 무시했다.' },
      { ko: '(조언·경고를) 묵살하다, 못 들은 척하다', why: '귀를 닫고 들은 척도 안 하는 느낌.', ex: 'Do not ignore the teacher’s advice.', exKo: '선생님의 조언을 묵살하지 마.' }
    ],
    parts: [{ k: '접두사', t: 'in-', m: '아니다' }, { k: '어근', t: 'gno(r)', m: '알다 (라틴어 gnoscere “알다”)' }],
    originNote: '라틴어 ignorare “알지 못하다”(in- “아니다” + gno “알다”)에서 온 말. 원래 ‘모른다’였는데, 오늘날에는 ‘알면서도 거들떠보지 않는다’는 뜻이 중심이 됐어요.',
    network: {
      syn: [{ w: 'neglect', d: '돌보지 않다·소홀히 하다' }, { w: 'overlook', d: '못 본 척 넘기다' }, { w: 'dismiss', d: '일축하다' }],
      ant: [{ w: 'notice', d: '알아채다' }, { w: 'observe', d: '관찰하다' }],
      rel: [{ w: 'ignorant', d: '무지한' }, { w: 'ignorance', d: '무지' }],
      col: [{ p: 'ignore a message', ko: '문자를 무시하다', d: '' }, { p: 'ignore the warning', ko: '경고를 묵살하다', d: '' }, { p: 'completely ignore', ko: '완전히 무시하다', d: '' }]
    },
    spectrum: { points: [{ w: 'overlook', ko: '못 보고 지나침', d: '실수로 놓침' }, { w: 'ignore', ko: '무시하다', d: '알면서 못 본 척' }, { w: 'reject', ko: '거부하다', d: '받아들이지 않음' }], idx: 1 },
    quiz: {
      image: { q: '알림이 “!” 하고 울리는데 이어폰을 꽂고 못 본 척 고개를 돌린다. 핵심 단어는?', c: ['ignore', 'observe', 'compare', 'explain'], a: 0, why: '보고도 못 본 척 귀를 닫는 핵심 이미지가 ignore예요.' },
      context: { q: 'It is rude to ___ someone when they are speaking to you.', c: ['ignore', 'observe', 'reflect', 'connect'], a: 0, why: '거들떠보지 않다 = ignore.' },
      colloc: { q: '경고를 묵살하다: ___ the warning', c: ['ignore', 'predict', 'assume', 'decide'], a: 0, why: 'ignore the warning = 경고를 묵살하다.' }
    }
  }
]);
