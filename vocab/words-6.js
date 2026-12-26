/* 단어 데이터 6 — 사회·환경 (10단어) */
window.VOCAB_WORDS = (window.VOCAB_WORDS || []).concat([
  {
    id: 'protect', word: 'protect', pos: '동사', ipa: '/prəˈtekt/', cat: 'society', level: '중1',
    coreTitle: '위에서 덮어 비를 막아 줌',
    coreDesc: '큰 우산을 펼쳐 아래의 작은 집이 비와 바람에 맞지 않게 감싸 막아 주는 장면.',
    meanings: [
      { ko: '보호하다, 지키다', why: '위에서 덮어 나쁜 것으로부터 막아 주는 핵심 이미지.', ex: 'Wear a helmet to protect your head.', exKo: '머리를 보호하려면 헬멧을 써.' },
      { ko: '(법·제도로) 보호하다, 지켜 주다', why: '약한 것을 감싸 안전하게 지켜 주는 느낌.', ex: 'The law protects children’s rights.', exKo: '법은 아이들의 권리를 보호한다.' }
    ],
    parts: [{ k: '접두사', t: 'pro-', m: '앞에' }, { k: '어근', t: 'tect', m: '덮다 (라틴어 tegere)' }],
    originNote: '라틴어 protegere “앞에서 덮어 가리다”(pro- “앞에” + tegere “덮다”)에서 온 말. 앞에 서서 막아 주는 그림이에요.',
    network: {
      syn: [{ w: 'guard', d: '지키다' }, { w: 'defend', d: '방어하다' }, { w: 'shield', d: '가려 막다·방패' }],
      ant: [{ w: 'attack', d: '공격하다' }, { w: 'harm', d: '해치다' }],
      rel: [{ w: 'protection', d: '보호' }, { w: 'protective', d: '보호하는' }],
      col: [{ p: 'protect the environment', ko: '환경을 보호하다', d: '' }, { p: 'protect animals', ko: '동물을 보호하다', d: '' }, { p: 'protect from the sun', ko: '햇빛으로부터 보호하다', d: '' }]
    },
    spectrum: { points: [{ w: 'hide', ko: '숨기다', d: '보이지 않게 감춤' }, { w: 'protect', ko: '보호하다', d: '덮어 막아 안전하게 함' }, { w: 'defend', ko: '방어하다', d: '쳐들어오는 것을 맞서 막음' }], idx: 1 },
    quiz: {
      image: { q: '큰 우산 아래 작은 집이 비를 맞지 않고 안전하게 서 있다. 핵심 단어는?', c: ['protect', 'consume', 'limit', 'cause'], a: 0, why: '위에서 덮어 비를 막아 주는 핵심 이미지가 protect예요.' },
      context: { q: 'We should ___ the Earth by using less plastic.', c: ['protect', 'consume', 'ignore', 'argue'], a: 0, why: '지키고 보호하다 = protect.' },
      colloc: { q: '환경을 보호하다: ___ the environment', c: ['protect', 'affect', 'limit', 'cause'], a: 0, why: 'protect the environment = 환경을 보호하다.' }
    }
  },
  {
    id: 'consume', word: 'consume', pos: '동사', ipa: '/kənˈsuːm/', cat: 'society', level: '중3',
    coreTitle: '에너지를 써서 비워 버림',
    coreDesc: '배터리 칸이 하나씩 비고 사과가 베어 먹히듯, 가진 것을 써서 없애는 장면.',
    meanings: [
      { ko: '소비하다, 먹다', why: '가진 것을 써서 비워 버리는 핵심 이미지.', ex: 'We consume a lot of electricity every summer.', exKo: '우리는 여름마다 전기를 많이 소비한다.' },
      { ko: '(시간·에너지를) 잡아먹다, 소모하다', why: '시간·힘이 그 안으로 녹아 사라지는 느낌.', ex: 'Homework consumed all of my evening.', exKo: '숙제가 저녁 시간을 다 잡아먹었다.' },
      { ko: '삼켜 버리다 (불·감정)', why: '불길이나 감정이 모든 것을 집어삼키는 느낌.', ex: 'The fire consumed the old barn within minutes.', exKo: '불이 순식간에 낡은 헛간을 삼켜 버렸다.' }
    ],
    parts: [{ k: '접두사', t: 'con-', m: '완전히' }, { k: '어근', t: 'sume', m: '취하다 (라틴어 sumere)' }],
    originNote: '라틴어 consumere “완전히 가져다 쓰다”(con- “완전히” + sumere “취하다”)에서 온 말. ‘있는 것을 다 가져가 비워 버리는’ 그림이에요.',
    network: {
      syn: [{ w: 'use', d: '쓰다' }, { w: 'eat', d: '먹다' }, { w: 'exhaust', d: '다 써 버리다' }],
      ant: [{ w: 'save', d: '아끼다' }, { w: 'produce', d: '생산하다' }],
      rel: [{ w: 'consumer', d: '소비자' }, { w: 'consumption', d: '소비' }],
      col: [{ p: 'consume energy', ko: '에너지를 소비하다', d: '' }, { p: 'consume time', ko: '시간을 잡아먹다', d: '' }, { p: 'a consumer product', ko: '소비자용 제품', d: '' }]
    },
    spectrum: { points: [{ w: 'use', ko: '쓰다', d: '필요해서 씀' }, { w: 'consume', ko: '소비하다', d: '써서 비워 버림' }, { w: 'waste', ko: '낭비하다', d: '쓸모없이 버려 버림' }], idx: 1 },
    quiz: {
      image: { q: '배터리 칸이 하나씩 비어 가고 옆의 사과가 한입씩 베여 먹혔다. 핵심 단어는?', c: ['consume', 'recycle', 'protect', 'survive'], a: 0, why: '써서 비워 버리는 핵심 이미지가 consume이에요.' },
      context: { q: 'Old refrigerators can ___ more electricity than new ones.', c: ['consume', 'protect', 'survive', 'predict'], a: 0, why: '전기·에너지를 소비하다 = consume.' },
      colloc: { q: '전기를 소비하다: ___ electricity', c: ['consume', 'create', 'protect', 'share'], a: 0, why: 'consume electricity = 전기를 소비하다.' }
    }
  },
  {
    id: 'recycle', word: 'recycle', pos: '동사', ipa: '/ˌriːˈsaɪkl/', cat: 'society', level: '중2',
    coreTitle: '다시 돌려 새것으로',
    coreDesc: '빈 병이 화살표를 따라 빙글 돌아 새 병이 되는 장면. 쓴 것을 버리지 않고 다시 돌려 쓰는 것.',
    meanings: [
      { ko: '재활용하다, 재활용되다', why: '병이 빙글 돌아 새것이 되는 핵심 이미지.', ex: 'We recycle paper and plastic bottles.', exKo: '우리는 종이와 플라스틱 병을 재활용한다.' },
      { ko: '(쓴 것을) 다시 돌려 쓰다, 재순환시키다', why: '같은 것이 돌고 돌아 다시 쓰이게 만드는 느낌.', ex: 'Old clothes can be recycled into new bags.', exKo: '낡은 옷은 새 가방으로 다시 만들어질 수 있다.' }
    ],
    parts: [{ k: '접두사', t: 're-', m: '다시' }, { k: '어근', t: 'cycle', m: '원·돌림 (그리스어 kyklos “원”)' }],
    originNote: 're- “다시” + cycle “돌림(순환)”이 합쳐진 현대 영어 단어예요. ‘다시 빙글 돌린다’는 그림 그대로예요.',
    network: {
      syn: [{ w: 'reuse', d: '다시 쓰다 — 그대로 또 씀' }, { w: 'repurpose', d: '용도를 바꿔 다시 쓰다' }, { w: 'recover', d: '회수하다' }],
      ant: [{ w: 'waste', d: '쓸 만한 것도 버리다' }, { w: 'discard', d: '그냥 버리다' }],
      rel: [{ w: 'recycling', d: '재활용' }, { w: 'recyclable', d: '재활용 가능한' }],
      col: [{ p: 'recycle paper', ko: '종이를 재활용하다', d: '' }, { p: 'recycling bins', ko: '분리수거함', d: '' }, { p: 'be recycled into', ko: '~로 재활용되다', d: '' }]
    },
    spectrum: { points: [{ w: 'throw away', ko: '버리다', d: '그냥 내다 버림' }, { w: 'recycle', ko: '재활용하다', d: '돌려서 새것으로 만듦' }, { w: 'reuse', ko: '다시 쓰다', d: '그대로 또 씀' }], idx: 1 },
    quiz: {
      image: { q: '빈 병이 세 화살표를 따라 빙글 돌아 새 병이 되었다. 핵심 단어는?', c: ['recycle', 'consume', 'cause', 'limit'], a: 0, why: '빙글 돌아 새것이 되는 핵심 이미지가 recycle이에요.' },
      context: { q: 'Instead of throwing it away, ___ the plastic bottle.', c: ['recycle', 'consume', 'affect', 'depend'], a: 0, why: '다시 돌려 쓰다 = recycle.' },
      colloc: { q: '분리수거함: ___ bins', c: ['recycling', 'recycle', 'recycled', 'recyclable'], a: 0, why: 'recycling bins = 재활용 수거함.' }
    }
  },
  {
    id: 'limit', word: 'limit', pos: '명사·동사', ipa: '/ˈlɪmɪt/', cat: 'society', level: '중2',
    coreTitle: '여기까지만 — 선을 그어 막음',
    coreDesc: '물이 MAX 선까지만 차오르고, “60” 표지판이 더 못 가게 막아서는 장면.',
    meanings: [
      { ko: '한계, 한도', why: '여기까지라는 선을 그어 놓은 핵심 이미지.', ex: 'There is a limit to how fast you can run.', exKo: '얼마나 빨리 달릴 수 있는지에는 한계가 있다.' },
      { ko: '제한하다, 한정하다', why: '선 밖으로 넘지 못하게 막는 느낌.', ex: 'Please limit your answer to three sentences.', exKo: '답은 세 문장으로 제한해 주세요.' },
      { ko: '(속도) 제한', why: '표지판처럼 정해 둔 선.', ex: 'The speed limit here is 50 km/h.', exKo: '이곳의 속도 제한은 시속 50킬로미터다.' }
    ],
    parts: [{ k: '어근', t: 'limit', m: '경계선 (라틴어 limes, limitis “경계선”)' }],
    originNote: '라틴어 limes “경계선, 가장자리”에서 온 말. 밭과 밭 사이에 그어 둔 ‘경계선’ 그림이에요.',
    network: {
      syn: [{ w: 'restrict', d: '제한하다' }, { w: 'boundary', d: '경계' }, { w: 'cap', d: '상한선을 두다' }],
      ant: [{ w: 'allow', d: '허용하다' }, { w: 'expand', d: '확장하다' }],
      rel: [{ w: 'limited', d: '제한된' }, { w: 'unlimited', d: '무제한의' }],
      col: [{ p: 'speed limit', ko: '속도 제한', d: '' }, { p: 'limit to', ko: '~로 제한하다', d: '' }, { p: 'time limit', ko: '시간 제한', d: '' }]
    },
    spectrum: { points: [{ w: 'guide', ko: '이끌다', d: '방향만 잡아 줌' }, { w: 'limit', ko: '한계·제한하다', d: '선을 그어 막음' }, { w: 'forbid', ko: '금지하다', d: '아예 못 하게 함' }], idx: 1 },
    quiz: {
      image: { q: '유리잔 물이 MAX 선에서 멈췄고, “60” 표지판이 더 못 가게 막아선다. 핵심 단어는?', c: ['limit', 'protect', 'consume', 'cause'], a: 0, why: '선을 그어 여기까지만 막는 핵심 이미지가 limit이에요.' },
      context: { q: 'The teacher told us to ___ our answers to one page.', c: ['limit', 'affect', 'depend', 'recycle'], a: 0, why: 'limit A to B = A를 B로 제한하다.' },
      colloc: { q: '시간 제한: time ___', c: ['limit', 'limited', 'limiting', 'limitation'], a: 0, why: 'time limit = 시간 제한 (limited는 “제한된”이라는 형용사).' }
    }
  },
  {
    id: 'cause', word: 'cause', pos: '명사·동사', ipa: '/kɔːz/', cat: 'society', level: '중2',
    coreTitle: '첫 조각이 넘어져 다음을 쓰러뜨림',
    coreDesc: '도미노 첫 조각이 넘어지면서 다음 조각을 주르륵 쓰러뜨리는 장면. “일으키는 시작”과 “이유”가 함께 담겨 있어요.',
    meanings: [
      { ko: '원인, 이유', why: '일이 일어나게 한 첫 조각.', ex: 'The cause of the fire was a broken wire.', exKo: '화재의 원인은 끊어진 전선이었다.' },
      { ko: '일으키다, 야기하다', why: '첫 조각이 넘어져 다음을 쓰러뜨리듯 일어나게 만드는 느낌.', ex: 'Heavy rain caused a big traffic jam.', exKo: '폭우가 큰 교통 체증을 일으켰다.' },
      { ko: '대의, 명분', why: '사람들이 기꺼이 나서서 지키려는 이유.', ex: 'They are fighting for a good cause.', exKo: '그들은 정당한 대의를 위해 싸우고 있다.' }
    ],
    parts: [{ k: '어근', t: 'cause', m: '이유·까닭 (라틴어 causa)' }],
    originNote: '라틴어 causa “이유, 까닭”에서 온 말. ‘소송의 사유’로도 쓰이다가 오늘날 ‘원인·명분’이 됐어요.',
    network: {
      syn: [{ w: 'reason', d: '이유' }, { w: 'trigger', d: '방아쇠가 되다' }, { w: 'lead to', d: '~로 이어지다' }],
      ant: [{ w: 'effect', d: '결과' }, { w: 'result', d: '결과' }],
      rel: [{ w: 'causal', d: '원인의' }, { w: 'because of', d: '~ 때문에' }],
      col: [{ p: 'cause a problem', ko: '문제를 일으키다', d: '' }, { p: 'the cause of', ko: '~의 원인', d: '' }, { p: 'a good cause', ko: '좋은 명분·대의', d: '' }]
    },
    spectrum: { points: [{ w: 'start', ko: '시작하다', d: '막 첫걸음을 떼다' }, { w: 'cause', ko: '일으키다·원인', d: '첫 조각이 다음을 쓰러뜨림' }, { w: 'force', ko: '억지로 하게 하다', d: '힘으로 밀어붙임' }], idx: 1 },
    quiz: {
      image: { q: '도미노 첫 조각이 넘어지자 옆 조각들이 주르륵 쓰러진다. 첫 조각에 해당하는 핵심 단어는?', c: ['cause', 'effect', 'limit', 'balance'], a: 0, why: '다음 일을 쓰러뜨리게 한 첫 조각이 cause(원인)예요.' },
      context: { q: 'Heavy rain ___ a big traffic jam this morning.', c: ['caused', 'affected', 'depended', 'recycled'], a: 0, why: '~을 일으키다 = cause.' },
      colloc: { q: '~의 원인: the ___ of', c: ['cause', 'reason', 'effect', 'result'], a: 0, why: 'the cause of = ~의 원인 (reason은 보통 reason for).' }
    }
  },
  {
    id: 'effect', word: 'effect', pos: '명사·동사', ipa: '/ɪˈfekt/', cat: 'society', level: '중2',
    coreTitle: '던진 돌이 수면을 울려 퍼지게 함',
    coreDesc: '돌을 던지자 수면에 동그란 물결이 차례로 번져 나가는 장면. 하나의 일 뒤에 나타나는 “결과·효과”.',
    meanings: [
      { ko: '결과', why: '던진 돌 뒤에 번져 나오는 물결.', ex: 'One effect of the storm was a power cut.', exKo: '그 폭풍의 결과 중 하나는 정전이었다.' },
      { ko: '효과, 영향', why: '어떤 것이 미쳐 나타나는 변화.', ex: 'This medicine has a quick effect.', exKo: '이 약은 효과가 빠르다.' },
      { ko: '(동사) 초래하다, 일으키다', why: '격식 있는 말로 “결과를 만들어 내다”.', ex: 'The new rule effected a big change.', exKo: '새 규칙은 큰 변화를 초래했다.' }
    ],
    parts: [{ k: '접두사', t: 'ef-(ex-)', m: '밖으로' }, { k: '어근', t: 'fect', m: '하다·만들다 (라틴어 facere)' }],
    originNote: '라틴어 effectus “해낸 것, 결과”에서 온 말. ex- “밖으로” + facere “하다” — ‘밖으로 해 놓은 것’이 결과예요.',
    network: {
      syn: [{ w: 'result', d: '결과' }, { w: 'outcome', d: '결과·성과' }, { w: 'influence', d: '영향' }],
      ant: [{ w: 'cause', d: '원인' }],
      rel: [{ w: 'effective', d: '효과적인' }, { w: 'effectively', d: '효과적으로' }],
      col: [{ p: 'have an effect on', ko: '~에 영향을 주다', d: '' }, { p: 'side effect', ko: '부작용', d: '' }, { p: 'in effect', ko: '실제로는·사실상', d: '' }]
    },
    spectrum: { points: [{ w: 'sign', ko: '징후·조짐', d: '곧 일어날 듯한 작은 기미' }, { w: 'effect', ko: '결과·효과', d: '일이 낳은 변화' }, { w: 'consequence', ko: '중대한 결과', d: '뒤따라오는' }], idx: 1 },
    quiz: {
      image: { q: '던진 돌 하나가 수면에 동그란 물결을 차례로 울려 퍼지게 했다. 핵심 단어는?', c: ['effect', 'cause', 'limit', 'balance'], a: 0, why: '일 뒤에 물결처럼 번지는 결과·효과가 effect예요.' },
      context: { q: 'Too much sugar can have a bad ___ on your teeth.', c: ['effect', 'affect', 'cause', 'depend'], a: 0, why: 'have an effect on = ~에 영향을 미치다. 명사 자리에는 effect를 써요.' },
      colloc: { q: '부작용: side ___', c: ['effect', 'affect', 'effective', 'affects'], a: 0, why: 'side effect = 부작용.' }
    }
  },
  {
    id: 'affect', word: 'affect', pos: '동사', ipa: '/əˈfekt/', cat: 'society', level: '중2',
    coreTitle: '다른 것에 닿아 마음을 흔듦',
    coreDesc: '어두운 구름에서 뻗은 화살이 사람의 마음에 닿아 물결처럼 흔드는 장면. “~에게 영향을 주다”, “마음을 움직이다”.',
    meanings: [
      { ko: '(~에게) 영향을 주다, 미치다', why: '화살이 닿아 흔들리게 하는 핵심 이미지.', ex: 'Lack of sleep can affect your grades.', exKo: '잠이 부족하면 성적에 영향을 줄 수 있다.' },
      { ko: '감동을 주다, 마음을 흔들다', why: '마음에 닿아 감정이 움직이는 느낌.', ex: 'The sad movie affected everyone in the room.', exKo: '그 슬픈 영화는 방 안의 모든 사람을 감동시켰다.' }
    ],
    parts: [{ k: '접두사', t: 'af-(ad-)', m: '~쪽으로' }, { k: '어근', t: 'fect', m: '하다 (라틴어 facere)' }],
    originNote: '라틴어 afficere “~에게 무슨 일을 해 주다, 작용하다”(ad- “~로” + facere “하다”)에서 온 말. ‘대상에게 닿아 변화를 일으키는’ 그림이에요.',
    network: {
      syn: [{ w: 'influence', d: '영향을 주다' }, { w: 'touch', d: '마음을 건드리다' }, { w: 'move', d: '감동시키다' }],
      ant: [{ w: 'unaffected', d: '영향을 받지 않는' }],
      rel: [{ w: 'affection', d: '애정' }, { w: 'affected', d: '영향을 받은' }],
      col: [{ p: 'affect your health', ko: '건강에 영향을 주다', d: '' }, { p: 'be affected by', ko: '~의 영향을 받다', d: '' }, { p: 'deeply affected', ko: '깊이 감동한', d: '' }]
    },
    spectrum: { points: [{ w: 'touch', ko: '살짝 닿다', d: '스치기만 함' }, { w: 'affect', ko: '영향을 주다', d: '닿아서 흔들어 놓음' }, { w: 'change', ko: '바꾸다', d: '완전히 달라지게 함' }], idx: 1 },
    quiz: {
      image: { q: '구름에서 뻗은 화살이 사람의 가슴에 닿아 물결을 일으키며 마음을 흔들고 있다. 핵심 단어는?', c: ['affect', 'effect', 'cause', 'limit'], a: 0, why: '다른 것에 닿아 마음을 흔드는 핵심 이미지가 affect예요.' },
      context: { q: 'Staying up late can ___ your ability to focus in class.', c: ['affect', 'effect', 'depend', 'limit'], a: 0, why: '동사 자리에는 affect, effect는 보통 명사(결과)로 써요.' },
      colloc: { q: '~의 영향을 받다: be affected ___ the weather', c: ['by', 'from', 'with', 'of'], a: 0, why: 'be affected by = ~의 영향을 받다.' }
    }
  },
  {
    id: 'reduce', word: 'reduce', pos: '동사', ipa: '/rɪˈduːs/', cat: 'society', level: '중2',
    coreTitle: '큰 것을 작게, 양을 줄임',
    coreDesc: '커다란 더미가 작은 상자로 줄어들고, 위에서 아래로 화살표가 내려가는 장면. 원래는 “뒤로 이끌다”라는 말이었어요.',
    meanings: [
      { ko: '줄이다, 줄어들다', why: '큰 것이 작아지고 양이 줄어드는 핵심 이미지.', ex: 'We should reduce the use of plastic bags.', exKo: '우리는 비닐봉지 사용을 줄여야 한다.' },
      { ko: '(가격·수치를) 낮추다, 할인하다', why: '숫자를 아래로 내리는 느낌.', ex: 'The store reduced the price by 30%.', exKo: '가게는 가격을 30% 낮췄다.' },
      { ko: '(~하게) 만들다, 몰아가다', why: '어떤 상태로 이끌어 가는 느낌 → reduce someone to tears.', ex: 'The sad ending reduced me to tears.', exKo: '그 슬픈 결말에 나는 눈물이 났다.' }
    ],
    parts: [{ k: '접두사', t: 're-', m: '뒤로' }, { k: '어근', t: 'duce', m: '이끌다 (라틴어 ducere)' }],
    originNote: '라틴어 reducere “뒤로 이끌다, 되돌리다”(re- “뒤로” + ducere “이끌다”)에서 온 말. ‘뒤로 끌어당겨 작게 만든다’는 이미지가 오늘날 ‘줄이다’가 됐어요.',
    network: {
      syn: [{ w: 'decrease', d: '줄다·줄이다' }, { w: 'cut', d: '줄이다' }, { w: 'lower', d: '낮추다' }],
      ant: [{ w: 'increase', d: '늘리다' }, { w: 'raise', d: '올리다' }],
      rel: [{ w: 'reduction', d: '감소' }, { w: 'reduced', d: '줄어든' }],
      col: [{ p: 'reduce waste', ko: '쓰레기를 줄이다', d: '' }, { p: 'reduce stress', ko: '스트레스를 줄이다', d: '' }, { p: 'reduce by half', ko: '절반으로 줄이다', d: '' }]
    },
    spectrum: { points: [{ w: 'trim', ko: '살짝 덜어 내다', d: '끝을 조금 잘라 냄' }, { w: 'reduce', ko: '줄이다', d: '큰 것을 작게, 양을 줄임' }, { w: 'eliminate', ko: '없애다', d: '아예 0으로 만듦' }], idx: 1 },
    quiz: {
      image: { q: '큰 상자 더미가 작은 상자 하나로 줄어들고 내려가는 화살표가 크게 그어져 있다. 핵심 단어는?', c: ['reduce', 'expand', 'cause', 'support'], a: 0, why: '큰 것을 작게, 양을 줄이는 핵심 이미지가 reduce예요.' },
      context: { q: 'Riding a bike can ___ air pollution.', c: ['reduce', 'consume', 'recycle', 'protect'], a: 0, why: '오염·양을 줄이다 = reduce.' },
      colloc: { q: '스트레스를 줄이다: ___ stress', c: ['reduce', 'consume', 'cause', 'recycle'], a: 0, why: 'reduce stress = 스트레스를 줄이다.' }
    }
  },
  {
    id: 'survive', word: 'survive', pos: '동사', ipa: '/sərˈvaɪv/', cat: 'society', level: '중3',
    coreTitle: '죽지 않고 끝까지 살아남음',
    coreDesc: '비 온 뒤 콘크리트 틈에서 새싹이 고개를 내밀고 햇빛을 향해 살아남는 장면.',
    meanings: [
      { ko: '살아남다, 생존하다', why: '어려움 속에서도 죽지 않고 살아남는 핵심 이미지.', ex: 'Only a few plants survive in the desert.', exKo: '사막에서는 몇몇 식물만 살아남는다.' },
      { ko: '(위험·시련을) 견디고 넘기다', why: '큰일을 겪고도 무사히 지나가는 느낌.', ex: 'Luckily, everyone survived the accident.', exKo: '다행히 모두가 그 사고에서 살아남았다.' },
      { ko: '(~보다) 오래 살다, (~이 없어진 뒤에도) 계속되다', why: '다른 것이 사라진 뒤에도 남아 있는 느낌.', ex: 'She survived her husband by ten years.', exKo: '그녀는 남편보다 10년을 더 살았다.' }
    ],
    parts: [{ k: '접두사', t: 'sur-(super-)', m: '넘어서, 위에' }, { k: '어근', t: 'vive', m: '살다 (라틴어 vivere)' }],
    originNote: '라틴어 supervivere “위에 넘어서 살다”(super- “넘어서” + vivere “살다”)에서 옛 프랑스어를 거쳐 온 말. ‘죽음·어려움을 넘어서 살아 있다’는 그림이에요.',
    network: {
      syn: [{ w: 'live', d: '살다' }, { w: 'endure', d: '견디다' }, { w: 'outlast', d: '더 오래 가다' }],
      ant: [{ w: 'die', d: '죽다' }, { w: 'perish', d: '죽어 없어지다' }],
      rel: [{ w: 'survival', d: '생존' }, { w: 'survivor', d: '생존자' }],
      col: [{ p: 'survive in the wild', ko: '야생에서 살아남다', d: '' }, { p: 'survive on', ko: '~로 살아가다', d: '' }, { p: 'a survivor of', ko: '~의 생존자', d: '' }]
    },
    spectrum: { points: [{ w: 'live', ko: '살다', d: '그냥 살아 있음' }, { w: 'survive', ko: '살아남다', d: '위기를 넘겨 살아 있음' }, { w: 'thrive', ko: '번성하다', d: '씩씩하게 잘 자람' }], idx: 1 },
    quiz: {
      image: { q: '비 온 뒤 콘크리트 틈에서 새싹이 고개를 내밀고 해를 향해 자라는 중이다. 핵심 단어는?', c: ['survive', 'consume', 'recycle', 'limit'], a: 0, why: '어려움을 뚫고 살아남는 핵심 이미지가 survive예요.' },
      context: { q: 'Camels can ___ for days without water in the desert.', c: ['survive', 'consume', 'recycle', 'affect'], a: 0, why: '살아남다 = survive.' },
      colloc: { q: '야생에서 살아남다: survive ___ the wild', c: ['in', 'on', 'at', 'of'], a: 0, why: 'survive in the wild = 야생에서 살아남다 (survive on은 “~로 연명하다”).' }
    }
  },
  {
    id: 'depend', word: 'depend', pos: '동사', ipa: '/dɪˈpend/', cat: 'society', level: '중2',
    coreTitle: '다른 것에 매달려 있어야 함',
    coreDesc: '고리에 매달린 등불처럼, 다른 것에 매달려 있어야만 버틸 수 있는 장면. “~에 달려 있다”, “의지하다”.',
    meanings: [
      { ko: '의존하다, 의지하다', why: '다른 것에 매달려 있어야 하는 핵심 이미지.', ex: 'Young birds depend on their parents for food.', exKo: '어린 새들은 먹이를 부모에게 의지한다.' },
      { ko: '(~에) 달려 있다, 좌우되다', why: '다른 조건에 매여 결과가 정해지는 느낌.', ex: 'Our picnic depends on the weather.', exKo: '우리 소풍은 날씨에 달려 있다.' },
      { ko: 'It depends. 경우에 따라 다르다', why: '상황에 매달려 정해지는 느낌.', ex: 'Are you coming? It depends.', exKo: '올 거야? 경우에 따라 다르지.' }
    ],
    parts: [{ k: '접두사', t: 'de-', m: '아래로' }, { k: '어근', t: 'pend', m: '매달다 (라틴어 pendere)' }],
    originNote: '라틴어 dependere “아래로 매달다”(de- “아래로” + pendere “매달다”)에서 온 말. 고리에 매달려 있는 그림이에요.',
    network: {
      syn: [{ w: 'rely on', d: '의지하다' }, { w: 'count on', d: '기대다' }, { w: 'hinge on', d: '~에 달려 있다' }],
      ant: [{ w: 'stand alone', d: '혼자서도 서다' }],
      rel: [{ w: 'dependence', d: '의존' }, { w: 'dependent', d: '의존하는' }],
      col: [{ p: 'depend on', ko: '~에 의존하다·~에 달려 있다', d: '' }, { p: 'depend on parents', ko: '부모에게 의지하다', d: '' }, { p: 'It depends.', ko: '경우에 따라 달라요.', d: '' }]
    },
    spectrum: { points: [{ w: 'count on', ko: '기대다', d: '믿고 기대함' }, { w: 'depend on', ko: '의존하다', d: '매달려 있어야 버틸 수 있음' }, { w: 'can’t live without', ko: '없으면 못 산다', d: '그것 없이는 아예 안 됨' }], idx: 1 },
    quiz: {
      image: { q: '등불이 고리에 매달려 있어야만 빛을 낼 수 있고, 아이가 부모 손을 꼭 잡고 있다. 핵심 단어는?', c: ['depend', 'protect', 'create', 'expand'], a: 0, why: '다른 것에 매달려 있어야 하는 핵심 이미지가 depend예요.' },
      context: { q: 'Our weekend plan ___ on the weather.', c: ['depends', 'protects', 'consumes', 'recycles'], a: 0, why: '~에 달려 있다 = depend on.' },
      colloc: { q: '~에 달려 있다: depend ___ the weather', c: ['on', 'to', 'of', 'with'], a: 0, why: 'depend on = ~에 달려 있다·의지하다.' }
    }
  }
]);
