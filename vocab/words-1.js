/* 단어 데이터 1 — 다의어·동작 (10단어) */
window.VOCAB_WORDS = (window.VOCAB_WORDS || []).concat([
  {
    id: 'break', word: 'break', pos: '동사', ipa: '/breɪk/', cat: 'polysemy', level: '중1',
    coreTitle: '쩍, 끊어지다',
    coreDesc: '하나로 이어져 있던 것이 힘을 받아 둘로 나뉘거나 멈추는 장면.',
    meanings: [
      { ko: '깨뜨리다, 부수다', why: '핵심 이미지 그대로 — 단단한 것이 두 동강 나요.', ex: 'Be careful not to break the glass.', exKo: '유리컵을 깨뜨리지 않게 조심해.' },
      { ko: '(약속·규칙을) 어기다, (기계가) 고장 나다', why: '이어져 있어야 할 약속이나 작동이 ‘뚝’ 끊기는 느낌.', ex: 'He broke his promise.', exKo: '그는 약속을 어겼다.' },
      { ko: '잠깐 쉬다, 휴식', why: '하던 일이 끊기는 짧은 틈 — 그래서 ‘쉬는 시간’도 break.', ex: 'Let us take a short break.', exKo: '잠깐 쉬자.' }
    ],
    parts: [{ k: '어근', t: 'break', m: '부수다·쪼개다 (고대 영어 brecan)' }],
    originNote: '고대 영어 brecan “부수다, 쪼개다”에서 온 한 덩어리 단어. ‘이어짐이 끊긴다’는 이미지 하나가 깨지다·어기다·고장·휴식으로 넓어졌어요.',
    network: {
      syn: [{ w: 'crack', d: '금이 가게 하다 — 겉만 갈라진 정도' }, { w: 'smash', d: '세게 부수다 — 조각이 날 만큼' }, { w: 'pause', d: '잠깐 멈춤 — 하던 일이 끊기는 틈' }],
      ant: [{ w: 'fix', d: '고치다 — 끊어진 것을 다시 이어 붙임' }, { w: 'keep', d: '지키다 — 약속을 끊지 않음' }],
      rel: [{ w: 'broken', d: '부서진 (break의 과거분사)' }, { w: 'break down', d: '고장 나다·무너지다' }],
      col: [{ p: 'break a promise', ko: '약속을 어기다', d: '이어져 있던 약속을 끊는 느낌' }, { p: 'break the ice', ko: '어색한 분위기를 깨다', d: '얼음 같은 침묵을 깨뜨림' }, { p: 'take a break', ko: '잠깐 쉬다', d: '하던 일을 잠깐 끊는 틈' }]
    },
    spectrum: { points: [{ w: 'crack', ko: '금 가다', d: '겉만 살짝 갈라진 상태' }, { w: 'break', ko: '부러지다·끊기다', d: '완전히 둘로 나뉘거나 멈춤' }, { w: 'shatter', ko: '산산조각 나다', d: '조각조각 흩어질 만큼 강하게' }], idx: 1 },
    quiz: {
      image: { q: '컵이 바닥에 떨어져 두 동강 났다. 이어져 있던 것이 끊어지는 이 장면에 맞는 단어는?', c: ['break', 'hold', 'reach', 'drop'], a: 0, why: '이어져 있던 것이 끊어지는 핵심 이미지가 break예요.' },
      context: { q: 'He ___ his promise, so nobody believed him anymore.', c: ['broke', 'kept', 'held', 'caught'], a: 0, why: '약속을 어기다 = break a promise. kept(지켰다)를 고르면 뜻이 반대가 돼요.' },
      colloc: { q: '어색한 분위기를 깨다: ___ the ice', c: ['break', 'make', 'take', 'do'], a: 0, why: 'break the ice = 얼음 같은 어색함을 깨다.' }
    }
  },
  {
    id: 'run', word: 'run', pos: '동사', ipa: '/rʌn/', cat: 'polysemy', level: '중1',
    coreTitle: '빠르게 줄달음',
    coreDesc: '다리가 빠르게 움직이며 앞으로 나아가는 장면. 사람뿐 아니라 물·기계·조직이 계속 굴러가는 느낌까지 담아요.',
    meanings: [
      { ko: '달리다', why: '다리가 빠르게 움직이며 앞으로 가는 핵심 이미지.', ex: 'She runs every morning.', exKo: '그녀는 매일 아침 달린다.' },
      { ko: '운영하다, 관리하다', why: '사람과 일이 끊기지 않고 굴러가게 하는 것 → run a shop.', ex: 'My aunt runs a small bakery.', exKo: '이모는 작은 빵집을 운영한다.' },
      { ko: '(기계·프로그램이) 작동하다', why: '엔진이 쉼 없이 돌아가는 느낌.', ex: 'This app runs on any phone.', exKo: '이 앱은 어떤 폰에서도 작동한다.' }
    ],
    parts: [{ k: '어근', t: 'run', m: '달리다·흐르다 (고대 영어 rinnan)' }],
    originNote: '고대 영어 rinnan “흐르다, 달리다”에서 온 기본 동작 단어. ‘멈추지 않고 흘러가는’ 이미지가 사람·물·시간·기계·조직으로 퍼졌어요.',
    network: {
      syn: [{ w: 'jog', d: '가볍게 달리다 — 숨이 찰 정도는 아님' }, { w: 'sprint', d: '전력으로 달리다 — 짧고 빠르게' }, { w: 'operate', d: '작동시키다·운영하다' }],
      ant: [{ w: 'stop', d: '멈추다' }, { w: 'walk', d: '걷다 — 달리지 않음' }],
      rel: [{ w: 'runner', d: '달리는 사람' }, { w: 'run out of', d: '다 써 버리다' }],
      col: [{ p: 'run a business', ko: '사업을 운영하다', d: '일이 굴러가게 함' }, { p: 'run out of time', ko: '시간이 다 떨어지다', d: '시간이 바닥까지 흘러 나감' }, { p: 'run for class president', ko: '반장 선거에 나가다', d: '달려 나가 경쟁함' }]
    },
    spectrum: { points: [{ w: 'walk', ko: '걷다', d: '천천히 발을 옮김' }, { w: 'run', ko: '달리다', d: '두 발이 잠시 공중에 뜰 만큼 빠르게' }, { w: 'sprint', ko: '전력 질주', d: '숨이 찰 만큼 최대로' }], idx: 1 },
    quiz: {
      image: { q: '트랙에서 아이가 팔을 흔들며 빠르게 앞으로 나아가고 있다. 이 장면의 단어는?', c: ['run', 'hold', 'turn', 'spread'], a: 0, why: '빠르게 앞으로 나아가는 핵심 이미지가 run이에요.' },
      context: { q: 'My uncle ___ a small bookshop near the station.', c: ['runs', 'turns', 'catches', 'drops'], a: 0, why: '가게나 회사를 운영하다는 run a shop이에요.' },
      colloc: { q: '시간이 다 떨어지다: ___ out of time', c: ['run', 'take', 'hold', 'reach'], a: 0, why: 'run out of time = 시간이 다 떨어지다.' }
    }
  },
  {
    id: 'catch', word: 'catch', pos: '동사', ipa: '/kætʃ/', cat: 'polysemy', level: '중1',
    coreTitle: '날아오는 것을 낚아채듯 받아냄',
    coreDesc: '빠르게 움직이는 것을 쫓아가 손에 딱 잡는 장면. 눈에 띄거나 몸에 들어오는 것도 ‘잡는’ 느낌.',
    meanings: [
      { ko: '(움직이는 것을) 잡다, 받다', why: '날아오는 공을 손에 딱 받는 핵심 동작.', ex: 'He jumped and caught the ball.', exKo: '그는 뛰어올라 공을 잡았다.' },
      { ko: '(병에) 걸리다, (버스·기차를) 타다', why: '내 몸이 병에 ‘잡히는’ 또는 움직이는 차를 ‘채듯 타는’ 느낌.', ex: 'I caught a cold last week.', exKo: '나는 지난주에 감기에 걸렸다.' },
      { ko: '(말·의미를) 알아듣다', why: '말이 귀에 ‘딱 걸리는’ 느낌 → I did not catch that.', ex: 'Sorry, I did not catch your name.', exKo: '죄송해요, 이름을 못 알아들었어요.' }
    ],
    parts: [{ k: '어근', t: 'catch', m: '쫓다·사냥하다 (옛 프랑스어 cachier)' }],
    originNote: '옛 프랑스어 cachier “쫓다, 사냥하다”에서 온 말. ‘쫓아가서 내 것으로 딱 잡다’는 이미지가 병·차·말귀까지 연결돼요.',
    network: {
      syn: [{ w: 'grab', d: '움켜쥐다 — 갑자기 손에 넣음' }, { w: 'capture', d: '붙잡다·사로잡다' }, { w: 'seize', d: '꽉 움켜잡다 — 힘껏' }],
      ant: [{ w: 'miss', d: '놓치다' }, { w: 'drop', d: '떨어뜨리다' }],
      rel: [{ w: 'catcher', d: '포수·받는 사람' }, { w: 'catch up', d: '따라잡다' }],
      col: [{ p: 'catch a cold', ko: '감기에 걸리다', d: '병이 몸에 딱 붙잡힘' }, { p: 'catch a bus', ko: '버스를 타다', d: '움직이는 버스를 붙잡아 탐' }, { p: 'catch someone’s eye', ko: '눈에 띄다', d: '시선이 딱 잡힘' }]
    },
    spectrum: { points: [{ w: 'reach', ko: '손을 뻗다', d: '아직 닿지 않음' }, { w: 'catch', ko: '받아내다', d: '손에 딱 잡음' }, { w: 'capture', ko: '사로잡다', d: '꼼짝 못 하게 붙잡음' }], idx: 1 },
    quiz: {
      image: { q: '날아오는 공을 눈으로 쫓아가 두 손으로 딱 받아 냈다. 어울리는 단어는?', c: ['catch', 'drop', 'hold', 'reach'], a: 0, why: '쫓아가서 딱 받아내는 핵심 이미지가 catch예요.' },
      context: { q: 'I did not ___ what he said, so I asked him again.', c: ['catch', 'hold', 'turn', 'spread'], a: 0, why: '말귀를 알아듣다 = catch what someone said.' },
      colloc: { q: '눈에 띄다: ___ someone’s eye', c: ['catch', 'look', 'see', 'take'], a: 0, why: 'catch someone’s eye = 시선이 딱 잡히다, 눈에 띄다.' }
    }
  },
  {
    id: 'hold', word: 'hold', pos: '동사', ipa: '/hoʊld/', cat: 'polysemy', level: '중2',
    coreTitle: '두 손으로 꽉 받쳐 쥠',
    coreDesc: '손안에 넣고 놓지 않는 장면. 놓지 않고 버티거나 사람들을 붙들어 모으는 것도 여기서 나와요.',
    meanings: [
      { ko: '(손에) 쥐다, 들고 있다', why: '손안에 꽉 넣고 놓지 않는 핵심 이미지.', ex: 'She held the baby gently.', exKo: '그녀는 아기를 조심히 안고 있었다.' },
      { ko: '(회의·행사 등을) 열다, 개최하다', why: '사람들을 한자리에 ‘붙들어 모아’ 진행하는 느낌.', ex: 'We will hold a class meeting tomorrow.', exKo: '우리는 내일 반 회의를 열 것이다.' },
      { ko: '(자리·의견을) 유지하다, 참다', why: '놓치지 않고 계속 붙들고 있는 느낌 → hold on.', ex: 'Hold on a second, please.', exKo: '잠깐만 기다려 줘.' }
    ],
    parts: [{ k: '어근', t: 'hold', m: '지키다·붙들다 (고대 영어 healdan)' }],
    originNote: '고대 영어 healdan “지키다, 붙들다”에서 온 말. ‘놓지 않고 붙들고 있다’는 이미지 하나가 쥐다·열다·유지하다로 뻗었어요.',
    network: {
      syn: [{ w: 'grip', d: '꽉 쥐다 — 힘껏 조임' }, { w: 'grasp', d: '움켜잡다' }, { w: 'keep', d: '계속 가지고 있다' }],
      ant: [{ w: 'release', d: '놓아주다' }, { w: 'drop', d: '떨어뜨리다' }],
      rel: [{ w: 'holder', d: '쥐는 것·소지자' }, { w: 'hold on', d: '잠깐 기다리다' }],
      col: [{ p: 'hold a meeting', ko: '회의를 열다', d: '사람들을 붙들어 모아 진행' }, { p: 'hold on', ko: '잠깐 기다리다', d: '전화·대화를 놓지 않고 붙듦' }, { p: 'hold your breath', ko: '숨을 참다', d: '숨을 놓지 않고 붙들고 있음' }]
    },
    spectrum: { points: [{ w: 'touch', ko: '닿다', d: '살짝 대기만' }, { w: 'hold', ko: '쥐고 있다', d: '놓지 않고 붙듦' }, { w: 'grip', ko: '꽉 움켜쥐다', d: '힘껏 조여서 놓을 수 없음' }], idx: 1 },
    quiz: {
      image: { q: '두 손으로 선물 상자를 꼭 받쳐 들고 절대 놓지 않는다. 이 장면의 단어는?', c: ['hold', 'drop', 'catch', 'reach'], a: 0, why: '놓지 않고 손에 붙들고 있는 핵심 이미지가 hold예요.' },
      context: { q: 'Our school will ___ a science festival next month.', c: ['hold', 'drop', 'turn', 'spread'], a: 0, why: '행사를 열다 = hold a festival.' },
      colloc: { q: '숨을 참다: ___ your breath', c: ['hold', 'take', 'make', 'keep'], a: 0, why: 'hold your breath = 숨을 참다.' }
    }
  },
  {
    id: 'turn', word: 'turn', pos: '동사·명사', ipa: '/tɜːrn/', cat: 'polysemy', level: '중1',
    coreTitle: '빙글, 방향을 틀다',
    coreDesc: '축을 중심으로 돌거나 진행 방향이 바뀌는 장면. 차례로 돌아오는 것도 같은 이미지예요.',
    meanings: [
      { ko: '돌다, 돌리다', why: '중심을 축으로 빙글 도는 핵심 동작.', ex: 'Turn the handle to the right.', exKo: '손잡이를 오른쪽으로 돌려.' },
      { ko: '(방향·태도가) 바뀌다, ~이 되다', why: '가던 쪽에서 다른 쪽으로 고개를 ‘틀면’ 바뀌는 것.', ex: 'Leaves turn red in autumn.', exKo: '가을에는 잎이 빨갛게 변한다.' },
      { ko: '차례, 순서', why: '돌고 돌아 내게 오는 몫.', ex: 'It is your turn now.', exKo: '이제 네 차례야.' }
    ],
    parts: [{ k: '어근', t: 'turn', m: '돌리다 (라틴어 tornare “둥글게 깎다, 돌리다”)' }],
    originNote: '라틴어 tornare “둥글게 깎다, 돌리다”에서 옛 프랑스어를 거쳐 들어온 말. ‘빙글 돌면 방향이 바뀌고, 돌고 돌아 차례가 온다’는 같은 이미지예요.',
    network: {
      syn: [{ w: 'rotate', d: '축을 중심으로 돌다' }, { w: 'spin', d: '빙빙 돌다 — 여러 바퀴' }, { w: 'twist', d: '비틀다' }],
      ant: [{ w: 'stay', d: '그대로 있다' }, { w: 'fix', d: '고정하다 — 돌지 못하게 붙박음' }],
      rel: [{ w: 'return', d: '돌아오다' }, { w: 'turning point', d: '전환점' }],
      col: [{ p: 'turn on', ko: '켜다', d: '스위치를 돌려 전기가 흐르게' }, { p: 'turn off', ko: '끄다', d: '스위치를 돌려 전기를 끊음' }, { p: 'take turns', ko: '번갈아 하다', d: '차례가 돌고 돌아감' }]
    },
    spectrum: { points: [{ w: 'bend', ko: '살짝 굽히다', d: '방향이 조금 꺾임' }, { w: 'turn', ko: '돌다·바뀌다', d: '방향이 확실히 바뀜' }, { w: 'spin', ko: '빙빙 돌다', d: '여러 바퀴 계속 돎' }], idx: 1 },
    quiz: {
      image: { q: '자동차가 교차로에서 핸들을 꺾어 오른쪽 길로 방향을 바꿨다. 핵심 단어는?', c: ['turn', 'run', 'hold', 'spread'], a: 0, why: '방향을 틀어 바뀌는 핵심 이미지가 turn이에요.' },
      context: { q: 'In Korea, leaves ___ yellow and red in autumn.', c: ['turn', 'hold', 'catch', 'stick'], a: 0, why: '~색으로 변하다 = turn + 색깔.' },
      colloc: { q: '번갈아 하다: take ___', c: ['turns', 'turn', 'turning', 'turned'], a: 0, why: 'take turns = 번갈아 하다(차례를 주고받음).' }
    }
  },
  {
    id: 'spread', word: 'spread', pos: '동사', ipa: '/spred/', cat: 'polysemy', level: '중2',
    coreTitle: '넓게 펴져 퍼져 나감',
    coreDesc: '한곳에 있던 것이 얇게 펴지거나 사방으로 넓어지는 장면. 소문·병·버터 모두 이 이미지.',
    meanings: [
      { ko: '펴다, 펼치다', why: '접힌 것을 넓게 펴는 핵심 이미지.', ex: 'She spread the map on the table.', exKo: '그녀는 탁자 위에 지도를 폈다.' },
      { ko: '(넓게) 퍼지다, 번지다', why: '한 점에서 사방으로 번져 나가는 느낌.', ex: 'Rumors spread quickly online.', exKo: '소문은 온라인에서 빠르게 퍼진다.' },
      { ko: '바르다', why: '빵 위에 잼을 얇게 ‘펴 바르는’ 느낌.', ex: 'He spread butter on his toast.', exKo: '그는 토스트에 버터를 발랐다.' }
    ],
    parts: [{ k: '어근', t: 'spread', m: '펴다·흩뿌리다 (고대 영어 sprædan)' }],
    originNote: '고대 영어 sprædan “펴다, 흩뿌리다”에서 온 말. ‘넓게 펴지고 퍼진다’는 이미지 하나로 펼치다·번지다·바르다를 다 덮어요.',
    network: {
      syn: [{ w: 'extend', d: '길게 뻗다' }, { w: 'scatter', d: '흩뿌리다 — 사방으로 와르르' }, { w: 'distribute', d: '나눠 퍼뜨리다' }],
      ant: [{ w: 'gather', d: '한곳에 모으다' }, { w: 'shrink', d: '쪼그라들다' }],
      rel: [{ w: 'widespread', d: '널리 퍼진' }, { w: 'spread out', d: '넓게 펼치다' }],
      col: [{ p: 'spread news', ko: '소식을 퍼뜨리다', d: '소문이 사방으로 번짐' }, { p: 'spread butter on bread', ko: '빵에 버터를 바르다', d: '얇게 펴 바름' }, { p: 'spread out', ko: '넓게 펼치다', d: '오와 열을 맞춰 넓게' }]
    },
    spectrum: { points: [{ w: 'place', ko: '놓다', d: '한곳에 그대로 둠' }, { w: 'spread', ko: '펴다·퍼지다', d: '넓게 퍼져 나감' }, { w: 'scatter', ko: '흩뿌리다', d: '사방으로 와르르 흩어짐' }], idx: 1 },
    quiz: {
      image: { q: '물감 한 방울이 물속에서 동그랗게 번지며 사방으로 넓어졌다. 핵심 단어는?', c: ['spread', 'stick', 'hold', 'drop'], a: 0, why: '사방으로 넓게 번지는 핵심 이미지가 spread예요.' },
      context: { q: 'Wash your hands so the virus does not ___ to others.', c: ['spread', 'turn', 'drop', 'reach'], a: 0, why: '병·소문이 퍼지다 = spread.' },
      colloc: { q: '빵에 버터를 바르다: ___ butter on bread', c: ['spread', 'stick', 'drop', 'hold'], a: 0, why: 'spread butter on bread = 빵에 버터를 펴 바르다.' }
    }
  },
  {
    id: 'stick', word: 'stick', pos: '동사', ipa: '/stɪk/', cat: 'polysemy', level: '중2',
    coreTitle: '딱 달라붙어 떨어지지 않음',
    coreDesc: '풀·테이프·자석처럼 한번 붙으면 쉽게 떨어지지 않는 장면. 고집스럽게 계속 붙들고 있는 느낌도 여기서 나와요.',
    meanings: [
      { ko: '달라붙다, 붙이다', why: '접착제처럼 떨어지지 않고 달라붙는 핵심 이미지.', ex: 'The tape stuck to my fingers.', exKo: '테이프가 내 손가락에 달라붙었다.' },
      { ko: '(계획·규칙을) 고수하다, 계속하다', why: '‘떨어지지 않고’ 붙어 있는 느낌 → stick to the plan.', ex: 'Stick to your study plan.', exKo: '공부 계획을 그대로 지켜.' },
      { ko: '꼼짝 못 하다, 막히다', why: '진흙에 발이 ‘붙어’ 움직이지 못하는 장면.', ex: 'The door sticks in rainy weather.', exKo: '비 오는 날엔 문이 뻑뻑하게 걸린다.' }
    ],
    parts: [{ k: '어근', t: 'stick', m: '찌르다·박히다 (고대 영어 stician)' }],
    originNote: '고대 영어 stician “찌르다, 박히다”에서 온 말. ‘꽂아 박으면 빠지지 않는다’는 이미지가 달라붙다·고수하다·막히다로 이어졌어요.',
    network: {
      syn: [{ w: 'glue', d: '풀로 붙이다 — 완전히 고정' }, { w: 'attach', d: '붙이다' }, { w: 'cling', d: '매달려 달라붙다' }],
      ant: [{ w: 'detach', d: '떼어 내다' }, { w: 'separate', d: '떨어뜨리다' }],
      rel: [{ w: 'sticky', d: '끈적한' }, { w: 'stick out', d: '삐져나오다' }],
      col: [{ p: 'stick to a plan', ko: '계획을 고수하다', d: '계획에서 떨어지지 않고 붙어 있음' }, { p: 'stick out', ko: '튀어나오다', d: '밖으로 삐져나옴' }, { p: 'stick together', ko: '서로 뭉치다', d: '서로 달라붙어 떨어지지 않음' }]
    },
    spectrum: { points: [{ w: 'touch', ko: '닿다', d: '잠깐 스치기만' }, { w: 'stick', ko: '달라붙다', d: '떨어지지 않고 붙어 있음' }, { w: 'glue', ko: '풀로 완전히 고정', d: '떼려면 힘을 써야 함' }], idx: 1 },
    quiz: {
      image: { q: '벽에 붙인 메모지가 테이프 때문에 꼼짝도 안 하고 떨어지지 않는다. 핵심 단어는?', c: ['stick', 'drop', 'spread', 'turn'], a: 0, why: '떨어지지 않고 달라붙어 있는 핵심 이미지가 stick이에요.' },
      context: { q: 'If you make a plan, ___ to it until the end.', c: ['stick', 'turn', 'spread', 'drop'], a: 0, why: 'stick to a plan = 계획을 고수하다.' },
      colloc: { q: '계획을 고수하다: ___ to a plan', c: ['stick', 'hold', 'keep', 'catch'], a: 0, why: 'stick to a plan = 계획에 달라붙어 떨어지지 않다.' }
    }
  },
  {
    id: 'drop', word: 'drop', pos: '동사·명사', ipa: '/drɑːp/', cat: 'polysemy', level: '중1',
    coreTitle: '방울져 떨어짐',
    coreDesc: '위에서 아래로 방울이나 물건이 뚝 떨어지는 장면. 값·기온·양이 내려가는 것도 이 이미지.',
    meanings: [
      { ko: '떨어뜨리다, (방울이) 떨어지다', why: '위에서 아래로 뚝 떨어지는 핵심 이미지.', ex: 'Do not drop your phone.', exKo: '폰 떨어뜨리지 마.' },
      { ko: '(값·기온·양이) 내려가다, 줄다', why: '그래프가 아래로 ‘뚝’ 내려가는 느낌.', ex: 'The temperature dropped at night.', exKo: '밤에 기온이 뚝 떨어졌다.' },
      { ko: '(하던 것을) 그만두다, 빼다', why: '들고 있던 것을 손에서 ‘떨어뜨려’ 놓는 느낌 → drop the class.', ex: 'She dropped the class because it was too hard.', exKo: '그녀는 너무 어려워서 그 수업을 그만두었다.' }
    ],
    parts: [{ k: '어근', t: 'drop', m: '물방울 (고대 영어 dropa)' }],
    originNote: '고대 영어 dropa “물방울”에서 온 말. ‘방울져 아래로 떨어지는’ 이미지 하나가 떨어뜨리다·줄다·그만두다로 번졌어요.',
    network: {
      syn: [{ w: 'fall', d: '떨어지다' }, { w: 'decline', d: '줄어들다' }, { w: 'abandon', d: '그만두다' }],
      ant: [{ w: 'lift', d: '들어 올리다' }, { w: 'raise', d: '올리다' }],
      rel: [{ w: 'droplet', d: '작은 물방울' }, { w: 'drop out', d: '중도에 그만두다' }],
      col: [{ p: 'drop by', ko: '잠깐 들르다', d: '지나가다 툭 들름' }, { p: 'drop out of school', ko: '학교를 그만두다', d: '학교 밖으로 떨어져 나감' }, { p: 'a drop of water', ko: '물 한 방울', d: '방울 모양 그대로' }]
    },
    spectrum: { points: [{ w: 'drip', ko: '뚝뚝 떨어지다', d: '방울방울 천천히' }, { w: 'drop', ko: '떨어지다·내려가다', d: '뚝 아래로' }, { w: 'crash', ko: '폭락하다', d: '크게 무너지듯' }], idx: 1 },
    quiz: {
      image: { q: '수도꼭지에서 물방울이 뚝 떨어져 수면에 동그랗게 퍼졌다. 핵심 단어는?', c: ['drop', 'spread', 'reach', 'hold'], a: 0, why: '방울져 아래로 떨어지는 핵심 이미지가 drop예요.' },
      context: { q: 'The price of apples ___ by half last month.', c: ['dropped', 'reached', 'held', 'turned'], a: 0, why: '값이 내려가다 = drop.' },
      colloc: { q: '잠깐 들르다: ___ by', c: ['drop', 'turn', 'run', 'catch'], a: 0, why: 'drop by = 잠깐 들르다.' }
    }
  },
  {
    id: 'reach', word: 'reach', pos: '동사', ipa: '/riːtʃ/', cat: 'polysemy', level: '중2',
    coreTitle: '죽 뻗어 마침내 닿음',
    coreDesc: '팔을 길게 뻗어 멀리 있는 것을 손끝에 닿게 하는 장면. 목표·장소·사람에게 ‘닿는다’는 뜻으로 넓어져요.',
    meanings: [
      { ko: '(손을 뻗어) 닿다, 잡다', why: '팔을 길게 뻗어 손끝이 닿는 핵심 이미지.', ex: 'He reached for the book on the shelf.', exKo: '그는 선반 위의 책에 손을 뻗었다.' },
      { ko: '(장소·수준에) 도달하다, 이르다', why: '멀리서 뻗어 가 마침내 그곳에 닿는 느낌.', ex: 'We reached the top at noon.', exKo: '우리는 정오에 꼭대기에 도착했다.' },
      { ko: '(연락이) 닿다, ~에게 연락하다', why: '손길이 상대에게 뻗어 닿는 느낌.', ex: 'You can reach me by email.', exKo: '이메일로 저에게 연락할 수 있어요.' }
    ],
    parts: [{ k: '어근', t: 'reach', m: '뻗다·내밀다 (고대 영어 ræcan)' }],
    originNote: '고대 영어 ræcan “팔을 뻗다, 내밀다”에서 온 말. ‘뻗어서 닿는다’는 이미지 하나로 닿다·도달하다·연락이 닿다를 다 담아요.',
    network: {
      syn: [{ w: 'arrive', d: '도착하다' }, { w: 'extend', d: '뻗다' }, { w: 'touch', d: '닿다' }],
      ant: [{ w: 'miss', d: '못 닿다' }, { w: 'leave', d: '떠나다' }],
      rel: [{ w: 'reach out', d: '손을 뻗다·연락하다' }, { w: 'far-reaching', d: '영향이 넓은' }],
      col: [{ p: 'reach a goal', ko: '목표에 도달하다', d: '목표 지점까지 뻗어 닿음' }, { p: 'reach out to someone', ko: '누군가에게 손을 뻗다·연락하다', d: '상대에게 닿도록 뻗음' }, { p: 'within reach', ko: '손이 닿는 곳에', d: '뻗으면 닿는 거리' }]
    },
    spectrum: { points: [{ w: 'stretch', ko: '쭉 늘이다', d: '아직 닿기 전' }, { w: 'reach', ko: '뻗어 닿다', d: '손끝이 닿음' }, { w: 'grab', ko: '낚아채다', d: '닿자마자 잡음' }], idx: 1 },
    quiz: {
      image: { q: '선반 위 별 모양 쿠키를 향해 팔을 길게 뻗어 마침내 손끝이 닿았다. 핵심 단어는?', c: ['reach', 'hold', 'drop', 'turn'], a: 0, why: '팔을 뻗어 손끝이 닿는 핵심 이미지가 reach예요.' },
      context: { q: 'After three hours of hiking, we finally ___ the top of the mountain.', c: ['reached', 'held', 'dropped', 'spread'], a: 0, why: '장소에 도달하다 = reach.' },
      colloc: { q: '목표에 도달하다: ___ a goal', c: ['reach', 'hold', 'catch', 'stick'], a: 0, why: 'reach a goal = 목표에 도달하다.' }
    }
  },
  {
    id: 'face', word: 'face', pos: '명사·동사', ipa: '/feɪs/', cat: 'polysemy', level: '중2',
    coreTitle: '얼굴을 맞대고 마주 봄',
    coreDesc: '얼굴이 보이는 쪽이 어떤 것과 정면으로 마주하는 장면. ‘얼굴’이 ‘마주하다·향하다’로 그대로 이어져요.',
    meanings: [
      { ko: '얼굴', why: '눈·코·입이 있는 사람의 앞면.', ex: 'She has a bright smile on her face.', exKo: '그녀의 얼굴에는 밝은 미소가 있다.' },
      { ko: '(문제·현실과) 마주하다, 직면하다', why: '어렵더라도 ‘얼굴을 맞대고’ 정면으로 대하는 느낌.', ex: 'We must face the problem together.', exKo: '우리는 그 문제를 함께 마주해야 한다.' },
      { ko: '~을 향하다, ~쪽에 있다', why: '얼굴이 어느 쪽을 보고 있는지.', ex: 'My room faces the park.', exKo: '내 방은 공원을 향해 있다.' }
    ],
    parts: [{ k: '어근', t: 'face', m: '얼굴·모습 (라틴어 facies)' }],
    originNote: '라틴어 facies “모습, 겉모습”에서 옛 프랑스어를 거쳐 온 말. ‘얼굴을 내밀어 마주 본다’는 이미지가 얼굴·마주하다·향하다로 이어져요.',
    network: {
      syn: [{ w: 'confront', d: '정면으로 맞서다' }, { w: 'front', d: '앞면·정면' }, { w: 'meet', d: '마주하다' }],
      ant: [{ w: 'avoid', d: '피하다' }, { w: 'back', d: '뒤쪽' }],
      rel: [{ w: 'facial', d: '얼굴의' }, { w: 'face-to-face', d: '얼굴을 맞댄' }],
      col: [{ p: 'face a problem', ko: '문제에 맞서다', d: '문제와 얼굴을 맞댐' }, { p: 'face to face', ko: '얼굴을 마주 보고', d: '서로 얼굴이 보이는 거리' }, { p: 'in the face of', ko: '~에 직면하여·~에도 불구하고', d: '바로 얼굴 앞에 있는 상황' }]
    },
    spectrum: { points: [{ w: 'look at', ko: '쳐다보다', d: '눈만 가게' }, { w: 'face', ko: '마주하다', d: '정면을 향해 부딪힘' }, { w: 'confront', ko: '맞서다', d: '물러서지 않고 정면 대결' }], idx: 1 },
    quiz: {
      image: { q: '한 사람이 거대한 파도를 정면으로 바라보며 마주 서 있다. 핵심 단어는?', c: ['face', 'turn', 'hold', 'reach'], a: 0, why: '얼굴을 맞대고 정면으로 마주하는 핵심 이미지가 face예요.' },
      context: { q: 'Tigers ___ serious danger from losing their homes.', c: ['face', 'hold', 'drop', 'stick'], a: 0, why: '위험에 직면하다 = face danger.' },
      colloc: { q: '문제에 맞서다: ___ a problem', c: ['face', 'turn', 'catch', 'spread'], a: 0, why: 'face a problem = 문제와 얼굴을 맞대고 맞서다.' }
    }
  }
]);
