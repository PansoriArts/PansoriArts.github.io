/* 단어 데이터 4 — 관계·소통 (10단어) */
window.VOCAB_WORDS = (window.VOCAB_WORDS || []).concat([
  {
    id: 'support', word: 'support', pos: '동사·명사', ipa: '/səˈpɔːrt/', cat: 'relation', level: '중2',
    coreTitle: '아래에서 받쳐 들어 올림',
    coreDesc: '무거워서 아래로 처지는 것을 아래에서 두 손으로 받쳐 괜찮게 버티게 하는 장면.',
    meanings: [
      { ko: '(아래에서) 받치다, 지탱하다', why: '무게를 아래에서 받쳐 주는 핵심 이미지.', ex: 'This pillar supports the roof.', exKo: '이 기둥이 지붕을 받친다.' },
      { ko: '지지하다, 돕다', why: '처지지 않게 옆에서 힘을 보태 주는 느낌.', ex: 'My friends supported me during the hard time.', exKo: '힘든 시간에 친구들이 나를 지지해 주었다.' },
      { ko: '(가족을) 부양하다', why: '생활이 처지지 않도록 받쳐 주는 느낌.', ex: 'He works hard to support his family.', exKo: '그는 가족을 부양하려고 열심히 일한다.' }
    ],
    parts: [{ k: '접두사', t: 'sub-(sup-)', m: '아래에서' }, { k: '어근', t: 'port', m: '나르다·들다 (라틴어 portare)' }],
    originNote: '라틴어 supportare “아래에서 받쳐 나르다”(sub- “아래에서” + portare “나르다”)에서 온 말. ‘밑에서 들어 올린다’는 그림이에요.',
    network: {
      syn: [{ w: 'back', d: '뒤에서 밀어 주다·지지하다' }, { w: 'help', d: '돕다' }, { w: 'hold up', d: '받쳐 들다' }],
      ant: [{ w: 'hinder', d: '방해하다' }, { w: 'oppose', d: '반대하다' }],
      rel: [{ w: 'supporter', d: '지지자' }, { w: 'supportive', d: '지지하는' }],
      col: [{ p: 'support a team', ko: '팀을 응원하다', d: '' }, { p: 'support your idea', ko: '당신의 생각을 지지하다', d: '' }, { p: 'financial support', ko: '경제적 지원', d: '' }]
    },
    spectrum: { points: [{ w: 'agree', ko: '동의하다', d: '말로 찬성만 함' }, { w: 'support', ko: '받치다·지지하다', d: '아래에서 힘을 실어 줌' }, { w: 'defend', ko: '지켜 싸우다', d: '공격을 막아 냄' }], idx: 1 },
    quiz: {
      image: { q: '무거운 상자가 아래로 처지지 않게 두 손으로 밑에서 받쳐 들어 올리고 있다. 핵심 단어는?', c: ['support', 'drop', 'shrink', 'ignore'], a: 0, why: '아래에서 받쳐 들어 올리는 핵심 이미지가 support예요.' },
      context: { q: 'My parents always ___ me when I want to try something new.', c: ['support', 'predict', 'ignore', 'compare'], a: 0, why: '지지하고 힘이 되어 주다 = support.' },
      colloc: { q: '팀을 응원하다: ___ a team', c: ['support', 'compare', 'observe', 'explain'], a: 0, why: 'support a team = 팀을 응원하다·지지하다.' }
    }
  },
  {
    id: 'trust', word: 'trust', pos: '동사·명사', ipa: '/trʌst/', cat: 'relation', level: '중2',
    coreTitle: '손을 맞잡고 마음을 맡김',
    coreDesc: '서로 손을 맞잡고 상대를 의지해 마음을 맡기는 장면. ‘튼튼하다’는 뿌리에서 ‘믿고 의지함’이 나왔어요.',
    meanings: [
      { ko: '믿다, 신뢰하다', why: '상대를 의지하며 마음을 맡기는 핵심 느낌.', ex: 'I trust you with my secret.', exKo: '나는 너를 믿고 비밀을 맡겨.' },
      { ko: '(~에게) 맡기다, 신뢰하여 주다', why: '믿기 때문에 무언가를 손에 쥐어 주는 느낌.', ex: 'She trusted her brother with her savings.', exKo: '그녀는 오빠에게 저축한 돈을 맡겼다.' },
      { ko: '신뢰, 믿음 (명사)', why: '믿음 그 자체.', ex: 'Trust takes years to build.', exKo: '신뢰는 쌓는 데 몇 년이 걸린다.' }
    ],
    parts: [],
    originNote: '옛 노르웨이어 traust “의지할 만함, 확신”에서 온 말. 영어 true와 같은 ‘튼튼하고 굳세다’는 뿌리에서 ‘믿고 의지함’이 생겼어요.',
    network: {
      syn: [{ w: 'believe', d: '믿다' }, { w: 'rely on', d: '의지하다' }, { w: 'count on', d: '기대다' }],
      ant: [{ w: 'doubt', d: '의심하다' }, { w: 'distrust', d: '불신하다' }],
      rel: [{ w: 'trusty', d: '믿음직한' }, { w: 'trustworthy', d: '믿을 만한' }],
      col: [{ p: 'trust someone with', ko: '~을 맡기다', d: '믿고 무언가를 쥐어 줌' }, { p: 'build trust', ko: '신뢰를 쌓다', d: '' }, { p: 'trust your instincts', ko: '직감을 믿다', d: '' }]
    },
    spectrum: { points: [{ w: 'hope', ko: '바라다', d: '그러면 좋겠다고 생각함' }, { w: 'trust', ko: '믿고 의지하다', d: '상대에게 마음을 맡김' }, { w: 'depend on', ko: '매달려 의지하다', d: '그것 없이는 못 버팀' }], idx: 1 },
    quiz: {
      image: { q: '두 사람이 손을 맞잡고 그 사이에 마음이 담긴 방패를 두고 있다. 핵심 단어는?', c: ['trust', 'argue', 'ignore', 'compare'], a: 0, why: '손을 맞잡고 마음을 맡기는 핵심 이미지가 trust예요.' },
      context: { q: 'I ___ her completely, so I told her my secret.', c: ['trust', 'predict', 'observe', 'explain'], a: 0, why: '믿고 의지하다 = trust.' },
      colloc: { q: '비밀을 맡기다: trust someone ___ a secret', c: ['with', 'to', 'for', 'of'], a: 0, why: 'trust A with B = A에게 B를 맡기다.' }
    }
  },
  {
    id: 'persuade', word: 'persuade', pos: '동사', ipa: '/pərˈsweɪd/', cat: 'relation', level: '중3',
    coreTitle: '말로 마음을 돌려세움',
    coreDesc: '“안 돼!” 하던 사람에게 말을 걸어 “그래, 해 보자!” 하도록 마음을 돌려놓는 장면.',
    meanings: [
      { ko: '설득하다', why: '말로 상대의 마음을 돌려세우는 핵심 느낌.', ex: 'I persuaded my mom to let me go.', exKo: '나는 엄마를 설득해 나가게 허락을 받았다.' },
      { ko: '설득하여 ~하게 하다', why: '결국 상대가 그렇게 하게끔 만드는 느낌 → persuade someone to do.', ex: 'He persuaded his friend to join the club.', exKo: '그는 친구를 설득해 동아리에 들게 했다.' }
    ],
    parts: [{ k: '접두사', t: 'per-', m: '완전히, 철저히' }, { k: '어근', t: 'suade', m: '권하다·충고하다 (라틴어 suadere)' }],
    originNote: '라틴어 persuadere “완전히 권하다”(per- “철저히” + suadere “권하다”)에서 온 말. “이렇게 하는 게 좋아” 하고 끝까지 권하는 그림이에요.',
    network: {
      syn: [{ w: 'convince', d: '납득시키다' }, { w: 'talk into', d: '말로 꾀어 ~하게 하다' }, { w: 'urge', d: '권하다·재촉하다' }],
      ant: [{ w: 'discourage', d: '단념시키다' }, { w: 'dissuade', d: '만류하다' }],
      rel: [{ w: 'persuasion', d: '설득' }, { w: 'persuasive', d: '설득력 있는' }],
      col: [{ p: 'persuade someone to', ko: '~하도록 설득하다', d: '' }, { p: 'try to persuade', ko: '설득하려 하다', d: '' }, { p: 'persuade by reason', ko: '이치로 설득하다', d: '' }]
    },
    spectrum: { points: [{ w: 'suggest', ko: '제안하다', d: '이렇게 하자고 말만 건넴' }, { w: 'persuade', ko: '설득하다', d: '마음을 돌려세움' }, { w: 'force', ko: '강제하다', d: '억지로 하게 함' }], idx: 1 },
    quiz: {
      image: { q: '“안 돼!” 하던 친구의 말풍선이 “Yes!”로 바뀌고 있다. 말로 마음을 돌려세운 장면의 단어는?', c: ['persuade', 'argue', 'ignore', 'promise'], a: 0, why: '말로 마음을 돌려세우는 핵심 이미지가 persuade예요.' },
      context: { q: 'Mina ___ her parents to buy her a bike by promising to study harder.', c: ['persuaded', 'shared', 'forgave', 'compared'], a: 0, why: 'persuade + 사람 + to + 동사원형.' },
      colloc: { q: '~하도록 설득하다: persuade someone ___ do it', c: ['to', 'for', 'of', 'with'], a: 0, why: 'persuade someone to do = ~하도록 설득하다.' }
    }
  },
  {
    id: 'encourage', word: 'encourage', pos: '동사', ipa: '/ɪnˈkɜːrɪdʒ/', cat: 'relation', level: '중2',
    coreTitle: '꺼져 가는 불을 다시 붙여 줌',
    coreDesc: '“할 수 있어!” 하고 등을 밀어 주어 꺼져 가던 용기의 불꽃이 다시 환하게 타오르게 하는 장면.',
    meanings: [
      { ko: '용기를 북돋우다, 격려하다', why: '꺼져 가는 불에 다시 불을 붙이듯 용기를 주는 핵심 느낌.', ex: 'My teacher encouraged me to keep trying.', exKo: '선생님은 내가 계속 해 보도록 용기를 북돋아 주셨다.' },
      { ko: '장려하다, 권장하다', why: '좋은 일이라고 힘을 실어 더 하도록 이끄는 느낌.', ex: 'The city encourages people to recycle.', exKo: '시는 사람들이 재활용하도록 장려한다.' }
    ],
    parts: [{ k: '접두사', t: 'en-', m: '~하게 만들다' }, { k: '어근', t: 'courage', m: '용기 (라틴어 cor “마음·심장”)' }],
    originNote: '옛 프랑스어 encoragier “용기를 주다”에서 온 말. en- “~하게 만들다” + corage “용기” — ‘마음속에 용기를 넣어 주는’ 그림이에요.',
    network: {
      syn: [{ w: 'cheer up', d: '기운을 북돋우다' }, { w: 'inspire', d: '고무하다·영감을 주다' }, { w: 'support', d: '지지하다' }],
      ant: [{ w: 'discourage', d: '단념시키다 — 기운을 꺾음' }],
      rel: [{ w: 'encouragement', d: '격려' }, { w: 'encouraging', d: '격려가 되는' }],
      col: [{ p: 'encourage someone to', ko: '~하도록 격려하다', d: '' }, { p: 'words of encouragement', ko: '격려의 말', d: '' }, { p: 'encourage recycling', ko: '재활용을 장려하다', d: '' }]
    },
    spectrum: { points: [{ w: 'allow', ko: '허락하다', d: '해도 된다고 문을 열어 줌' }, { w: 'encourage', ko: '격려하다', d: '용기를 북돋워 등을 밀어 줌' }, { w: 'push', ko: '밀어붙이다', d: '억지로라도 하게 함' }], idx: 1 },
    quiz: {
      image: { q: '꺼져 가는 촛불에 다른 촛불을 대어 다시 환하게 불을 붙였다. 이 장면이 나타내는 단어는?', c: ['encourage', 'argue', 'ignore', 'shrink'], a: 0, why: '꺼져 가는 불을 다시 붙이듯 용기를 주는 핵심 이미지가 encourage예요.' },
      context: { q: 'The coach ___ the players to keep their heads up after the loss.', c: ['encouraged', 'argued', 'forgave', 'shared'], a: 0, why: '용기를 북돋우다 = encourage.' },
      colloc: { q: '격려의 말: words of ___', c: ['encouragement', 'encourage', 'encouraging', 'encouraged'], a: 0, why: 'of 뒤에는 명사 encouragement가 와요.' }
    }
  },
  {
    id: 'compromise', word: 'compromise', pos: '동사·명사', ipa: '/ˈkɑːmprəmaɪz/', cat: 'relation', level: '중3',
    coreTitle: '서로 한 발씩 물러나 반씩 나눔',
    coreDesc: '“내 쪽이 다!” 하던 둘이 한 발씩 물러나 가운데서 만나 반씩 나누는 장면. 그런데 ‘중요한 것을 위태롭게 하다’는 뜻도 있어요.',
    meanings: [
      { ko: '타협하다, 절충하다', why: '양쪽이 한 발씩 물러나 가운데서 만나는 핵심 이미지.', ex: 'They compromised and shared the last piece of cake.', exKo: '그들은 타협해서 마지막 케이크 조각을 나눠 먹었다.' },
      { ko: '(가치·안전을) 위태롭게 하다', why: '중간에서 물러서면 지켜야 할 것이 흔들리는 느낌 → compromise safety.', ex: 'Never compromise your safety for a shortcut.', exKo: '지름길 때문에 안전을 위태롭게 하지 마.' },
      { ko: '타협안, 절충안 (명사)', why: '가운데서 만난 결과.', ex: 'We finally reached a compromise.', exKo: '우리는 마침내 타협점에 이르렀다.' }
    ],
    parts: [{ k: '접두사', t: 'com-', m: '함께' }, { k: '어근', t: 'promise', m: '약속 (라틴어 promissum)' }],
    originNote: '라틴어 compromissum “서로 함께 하는 약속”(com- “함께” + promissum “약속”)에서 온 말. 원래는 분쟁을 ‘서로 약속으로 끝내다’라는 뜻이었어요.',
    network: {
      syn: [{ w: 'meet halfway', d: '중간에서 만나다' }, { w: 'settle', d: '매듭짓다' }, { w: 'make a deal', d: '합의를 보다' }],
      ant: [{ w: 'insist', d: '고집하다' }, { w: 'fight', d: '맞서 싸우다' }],
      rel: [{ w: 'reach a compromise', d: '타협점에 이르다' }, { w: 'compromising', d: '위태롭게 하는' }],
      col: [{ p: 'reach a compromise', ko: '타협점에 이르다', d: '' }, { p: 'compromise on', ko: '~에 타협하다', d: '' }, { p: 'compromise safety', ko: '안전을 위태롭게 하다', d: '' }]
    },
    spectrum: { points: [{ w: 'agree', ko: '찬성하다', d: '한쪽 말에 그냥 좋다고 함' }, { w: 'compromise', ko: '타협하다', d: '한 발씩 물러나 반씩 나눔' }, { w: 'give up', ko: '포기하다', d: '내 것을 다 내놓음' }], idx: 1 },
    quiz: {
      image: { q: '양쪽에서 “내 쪽!” 하던 두 사람이 케이크를 반으로 나눠 한가운데서 만났다. 핵심 단어는?', c: ['compromise', 'argue', 'promise', 'ignore'], a: 0, why: '한 발씩 물러나 반씩 나누는 핵심 이미지가 compromise예요.' },
      context: { q: 'To keep our friendship, both of us had to ___.', c: ['compromise', 'predict', 'observe', 'compare'], a: 0, why: '서로 양보해 타협하다 = compromise.' },
      colloc: { q: '안전을 위태롭게 하다: ___ safety', c: ['compromise', 'support', 'share', 'encourage'], a: 0, why: 'compromise safety = 안전을 위태롭게 하다.' }
    }
  },
  {
    id: 'argue', word: 'argue', pos: '동사', ipa: '/ˈɑːrɡjuː/', cat: 'relation', level: '중2',
    coreTitle: '말로 맞서 다툼',
    coreDesc: '서로 다른 말풍선을 내밀고 맞서며 “내 말이 맞아!” “아니야!” 하고 다투는 장면.',
    meanings: [
      { ko: '논쟁하다, 말다툼하다', why: '말로 맞서 다투는 핵심 이미지.', ex: 'They argued about who should wash the dishes.', exKo: '그들은 누가 설거지를 할지 두고 다퉜다.' },
      { ko: '주장하다, 논증하다', why: '근거를 들어 “내 생각은 이래” 하고 말하는 느낌.', ex: 'She argued that homework should be shorter.', exKo: '그녀는 숙제가 더 짧아야 한다고 주장했다.' }
    ],
    parts: [{ k: '어근', t: 'argu', m: '밝히다·증명하다 (라틴어 arguere)' }],
    originNote: '라틴어 arguere “밝히다, 증명하다”에서 온 말. 원래 ‘분명히 드러내 보이다’였고, 서로 자기 주장을 밝히며 맞서는 ‘논쟁’이 됐어요.',
    network: {
      syn: [{ w: 'debate', d: '토론하다' }, { w: 'quarrel', d: '말다툼하다' }, { w: 'claim', d: '주장하다' }],
      ant: [{ w: 'agree', d: '동의하다' }, { w: 'compromise', d: '타협하다' }],
      rel: [{ w: 'argument', d: '논쟁·주장' }, { w: 'arguable', d: '따질 만한' }],
      col: [{ p: 'argue with', ko: '~와 다투다', d: '사람이 상대' }, { p: 'argue about', ko: '~에 대해 논쟁하다', d: '주제가 상대' }, { p: 'argue that', ko: '~라고 주장하다', d: '' }]
    },
    spectrum: { points: [{ w: 'discuss', ko: '의논하다', d: '차분히 이야기함' }, { w: 'argue', ko: '맞서 다투다·주장하다', d: '말풍선이 맞부딪침' }, { w: 'fight', ko: '싸우다', d: '감정·주먹까지 오감' }], idx: 1 },
    quiz: {
      image: { q: '두 사람이 서로 다른 말풍선을 내밀고 사이에 번쩍 불꽃이 튄다. 핵심 단어는?', c: ['argue', 'share', 'trust', 'compromise'], a: 0, why: '말로 맞서 다투는 핵심 이미지가 argue예요.' },
      context: { q: 'My brother and I often ___ about what to watch on TV.', c: ['argue', 'trust', 'share', 'forgive'], a: 0, why: 'argue about + 주제 = ~에 대해 다투다.' },
      colloc: { q: '~에 대해 논쟁하다: argue ___ the prize', c: ['about', 'to', 'of', 'with'], a: 0, why: 'argue about + 주제, argue with + 사람.' }
    }
  },
  {
    id: 'respect', word: 'respect', pos: '동사·명사', ipa: '/rɪˈspekt/', cat: 'relation', level: '중2',
    coreTitle: '고개를 숙여 귀하게 여김',
    coreDesc: '상대를 귀하게 여겨 고개를 숙여 인사하는 장면. “다시 돌아보며 살핀다”는 원래 이미지가 있어요.',
    meanings: [
      { ko: '존경하다, 존중하다', why: '상대를 귀하게 여겨 고개를 숙이는 핵심 느낌.', ex: 'We should respect our elders.', exKo: '우리는 어른을 존경해야 한다.' },
      { ko: '(규칙·권리를) 지키다, 따르다', why: '귀하게 여겨 그대로 따라 주는 느낌.', ex: 'Please respect the rules of the library.', exKo: '도서관 규칙을 지켜 주세요.' },
      { ko: '(측)면, 점', why: '‘다시 바라보는 한쪽 얼굴’ → in this respect.', ex: 'Your plan is good in this respect.', exKo: '너의 계획은 이런 점에서 좋아.' }
    ],
    parts: [{ k: '접두사', t: 're-', m: '다시, 뒤로' }, { k: '어근', t: 'spect', m: '보다 (라틴어 specere)' }],
    originNote: '라틴어 respicere “뒤돌아보다, 눈여겨보다”(re- “다시” + specere “보다”)에서 온 말. ‘다시 돌아보며 소중히 살핀다’는 그림이에요.',
    network: {
      syn: [{ w: 'admire', d: '존경하다·감탄하다' }, { w: 'honor', d: '존경하며 대우하다' }, { w: 'value', d: '소중히 여기다' }],
      ant: [{ w: 'ignore', d: '무시하다' }, { w: 'disrespect', d: '무례하게 대하다' }],
      rel: [{ w: 'respectful', d: '존중하는' }, { w: 'respectable', d: '존경할 만한' }],
      col: [{ p: 'respect others', ko: '남을 존중하다', d: '' }, { p: 'show respect', ko: '존경을 표하다', d: '' }, { p: 'in this respect', ko: '이 점에서는', d: '' }]
    },
    spectrum: { points: [{ w: 'tolerate', ko: '참고 받아들이다', d: '불편해도 그냥 둠' }, { w: 'respect', ko: '존경·존중하다', d: '귀하게 여겨 고개를 숙임' }, { w: 'worship', ko: '숭배하다', d: '신처럼 우러름' }], idx: 1 },
    quiz: {
      image: { q: '한 사람이 다른 사람 앞에서 고개를 숙이고 별과 하트를 띄우며 귀하게 여긴다. 핵심 단어는?', c: ['respect', 'argue', 'ignore', 'compare'], a: 0, why: '고개를 숙여 귀하게 여기는 핵심 이미지가 respect예요.' },
      context: { q: 'We should ___ each other’s opinions, even when we disagree.', c: ['respect', 'predict', 'shrink', 'compare'], a: 0, why: '존중하다 = respect.' },
      colloc: { q: '존경을 표하다: show ___', c: ['respect', 'respective', 'respectful', 'respectable'], a: 0, why: 'show respect = 존경을 표하다. respectful은 형용사, respective는 “각자의”.' }
    }
  },
  {
    id: 'share', word: 'share', pos: '동사·명사', ipa: '/ʃer/', cat: 'relation', level: '중1',
    coreTitle: '한 덩이를 쪼개 여럿에게 나눔',
    coreDesc: '한 덩이 피자를 쪼개 여러 접시에 나눠 담듯, 가진 것을 여럿과 나누는 장면. 생각·느낌도 나눌 수 있어요.',
    meanings: [
      { ko: '함께 나누다, 나눠 주다', why: '한 덩이를 쪼개 여럿에게 나눠 담는 핵심 이미지.', ex: 'She shared her lunch with me.', exKo: '그녀는 점심을 나와 나눠 먹었다.' },
      { ko: '(생각·감정을) 공유하다, 털어놓다', why: '마음속에 있던 것도 꺼내 여럿이 같이 갖는 느낌.', ex: 'Thank you for sharing your story.', exKo: '이야기를 들려줘서 고마워.' },
      { ko: '몫, 지분', why: '나눠 가진 한 조각.', ex: 'Each student got a share of the prize.', exKo: '학생마다 상금의 몫을 받았다.' }
    ],
    parts: [{ k: '어근', t: 'share', m: '자름·몫 (고대 영어 scearu “자름, 몫”)' }],
    originNote: '고대 영어 scearu “자름, 몫”에서 온 말. ‘칼로 잘라 나눈다’는 이미지예요.',
    network: {
      syn: [{ w: 'divide', d: '나누다' }, { w: 'split', d: '쪼개다' }, { w: 'distribute', d: '나눠 주다' }],
      ant: [{ w: 'keep', d: '혼자 가지다' }, { w: 'hide', d: '숨기다' }],
      rel: [{ w: 'sharing', d: '나눔' }, { w: 'shareholder', d: '주주' }],
      col: [{ p: 'share with', ko: '~와 나누다', d: '' }, { p: 'share an idea', ko: '생각을 나누다', d: '' }, { p: 'share a room', ko: '방을 함께 쓰다', d: '' }]
    },
    spectrum: { points: [{ w: 'lend', ko: '빌려주다', d: '잠깐 넘겨줌' }, { w: 'share', ko: '나눠 갖다', d: '여럿이 같이 나눔' }, { w: 'give away', ko: '내주다', d: '다 줘 버림' }], idx: 1 },
    quiz: {
      image: { q: '한 덩이 피자를 세 접시에 나눠 담아 여럿에게 건네고 있다. 핵심 단어는?', c: ['share', 'consume', 'limit', 'compare'], a: 0, why: '한 덩이를 쪼개 여럿에게 나누는 핵심 이미지가 share예요.' },
      context: { q: 'Thank you for ___ your favorite song with me.', c: ['sharing', 'arguing', 'ignoring', 'comparing'], a: 0, why: 'share A with B = A를 B와 나누다.' },
      colloc: { q: '생각을 나누다: ___ an idea', c: ['share', 'predict', 'assume', 'ignore'], a: 0, why: 'share an idea = 생각을 나누다.' }
    }
  },
  {
    id: 'promise', word: 'promise', pos: '동사·명사', ipa: '/ˈprɑːmɪs/', cat: 'relation', level: '중2',
    coreTitle: '굳게 못 박아 걸어 둔 말',
    coreDesc: '“꼭 할게” 하고 말을 굳게 못 박아 리본으로 봉인해 둔 장면. 그 말에는 ‘앞으로 잘될 가망’도 담겨 있어요.',
    meanings: [
      { ko: '약속하다, 약속', why: '말을 굳게 못 박아 지켜 내겠다고 하는 핵심 이미지.', ex: 'I promise I will call you tonight.', exKo: '오늘 밤 꼭 전화할게, 약속해.' },
      { ko: '가망, 전망', why: '앞으로 잘될 것이라는 밝은 기대 → show promise.', ex: 'The young singer shows great promise.', exKo: '그 어린 가수는 큰 가망성을 보여 준다.' }
    ],
    parts: [{ k: '접두사', t: 'pro-', m: '앞으로, 미리' }, { k: '어근', t: 'mise', m: '보내다·던지다 (라틴어 mittere)' }],
    originNote: '라틴어 promittere “앞으로 내보내다, 미리 말하다”(pro- “앞으로” + mittere “보내다”)에서 온 말. 말을 앞으로 던져 약속으로 굳히는 그림이에요.',
    network: {
      syn: [{ w: 'vow', d: '맹세하다·맹세' }, { w: 'swear', d: '맹세하다' }, { w: 'pledge', d: '서약하다' }],
      ant: [{ w: 'break', d: '(약속을) 어기다 — 약속을 끊어 버림' }],
      rel: [{ w: 'promising', d: '가망 있는' }, { w: 'break a promise', d: '약속을 어기다' }],
      col: [{ p: 'keep a promise', ko: '약속을 지키다', d: '' }, { p: 'break a promise', ko: '약속을 어기다', d: '' }, { p: 'promise to', ko: '~하겠다고 약속하다', d: '' }]
    },
    spectrum: { points: [{ w: 'plan', ko: '계획', d: '해 볼 작정' }, { w: 'promise', ko: '약속', d: '반드시 지키겠다고 못 박음' }, { w: 'vow', ko: '맹세', d: '목숨 걸고 굳게 다짐' }], idx: 1 },
    quiz: {
      image: { q: '종이에 “PROMISE”라고 쓰고 빨간 도장과 리본으로 굳게 봉인했다. 핵심 단어는?', c: ['promise', 'predict', 'explain', 'observe'], a: 0, why: '말을 굳게 못 박아 걸어 둔 핵심 이미지가 promise예요.' },
      context: { q: 'He always keeps his ___. He never breaks it.', c: ['promise', 'compare', 'observe', 'ignore'], a: 0, why: 'keep a promise = 약속을 지키다.' },
      colloc: { q: '약속을 지키다: ___ a promise', c: ['keep', 'make', 'take', 'hold'], a: 0, why: 'keep a promise = 약속을 지키다. make a promise는 “약속하다(새로 하다)”.' }
    }
  },
  {
    id: 'forgive', word: 'forgive', pos: '동사', ipa: '/fərˈɡɪv/', cat: 'relation', level: '중2',
    coreTitle: '붙잡던 원망을 놓아 줌',
    coreDesc: '손에 붙잡고 있던 검은 원망 풍선을 놓아 하늘로 보내듯, 미워하는 마음을 내려놓는 장면.',
    meanings: [
      { ko: '용서하다', why: '붙잡던 원망을 놓아 주는 핵심 느낌.', ex: 'She forgave her friend for being late.', exKo: '그녀는 늦은 친구를 용서했다.' },
      { ko: '(빚을) 탕감해 주다', why: '갚아야 할 것을 못 갚아도 괜찮다고 놓아 주는 느낌.', ex: 'The bank forgave part of the loan.', exKo: '은행은 대출금의 일부를 탕감해 주었다.' }
    ],
    parts: [{ k: '접두사', t: 'for-', m: '완전히 (~없애)' }, { k: '어근', t: 'give', m: '주다 (고대 영어 giefan)' }],
    originNote: '고대 영어 forgiefan “주다, 내주다, (빚을) 없애 주다”에서 온 말. for- “완전히” + giefan “주다” — ‘마음에 걸린 것을 완전히 내어 주는’ 그림이에요.',
    network: {
      syn: [{ w: 'excuse', d: '봐주다·용서하다' }, { w: 'pardon', d: '용서하다' }, { w: 'let go', d: '놓아주다' }],
      ant: [{ w: 'blame', d: '탓하다' }, { w: 'punish', d: '벌하다' }],
      rel: [{ w: 'forgiveness', d: '용서' }, { w: 'forgiving', d: '용서하는·너그러운' }],
      col: [{ p: 'forgive someone for', ko: '~를 용서하다', d: '' }, { p: 'forgive and forget', ko: '용서하고 잊다', d: '' }, { p: 'ask for forgiveness', ko: '용서를 구하다', d: '' }]
    },
    spectrum: { points: [{ w: 'excuse', ko: '봐주다', d: '이번 한 번은 괜찮다고 넘김' }, { w: 'forgive', ko: '용서하다', d: '원망을 놓아 줌' }, { w: 'pardon', ko: '사면하다', d: '죄까지 없애 줌' }], idx: 1 },
    quiz: {
      image: { q: '손에 붙잡았던 검은 풍선을 놓아 하늘로 보내고, 찢어졌던 하트에 붕대를 감았다. 핵심 단어는?', c: ['forgive', 'argue', 'ignore', 'compare'], a: 0, why: '붙잡던 원망을 놓아 주는 핵심 이미지가 forgive예요.' },
      context: { q: 'It is not always easy to ___ someone who hurt you.', c: ['forgive', 'predict', 'explain', 'shrink'], a: 0, why: '용서하다 = forgive.' },
      colloc: { q: '용서를 구하다: ask for ___', c: ['forgiveness', 'forgive', 'forgiving', 'forgiven'], a: 0, why: '전치사 for 뒤에는 명사 forgiveness가 와요.' }
    }
  }
]);
