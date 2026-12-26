/* 단어 데이터 5 — 변화·성장 (10단어) */
window.VOCAB_WORDS = (window.VOCAB_WORDS || []).concat([
  {
    id: 'adapt', word: 'adapt', pos: '동사', ipa: '/əˈdæpt/', cat: 'growth', level: '중3',
    coreTitle: '주변에 맞춰 몸빛을 바꿈',
    coreDesc: '잎 위에 앉은 카멜레온이 주변과 같은 색으로 몸을 바꾸듯, 새 환경에 맞게 자신을 바꾸는 장면.',
    meanings: [
      { ko: '적응하다, 적응시키다', why: '새 환경에 맞게 자신을 바꾸는 핵심 이미지.', ex: 'Animals adapt to their environment.', exKo: '동물들은 환경에 적응한다.' },
      { ko: '(원작을) 각색하다, 변형하다', why: '다른 모습에 맞게 고쳐 바꾸는 느낌 → adapt a novel into a movie.', ex: 'The movie was adapted from a true story.', exKo: '그 영화는 실제 이야기를 각색한 것이다.' }
    ],
    parts: [{ k: '접두사', t: 'ad-', m: '~에 맞게, ~쪽으로' }, { k: '어근', t: 'apt', m: '알맞은 (라틴어 aptus)' }],
    originNote: '라틴어 adaptare “~에 맞추다”(ad- “~에” + aptare “맞추다”, aptus “알맞은”)에서 온 말. ‘딱 맞게 고쳐 끼우는’ 그림이에요.',
    network: {
      syn: [{ w: 'adjust', d: '조절하다·적응하다' }, { w: 'fit', d: '맞추다' }, { w: 'modify', d: '고치다·변형하다' }],
      ant: [{ w: 'resist', d: '버티며 맞서다 — 바꾸지 않으려 함' }],
      rel: [{ w: 'adaptation', d: '적응·각색' }, { w: 'adaptable', d: '적응력 있는' }],
      col: [{ p: 'adapt to', ko: '~에 적응하다', d: '' }, { p: 'adapt a novel', ko: '소설을 각색하다', d: '' }, { p: 'adapt quickly', ko: '빨리 적응하다', d: '' }]
    },
    spectrum: { points: [{ w: 'change', ko: '바꾸다', d: '아무렇게나 달라짐' }, { w: 'adapt', ko: '적응하다', d: '주변에 맞게 고쳐 바뀜' }, { w: 'transform', ko: '탈바꿈하다', d: '완전히 다른 모습이 됨' }], idx: 1 },
    quiz: {
      image: { q: '잎 위에 앉은 카멜레온이 주변과 같은 초록빛으로 몸빛을 바꿨다. 핵심 단어는?', c: ['adapt', 'ignore', 'limit', 'compare'], a: 0, why: '주변에 맞춰 몸을 바꾸는 핵심 이미지가 adapt예요.' },
      context: { q: 'When I moved to a new school, it took time to ___ to the new rules.', c: ['adapt', 'predict', 'explain', 'observe'], a: 0, why: 'adapt to = ~에 적응하다.' },
      colloc: { q: '환경에 적응하다: ___ to the environment', c: ['adapt', 'connect', 'compare', 'share'], a: 0, why: 'adapt to the environment = 환경에 적응하다.' }
    }
  },
  {
    id: 'improve', word: 'improve', pos: '동사', ipa: '/ɪmˈpruːv/', cat: 'growth', level: '중2',
    coreTitle: '한 단계씩 더 나아짐',
    coreDesc: '계단을 한 칸씩 올라가듯, 어제보다 더 나은 쪽으로 나아지는 장면.',
    meanings: [
      { ko: '향상되다, 나아지다', why: '한 단계씩 위로 올라가는 핵심 느낌.', ex: 'My English is improving every day.', exKo: '내 영어는 날마다 나아지고 있다.' },
      { ko: '개선하다, 향상시키다', why: '더 나은 쪽으로 고쳐 올리는 느낌.', ex: 'I want to improve my writing skills.', exKo: '나는 쓰기 실력을 향상시키고 싶다.' }
    ],
    parts: [{ k: '접두사', t: 'im-(em-)', m: '~로 만들다' }, { k: '어근', t: 'prove', m: '이득·이로움 (옛 프랑스어 prou)' }],
    originNote: '옛 프랑스어 emprower “이득이 되게 하다”에서 온 말. em- “~로 만들다” + prou “이득” — ‘더 이득이 되는 쪽으로 만드는’ 그림이에요.',
    network: {
      syn: [{ w: 'get better', d: '나아지다' }, { w: 'enhance', d: '높이다·더 낫게 하다' }, { w: 'develop', d: '발달시키다' }],
      ant: [{ w: 'worsen', d: '나빠지다' }, { w: 'hurt', d: '해치다 — 나쁘게 만듦' }],
      rel: [{ w: 'improvement', d: '향상' }, { w: 'improved', d: '개선된' }],
      col: [{ p: 'improve skills', ko: '실력을 향상하다', d: '' }, { p: 'improve quickly', ko: '빨리 나아지다', d: '' }, { p: 'room for improvement', ko: '개선할 여지', d: '' }]
    },
    spectrum: { points: [{ w: 'keep', ko: '유지하다', d: '그대로 머묾' }, { w: 'improve', ko: '향상되다·개선하다', d: '한 단계씩 더 나아짐' }, { w: 'perfect', ko: '완벽하게 하다', d: '흠없이 다듬음' }], idx: 1 },
    quiz: {
      image: { q: '계단을 한 칸씩 밟고 올라가며 옆의 그래프가 위로 솟는다. 핵심 단어는?', c: ['improve', 'shrink', 'drop', 'ignore'], a: 0, why: '한 단계씩 더 나아지는 핵심 이미지가 improve예요.' },
      context: { q: 'If you practice every day, your speaking will ___ a lot.', c: ['improve', 'shrink', 'ignore', 'assume'], a: 0, why: '실력이 나아지다 = improve.' },
      colloc: { q: '실력을 향상하다: ___ your skills', c: ['improve', 'compare', 'share', 'observe'], a: 0, why: 'improve your skills = 실력을 향상하다.' }
    }
  },
  {
    id: 'expand', word: 'expand', pos: '동사', ipa: '/ɪkˈspænd/', cat: 'growth', level: '중3',
    coreTitle: '안에서 밖으로 부풀어 넓어짐',
    coreDesc: '작은 네모가 사방으로 부풀어 큰 네모로 넓어지는 장면. 사업·지식·풍선 모두 이 이미지.',
    meanings: [
      { ko: '확장하다, 확대하다', why: '작은 것이 사방으로 부풀어 넓어지는 핵심 이미지.', ex: 'The company plans to expand its business.', exKo: '그 회사는 사업을 확장할 계획이다.' },
      { ko: '확대되다, 넓어지다', why: '저절로 부풀어 커지는 느낌.', ex: 'Metal expands when it gets hot.', exKo: '금속은 뜨거워지면 팽창한다.' }
    ],
    parts: [{ k: '접두사', t: 'ex-', m: '밖으로' }, { k: '어근', t: 'pand', m: '펴다 (라틴어 pandere)' }],
    originNote: '라틴어 expandere “밖으로 펴다”(ex- “밖으로” + pandere “펴다”)에서 온 말. 접힌 것을 활짝 밖으로 펴는 그림이에요.',
    network: {
      syn: [{ w: 'enlarge', d: '크게 하다' }, { w: 'extend', d: '늘리다·뻗다' }, { w: 'grow', d: '자라다' }],
      ant: [{ w: 'shrink', d: '줄어들다' }, { w: 'contract', d: '수축하다' }],
      rel: [{ w: 'expansion', d: '확장' }, { w: 'expansive', d: '넓은' }],
      col: [{ p: 'expand the business', ko: '사업을 확장하다', d: '' }, { p: 'expand knowledge', ko: '지식을 넓히다', d: '' }, { p: 'expand into', ko: '~로 뻗어 나가다', d: '' }]
    },
    spectrum: { points: [{ w: 'stretch', ko: '늘이다', d: '한쪽으로 잡아 늘임' }, { w: 'expand', ko: '확장하다', d: '사방으로 부풀어 넓어짐' }, { w: 'explode', ko: '폭발하다', d: '한순간에 터져 퍼짐' }], idx: 1 },
    quiz: {
      image: { q: '작은 파란 네모가 사방 화살표를 따라 커다란 네모로 부풀었다. 핵심 단어는?', c: ['expand', 'shrink', 'drop', 'limit'], a: 0, why: '안에서 밖으로 부풀어 넓어지는 핵심 이미지가 expand예요.' },
      context: { q: 'Reading many books helps you ___ your knowledge.', c: ['expand', 'shrink', 'ignore', 'assume'], a: 0, why: '지식·사업을 넓히다 = expand.' },
      colloc: { q: '사업을 확장하다: ___ the business', c: ['expand', 'shrink', 'compare', 'share'], a: 0, why: 'expand the business = 사업을 확장하다.' }
    }
  },
  {
    id: 'shrink', word: 'shrink', pos: '동사', ipa: '/ʃrɪŋk/', cat: 'growth', level: '중2',
    coreTitle: '크던 것이 쪼그라듦',
    coreDesc: '커다란 풍선이 오그라들어 작아지고, 무서우면 몸이 움츠러드는 장면.',
    meanings: [
      { ko: '(크기·양이) 줄어들다, 수축하다', why: '커다란 것이 쪼그라들어 작아지는 핵심 이미지.', ex: 'My sweater shrank in the wash.', exKo: '내 스웨터가 빨래 후에 줄어들었다.' },
      { ko: '(옷을) 줄이다, 작아지게 하다', why: '작아지게 만드는 느낌.', ex: 'Hot water can shrink wool.', exKo: '뜨거운 물은 울을 줄일 수 있다.' },
      { ko: '겁이 나 움츠러들다, 꺼리다', why: '작아지듯 몸을 움츠리며 피하는 느낌 → shrink from danger.', ex: 'He did not shrink from the challenge.', exKo: '그는 도전 앞에서 움츠러들지 않았다.' }
    ],
    parts: [{ k: '어근', t: 'shrink', m: '오그라들다 (고대 영어 scrimcan “주름지게 하다”)' }],
    originNote: '고대 영어 scrimcan “주름지게 하다”에서 온 말. ‘오그라들어 작아진다’는 이미지예요.',
    network: {
      syn: [{ w: 'contract', d: '수축하다' }, { w: 'decrease', d: '줄다' }, { w: 'narrow', d: '좁아지다' }],
      ant: [{ w: 'expand', d: '확장하다' }, { w: 'grow', d: '자라다' }],
      rel: [{ w: 'shrinkage', d: '수축·감소' }, { w: 'shrinking', d: '줄어드는' }],
      col: [{ p: 'shrink in the wash', ko: '빨래 후 줄어들다', d: '' }, { p: 'shrink from', ko: '~를 꺼리다', d: '' }, { p: 'shrink in fear', ko: '겁에 질려 움츠러들다', d: '' }]
    },
    spectrum: { points: [{ w: 'reduce', ko: '줄이다', d: '양을 덜어 냄' }, { w: 'shrink', ko: '쪼그라들다', d: '크기가 오그라들어 작아짐' }, { w: 'vanish', ko: '사라지다', d: '아예 없어짐' }], idx: 1 },
    quiz: {
      image: { q: '커다란 풍선이 오그라들어 작은 공이 되었고, 옆의 스웨터도 줄어들었다. 핵심 단어는?', c: ['shrink', 'expand', 'spread', 'support'], a: 0, why: '크던 것이 쪼그라드는 핵심 이미지가 shrink예요.' },
      context: { q: 'Wash this sweater in cold water, or it will ___.', c: ['shrink', 'expand', 'predict', 'argue'], a: 0, why: '옷이 줄어들다 = shrink.' },
      colloc: { q: '빨래 후 줄어들다: ___ in the wash', c: ['shrink', 'expand', 'drop', 'turn'], a: 0, why: 'shrink in the wash = 빨래 후 줄어들다.' }
    }
  },
  {
    id: 'struggle', word: 'struggle', pos: '동사·명사', ipa: '/ˈstrʌɡl/', cat: 'growth', level: '중3',
    coreTitle: '무거운 것을 밀어 올리며 애씀',
    coreDesc: '언덕 위로 큰 바위를 힘겹게 밀어 올리며 땀을 뻘뻘 흘리는 장면. “안 되겠지만 해 본다”는 몸부림.',
    meanings: [
      { ko: '애쓰다, 고군분투하다', why: '무거운 것을 밀며 힘겹게 애쓰는 핵심 이미지.', ex: 'He struggled to lift the heavy box.', exKo: '그는 무거운 상자를 들려고 애썼다.' },
      { ko: '몸부림치다, 버둥거리다', why: '빠져나가려고 몸을 부르르 떠는 느낌.', ex: 'The fish struggled on the hook.', exKo: '물고기가 낚시 바늘에서 버둥거렸다.' },
      { ko: '싸움, 투쟁 (명사)', why: '힘겹게 맞서는 일 자체.', ex: 'It was a long struggle for freedom.', exKo: '자유를 위한 긴 투쟁이었다.' }
    ],
    parts: [],
    originNote: '어원은 분명하지 않아요. 중세 영어 strugelen에서 왔고, 노르웨이 방언 struga “버티다”와 관련이 있을 것으로 보여요. ‘몸을 비틀며 버티는’ 느낌이에요.',
    network: {
      syn: [{ w: 'fight', d: '싸우다' }, { w: 'strive', d: '애쓰다' }, { w: 'wrestle', d: '맞씨름하다' }],
      ant: [{ w: 'give up', d: '포기하다' }, { w: 'surrender', d: '항복하다' }],
      rel: [{ w: 'struggling', d: '애쓰는' }, { w: 'struggle with', d: '~와 씨름하다' }],
      col: [{ p: 'struggle to', ko: '~하려고 애쓰다', d: '' }, { p: 'struggle with a problem', ko: '문제와 씨름하다', d: '' }, { p: 'a long struggle', ko: '긴 투쟁', d: '' }]
    },
    spectrum: { points: [{ w: 'try', ko: '해 보다', d: '가볍게 시도함' }, { w: 'struggle', ko: '힘겹게 애쓰다', d: '온몸으로 버둥거림' }, { w: 'give up', ko: '포기하다', d: '손을 놓음' }], idx: 1 },
    quiz: {
      image: { q: '언덕 위로 큰 바위를 땀을 흘리며 힘겹게 밀어 올리고 있다. 핵심 단어는?', c: ['struggle', 'support', 'shrink', 'balance'], a: 0, why: '무거운 것을 밀며 힘겹게 애쓰는 핵심 이미지가 struggle이에요.' },
      context: { q: 'Many students ___ to finish the long report on time.', c: ['struggle', 'predict', 'share', 'ignore'], a: 0, why: 'struggle to = ~하려고 애쓰다.' },
      colloc: { q: '문제와 씨름하다: ___ with a problem', c: ['struggle', 'compare', 'connect', 'share'], a: 0, why: 'struggle with a problem = 문제와 씨름하다.' }
    }
  },
  {
    id: 'overcome', word: 'overcome', pos: '동사', ipa: '/ˌoʊvərˈkʌm/', cat: 'growth', level: '중3',
    coreTitle: '높은 벽을 뛰어넘음',
    coreDesc: '가로막은 높은 벽을 두 팔을 벌려 뛰어넘어 꼭대기에 깃발을 꽂는 장면.',
    meanings: [
      { ko: '극복하다, 이겨 내다', why: '높은 벽을 뛰어넘어 넘어서는 핵심 이미지.', ex: 'She overcame her fear of speaking in front of people.', exKo: '그녀는 사람들 앞에서 말하는 두려움을 극복했다.' },
      { ko: '압도하다, 제압하다', why: '벽처럼 덮쳐 오는 것을 굴복시키는 느낌.', ex: 'The team overcame their rivals in the final.', exKo: '그 팀은 결승에서 라이벌을 제압했다.' }
    ],
    parts: [{ k: '접두사', t: 'over-', m: '넘어서, 위로' }, { k: '어근', t: 'come', m: '오다 (고대 영어 cuman)' }],
    originNote: '고대 영어 ofercuman “덮쳐 오다, 이겨 내다”에서 온 말. over- “넘어서” + come “오다” — ‘장애물 위로 넘어가 버리는’ 그림이에요.',
    network: {
      syn: [{ w: 'conquer', d: '정복하다' }, { w: 'defeat', d: '이기다' }, { w: 'get over', d: '극복하다' }],
      ant: [{ w: 'give up', d: '포기하다' }, { w: 'surrender', d: '항복하다' }],
      rel: [{ w: 'overcome difficulties', d: '어려움을 극복하다' }, { w: 'overcoming', d: '극복' }],
      col: [{ p: 'overcome fear', ko: '두려움을 극복하다', d: '' }, { p: 'overcome difficulties', ko: '어려움을 이겨 내다', d: '' }, { p: 'overcome obstacles', ko: '장애물을 넘다', d: '' }]
    },
    spectrum: { points: [{ w: 'bear', ko: '견디다', d: '참고 버팀' }, { w: 'overcome', ko: '극복하다', d: '벽을 뛰어넘어 버팀' }, { w: 'conquer', ko: '정복하다', d: '완전히 내 것으로 만듦' }], idx: 1 },
    quiz: {
      image: { q: '높은 벽을 두 팔을 벌려 뛰어넘어 꼭대기 깃발 곁에 섰다. 핵심 단어는?', c: ['overcome', 'shrink', 'struggle', 'limit'], a: 0, why: '높은 벽을 뛰어넘는 핵심 이미지가 overcome이에요.' },
      context: { q: 'With her friends’ help, she ___ her fear of the stage.', c: ['overcame', 'predicted', 'ignored', 'compared'], a: 0, why: '두려움을 극복하다 = overcome.' },
      colloc: { q: '두려움을 극복하다: ___ your fear', c: ['overcome', 'predict', 'observe', 'assume'], a: 0, why: 'overcome your fear = 두려움을 극복하다.' }
    }
  },
  {
    id: 'balance', word: 'balance', pos: '명사·동사', ipa: '/ˈbæləns/', cat: 'growth', level: '중2',
    coreTitle: '양쪽 접시가 같은 높이',
    coreDesc: '저울의 양쪽 접시에 마음과 책을 하나씩 올렸는데 딱 같은 높이로 수평을 이루는 장면.',
    meanings: [
      { ko: '균형, 균형을 잡다', why: '양쪽이 같은 높이로 수평을 이루는 핵심 이미지.', ex: 'Try to keep your balance on the ice.', exKo: '얼음 위에서 균형을 유지해 봐.' },
      { ko: '(예산·시간의) 균형을 맞추다', why: '들어오는 것과 나가는 것, 양쪽 접시를 맞추는 느낌.', ex: 'She balances her study time and play time.', exKo: '그녀는 공부 시간과 놀이 시간의 균형을 맞춘다.' },
      { ko: '저울', why: '원래 이미지 그대로의 저울.', ex: 'We weighed the apples on a balance.', exKo: '우리는 저울로 사과의 무게를 쟀다.' }
    ],
    parts: [{ k: '접두사', t: 'bi-', m: '둘' }, { k: '어근', t: 'lance', m: '접시·저울판 (라틴어 lanx)' }],
    originNote: '라틴어 bilanx “두 접시를 가진 저울”(bi- “둘” + lanx “저울판”)에서 온 말. 두 접시가 나란히 매달린 저울 그림이에요.',
    network: {
      syn: [{ w: 'steadiness', d: '흔들리지 않음' }, { w: 'harmony', d: '조화' }, { w: 'equilibrium', d: '평형' }],
      ant: [{ w: 'imbalance', d: '불균형' }],
      rel: [{ w: 'balanced', d: '균형 잡힌' }, { w: 'balanced diet', d: '균형 잡힌 식사' }],
      col: [{ p: 'keep your balance', ko: '균형을 잡다', d: '' }, { p: 'a balanced diet', ko: '균형 잡힌 식단', d: '' }, { p: 'work-life balance', ko: '일과 삶의 균형', d: '' }]
    },
    spectrum: { points: [{ w: 'wobble', ko: '휘청거리다', d: '좀처럼 균형을 못 잡음' }, { w: 'balance', ko: '균형을 잡다', d: '양쪽이 딱 수평' }, { w: 'freeze', ko: '굳어 버림', d: '기울지도 돌지도 않음' }], idx: 1 },
    quiz: {
      image: { q: '저울의 왼쪽 접시엔 하트, 오른쪽 접시엔 책이 놓여 딱 수평을 이뤘다. 핵심 단어는?', c: ['balance', 'limit', 'support', 'improve'], a: 0, why: '양쪽 접시가 같은 높이인 핵심 이미지가 balance예요.' },
      context: { q: 'A healthy life needs a ___ between study and rest.', c: ['balance', 'shrink', 'promise', 'trust'], a: 0, why: 'a balance between A and B = A와 B의 균형.' },
      colloc: { q: '균형을 잡다: keep your ___', c: ['balance', 'trust', 'promise', 'share'], a: 0, why: 'keep your balance = 균형을 잡다.' }
    }
  },
  {
    id: 'develop', word: 'develop', pos: '동사', ipa: '/dɪˈveləp/', cat: 'growth', level: '중2',
    coreTitle: '씨앗이 싹을 틔워 나무로 자람',
    coreDesc: '흙 속 씨앗이 싹을 내고 점점 자라 나무가 되는 장면. 사진 필름이 모습을 드러내는 것도 이 이미지.',
    meanings: [
      { ko: '발달하다, 발전시키다', why: '씨앗이 싹을 틔워 점점 자라는 핵심 이미지.', ex: 'Children develop quickly in their first years.', exKo: '아이들은 첫 몇 년 동안 빠르게 발달한다.' },
      { ko: '개발하다', why: '없던 것을 키워 쓸 수 있게 만드는 느낌.', ex: 'They developed a new app for English study.', exKo: '그들은 영어 공부용 새 앱을 개발했다.' },
      { ko: '(병이) 생기다, (필름을) 현상하다', why: '겉으로 드러나 자라나는 느낌 → develop a cold.', ex: 'He developed a fever last night.', exKo: '그는 어젯밤에 열이 나기 시작했다.' }
    ],
    parts: [{ k: '접두사', t: 'de-(des-)', m: '풀어, 반대로' }, { k: '어근', t: 'velop', m: '감싸다 (옛 프랑스어 voloper)' }],
    originNote: '옛 프랑스어 desveloper “감싼 것을 풀다, 펼치다”에서 온 말. de- “풀어” + voloper “감싸다” — 감싸 둔 것을 풀어 펼치며 자라나는 그림이에요.',
    network: {
      syn: [{ w: 'grow', d: '자라다' }, { w: 'evolve', d: '점차 발전하다' }, { w: 'advance', d: '나아가다' }],
      ant: [{ w: 'decline', d: '줄어들고 쇠퇴하다' }, { w: 'stop', d: '멈추다 — 더 자라지 않음' }],
      rel: [{ w: 'development', d: '발달·개발' }, { w: 'developer', d: '개발자' }],
      col: [{ p: 'develop a skill', ko: '기술을 발전시키다', d: '' }, { p: 'develop a new product', ko: '새 제품을 개발하다', d: '' }, { p: 'develop a habit', ko: '습관이 들다', d: '' }]
    },
    spectrum: { points: [{ w: 'begin', ko: '시작하다', d: '막 첫걸음을 뗌' }, { w: 'develop', ko: '발달하다', d: '씨앗이 자라 나무가 됨' }, { w: 'mature', ko: '성숙하다', d: '다 자라 여뭄' }], idx: 1 },
    quiz: {
      image: { q: '흙 속 씨앗이 싹을 내고, 옆에서는 그 싹이 푸른 나무로 자랐다. 핵심 단어는?', c: ['develop', 'shrink', 'limit', 'ignore'], a: 0, why: '씨앗이 싹·나무로 자라는 핵심 이미지가 develop이에요.' },
      context: { q: 'Playing puzzle games helps children ___ their thinking skills.', c: ['develop', 'shrink', 'promise', 'forgive'], a: 0, why: '능력·기술을 발전시키다 = develop.' },
      colloc: { q: '새 제품을 개발하다: ___ a new product', c: ['develop', 'compare', 'observe', 'share'], a: 0, why: 'develop a new product = 새 제품을 개발하다.' }
    }
  },
  {
    id: 'maintain', word: 'maintain', pos: '동사', ipa: '/meɪnˈteɪn/', cat: 'growth', level: '중3',
    coreTitle: '계속 잘 돌도록 살피고 챙김',
    coreDesc: '큰 톱니바퀴에 기름을 쳐 주고 빙글빙글 잘 돌아가게 계속 챙기는 장면. “손에 쥐고 유지한다”는 원래 그림이에요.',
    meanings: [
      { ko: '유지하다, 계속 관리하다', why: '톱니바퀴가 잘 돌아가게 계속 챙기는 핵심 이미지.', ex: 'Exercise helps maintain a healthy weight.', exKo: '운동은 건강한 체중을 유지하는 데 도움을 준다.' },
      { ko: '(주장을) 계속 주장하다', why: '손에 쥐고 놓지 않듯 자기 말을 굳게 버티는 느낌.', ex: 'He maintained that he was innocent.', exKo: '그는 자신이 결백하다고 계속 주장했다.' },
      { ko: '(가족을) 부양하다', why: '생활을 떠받쳐 유지하는 느낌.', ex: 'She works two jobs to maintain her family.', exKo: '그녀는 가족을 부양하려고 두 가지 일을 한다.' }
    ],
    parts: [{ k: '어근', t: 'man', m: '손 (라틴어 manus)' }, { k: '어근', t: 'tain', m: '잡다·쥐다 (라틴어 tenere)' }],
    originNote: '옛 프랑스어 maintenir에서 왔고, 라틴어 manu tenere “손으로 쥐다”(manus “손” + tenere “잡다”)가 뿌리예요. ‘손에 놓지 않고 계속 쥐고 있는’ 그림이에요.',
    network: {
      syn: [{ w: 'keep', d: '계속 유지하다' }, { w: 'preserve', d: '보존하다' }, { w: 'sustain', d: '지탱하다·유지하다' }],
      ant: [{ w: 'abandon', d: '버리다' }, { w: 'neglect', d: '돌보지 않다' }],
      rel: [{ w: 'maintenance', d: '유지·관리' }, { w: 'well-maintained', d: '잘 관리된' }],
      col: [{ p: 'maintain balance', ko: '균형을 유지하다', d: '' }, { p: 'maintain a car', ko: '차를 관리하다', d: '' }, { p: 'maintain that', ko: '~라고 주장하다', d: '' }]
    },
    spectrum: { points: [{ w: 'ignore', ko: '방치하다', d: '내버려 둠' }, { w: 'maintain', ko: '유지·관리하다', d: '돌보고 챙겨 잘 돌게 함' }, { w: 'preserve', ko: '보존하다', d: '오래도록 원래대로 지킴' }], idx: 1 },
    quiz: {
      image: { q: '큰 톱니바퀴에 기름을 치고 둘레를 도는 화살표로 계속 잘 돌게 챙기고 있다. 핵심 단어는?', c: ['maintain', 'create', 'shrink', 'compare'], a: 0, why: '계속 잘 돌도록 챙기는 핵심 이미지가 maintain이에요.' },
      context: { q: 'Good habits help you ___ your health over a long time.', c: ['maintain', 'predict', 'argue', 'shrink'], a: 0, why: '건강을 계속 유지하다 = maintain.' },
      colloc: { q: '차를 관리하다: ___ a car', c: ['maintain', 'create', 'imagine', 'compare'], a: 0, why: 'maintain a car = 차를 정비·관리하다.' }
    }
  },
  {
    id: 'create', word: 'create', pos: '동사', ipa: '/kriˈeɪt/', cat: 'growth', level: '중1',
    coreTitle: '없던 것을 처음 빚어 냄',
    coreDesc: '물레 위에서 흙을 빚어 새 그릇을 처음 만들어 내는 장면. “NEW!” 하고 별이 반짝여요.',
    meanings: [
      { ko: '창조하다, 만들어 내다', why: '없던 것을 처음 빚어 내는 핵심 이미지.', ex: 'The artist created a beautiful painting.', exKo: '그 화가는 아름다운 그림을 만들어 냈다.' },
      { ko: '(문제·기회를) 일으키다, 야기하다', why: '없던 상황을 새로 만들어 내는 느낌.', ex: 'Loud noise can create problems for neighbors.', exKo: '큰 소음은 이웃에게 문제를 일으킬 수 있다.' }
    ],
    parts: [{ k: '어근', t: 'creat', m: '만들다·낳다 (라틴어 creare)' }, { k: '어미', t: '-e', m: '동사 어미' }],
    originNote: '라틴어 creare “만들다, 낳다, 불러내다”에서 온 말. ‘없던 것을 처음 불러내 만드는’ 그림이에요.',
    network: {
      syn: [{ w: 'make', d: '만들다' }, { w: 'produce', d: '생산하다' }, { w: 'invent', d: '발명하다' }],
      ant: [{ w: 'destroy', d: '파괴하다' }, { w: 'copy', d: '그대로 베끼다' }],
      rel: [{ w: 'creation', d: '창조·작품' }, { w: 'creative', d: '창의적인' }],
      col: [{ p: 'create problems', ko: '문제를 일으키다', d: '' }, { p: 'create an account', ko: '계정을 만들다', d: '' }, { p: 'create a new thing', ko: '새것을 만들어 내다', d: '' }]
    },
    spectrum: { points: [{ w: 'copy', ko: '그대로 베끼다', d: '이미 있는 것을 따라 함' }, { w: 'create', ko: '창조하다', d: '없던 것을 새로 빚음' }, { w: 'invent', ko: '발명하다', d: '새 물건·방법을 처음 고안' }], idx: 1 },
    quiz: {
      image: { q: '물레 위에서 흙을 빚어 새 그릇을 만들자 “NEW!” 별이 반짝인다. 핵심 단어는?', c: ['create', 'limit', 'ignore', 'recycle'], a: 0, why: '없던 것을 처음 빚어 내는 핵심 이미지가 create예요.' },
      context: { q: 'The new park will ___ a good place for families to play.', c: ['create', 'shrink', 'predict', 'forgive'], a: 0, why: '새로운 것을 만들어 내다 = create.' },
      colloc: { q: '계정을 만들다: ___ an account', c: ['create', 'predict', 'compare', 'observe'], a: 0, why: 'create an account = 계정을 만들다.' }
    }
  }
]);
