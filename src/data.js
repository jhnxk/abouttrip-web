// 샘플 데이터. 나중에 백엔드(Express + SQLite)를 붙이면
// 이 파일 대신 fetch('/api/routes') 같은 API 응답을 쓰면 됩니다.

export const CATEGORY = {
  맛집: { color: '#B23A0A', short: '맛' },
  카페: { color: '#7A5230', short: '카' },
  관광지: { color: '#0B6E6E', short: '관' },
  숙소: { color: '#3B4A9A', short: '숙' },
};

// 장소 이름 → 구글 지도 좌표(위도 lat, 경도 lng).
// 대략적인 위치라서, 정확히 맞추려면 구글 지도에서 장소를 우클릭 → 좌표를 복사해 바꿔주세요.
// (x, y 는 구글 지도 키가 없을 때 보여주는 그림 지도용 위치 0~100%)
export const COORDS = {
  // 용인 명수당 코스 (aboutTrip 인스타그램 게시물)
  '한국외대 글로벌캠퍼스 명수당': { lat: 37.3390, lng: 127.2701 },
  '엄마손칼국수 엄칼': { lat: 37.3359, lng: 127.2515 },
  '로텐토르테': { lat: 37.3353, lng: 127.2556 },
  '올댓Allthat 생크림카스테라': { lat: 37.3366, lng: 127.2502 },
  // 용인 에버랜드 (경기 용인시 처인구 포곡읍 에버랜드로 199) — 파크 안 위치는 대략값
  '먼작귀 굿즈샵 & 포토존': { lat: 37.2919, lng: 127.2016 },
  '아메리칸 어드벤처': { lat: 37.2946, lng: 127.1992 },
  '버거카페 아메리카': { lat: 37.2951, lng: 127.1986 },
  '판다월드 & 사파리월드': { lat: 37.2934, lng: 127.2074 },
  '티익스프레스': { lat: 37.2984, lng: 127.2061 },
  '로얄 쥬빌리 캐로셀': { lat: 37.2955, lng: 127.2031 },
  '홀랜드 빌리지': { lat: 37.2961, lng: 127.2042 },
  '포시즌스 가든': { lat: 37.2963, lng: 127.2027 },
  '스카이크루즈 · 정문': { lat: 37.2925, lng: 127.2021 },
  // 용인 겨울 데이트 (대략값 — Plus Code로 정확히 바꿔주세요)
  '문아트그라운드 뮤지엄': { lat: 37.3335, lng: 127.2400 },
  '보정동 카페거리': { lat: 37.3211, lng: 127.1101 },
  '백남준아트센터': { lat: 37.2687, lng: 127.1104 },
  '로만바스': { lat: 37.2555, lng: 127.2240 },
  '고기리 막국수': { lat: 37.3378, lng: 127.0620 },
  '용인중앙시장 순대골목': { lat: 37.2348, lng: 127.2070 },
  '어 로프 슬라이스 피스': { lat: 37.2470, lng: 127.2150 },
  '칼리오페': { lat: 37.2392, lng: 127.1955 },
  // 부산
  '해운대 해수욕장': { lat: 35.1587, lng: 129.1604 },
  '해리단길 브런치 카페': { lat: 35.1650, lng: 129.1585 },
  '해리단길 카페': { lat: 35.1650, lng: 129.1585 },
  '동백섬 누리마루': { lat: 35.1530, lng: 129.1527 },
  '동백섬': { lat: 35.1530, lng: 129.1527 },
  '광안리 해변': { lat: 35.1532, lng: 129.1187 },
  '민락동 횟집 골목': { lat: 35.1555, lng: 129.1330 },
  '민락동 횟집': { lat: 35.1555, lng: 129.1330 },
  '민락 루프탑 카페': { lat: 35.1565, lng: 129.1310 },
  '수영 돼지국밥': { lat: 35.1660, lng: 129.1150 },
  '광안 오션 스테이': { lat: 35.1545, lng: 129.1170 },
  '해동용궁사': { lat: 35.1883, lng: 129.2233 },
  '흰여울문화마을': { lat: 35.0780, lng: 129.0450 },
  // 서울
  '성수 대림창고': { lat: 37.5418, lng: 127.0565 },
  '연무장길 소품샵': { lat: 37.5425, lng: 127.0575 },
  '성수 베이커리': { lat: 37.5440, lng: 127.0560 },
  '서울숲': { lat: 37.5444, lng: 127.0374 },
  '서울숲 카페': { lat: 37.5435, lng: 127.0410 },
  '뚝섬 한강공원': { lat: 37.5292, lng: 127.0699 },
  '광장시장': { lat: 37.5701, lng: 126.9996 },
  '익선동 한옥거리': { lat: 37.5743, lng: 126.9898 },
  '종로 칼국수': { lat: 37.5710, lng: 126.9920 },
  '청계천': { lat: 37.5693, lng: 126.9784 },
  // 제주
  '함덕해변': { lat: 33.5434, lng: 126.6697 },
  '월정리 카페거리': { lat: 33.5563, lng: 126.7959 },
  '세화 해변': { lat: 33.5254, lng: 126.8597 },
  '성산일출봉': { lat: 33.4590, lng: 126.9424 },
  '섭지코지': { lat: 33.4240, lng: 126.9306 },
  '새별오름': { lat: 33.3660, lng: 126.3570 },
  '협재해변': { lat: 33.3940, lng: 126.2390 },
  '애월 카페거리': { lat: 33.4630, lng: 126.3100 },
  '곽지해변': { lat: 33.4500, lng: 126.3050 },
  // 강원
  '양양 서피비치': { lat: 38.0300, lng: 128.7140 },
  '양양 물회집': { lat: 38.0750, lng: 128.6280 },
  '강릉 안목해변 카페': { lat: 37.7720, lng: 128.9480 },
  '경포대': { lat: 37.7955, lng: 128.8968 },
  // 오사카
  '구로몬 시장': { lat: 34.6655, lng: 135.5065 },
  '도톤보리': { lat: 34.6687, lng: 135.5013 },
  '신세카이': { lat: 34.6525, lng: 135.5063 },
  '오사카성': { lat: 34.6873, lng: 135.5262 },
  '우메다 라멘 골목': { lat: 34.7025, lng: 135.4959 },
};

const withCoords = (pl) => ({ ...(COORDS[pl.name] || {}), ...pl });
const p = (name, cat, x, y, tone, extra = {}) => withCoords({ id: name, name, cat, x, y, tone, ...extra });

export const ROUTES = [
  {
    id: 'yongin-myungsudang', kind: '루트', region: '경기', title: '용인 명수당 단풍 데이트 코스',
    author: '@abouttrip26', initial: 'A', authorTone: '#D6E7CF', creator: true, official: true,
    likes: 3600, saves: '2.5천', tone: '#E9C9A3', photo: '명수당 단풍',
    images: ['images/myungsudang-1.jpg', 'images/myungsudang-2.jpg', 'images/myungsudang-3.jpg'],
    days: '반나절', move: '도보', visited: '2026년 11월 · aboutTrip 인스타그램 게시물',
    desc: '애버랜드에서 20분 거리, 용인에서 만날 수 있는 한국의 캐나다. 지금 아니면 못 보는 명수당 단풍을 보고, 근처 칼국수와 디저트까지 이어지는 데이트 코스예요. 한국외대 글로벌캠퍼스 교내 주차 예약 안내는 인스타그램 프로필 링크를 확인해주세요.',
    tags: ['용인여행', '명수당', '단풍', '데이트코스', '한국의캐나다'],
    places: [
      p('한국외대 글로벌캠퍼스 명수당', '관광지', 22, 62, '#E9C9A3', { short: '명수당', stay: '1시간', memo: '경기 용인시 처인구 모현읍 왕산리 명수당 · 호수와 단풍이 어우러진 \'한국의 캐나다\'', addr: '경기 용인시 처인구 모현읍 왕산리 명수당' }),
      p('엄마손칼국수 엄칼', '맛집', 48, 34, '#F1D4C8', { short: '엄마손칼국수', stay: '1시간', memo: '들깨 칼국수부터 야채전까지 따뜻하게 즐길 수 있는 곳', addr: '경기 용인시 처인구 모현읍 왕산리 794-10' }),
      p('로텐토르테', '카페', 66, 50, '#EADFCB', { stay: '40분', memo: '갓 구운 수제 케이크를 즐길 수 있는 곳 (12월 12일부터 영업 종료 예정)', addr: '경기 용인시 처인구 모현읍 왕산리 490' }),
      p('올댓Allthat 생크림카스테라', '카페', 82, 28, '#F4DCD1', { short: '올댓 카스테라', stay: '30분', memo: '생크림 카스테라와 아이스크림 브륄레가 대표 메뉴인 베이커리', addr: '경기 용인시 처인구 모현읍 왕산리 794-2' }),
    ],
  },
  {
    id: 'everland-holiday-wish', kind: '루트', region: '경기', title: '에버랜드 먼작귀 홀리데이 위시 하루 코스',
    author: '@abouttrip26', initial: 'A', authorTone: '#D6E7CF', creator: true, official: true,
    likes: 1800, saves: '990', tone: '#D9C6E8', photo: '에버랜드 홀리데이 위시',
    images: ['images/everland-1.jpg', 'images/everland-2.jpg', 'images/everland-3.jpg', 'images/everland-4.jpg'],
    days: '하루', move: '도보', visited: '2026년 12월 · aboutTrip 인스타그램 게시물',
    desc: '12/19 개막! 에버랜드 겨울 축제 \'홀리데이 위시\'(2026.12.19~2027.3.24)에 먼작귀가 온다. 캐리비안 베이에서도 \'윈터 스파 캐비\'(2026.12.3~2027.3.1)를 진행해요. 낮에는 어트랙션과 실내 코스, 밤에는 조명과 불꽃놀이까지 즐기는 에버랜드 하루 코스예요.',
    tags: ['에버랜드', '먼작귀', '홀리데이위시', '겨울축제', '용인여행'],
    places: [
      p('먼작귀 굿즈샵 & 포토존', '관광지', 18, 72, '#E7DDF2', { short: '먼작귀 굿즈샵', stay: '40분', memo: '[낮] 홀리데이 위시 먼작귀 굿즈샵과 포토존', addr: '경기 용인시 처인구 포곡읍 에버랜드로 199' }),
      p('아메리칸 어드벤처', '관광지', 12, 46, '#F1D4C8', { stay: '1시간 30분', memo: '[낮] 대기 짧은 오전에는 무조건 스릴 어트랙션!', addr: '에버랜드 아메리칸 어드벤처' }),
      p('버거카페 아메리카', '맛집', 8, 40, '#F4DCD1', { stay: '1시간', memo: '[낮] 점심 · 아메리칸 어드벤처 안', addr: '에버랜드 아메리칸 어드벤처' }),
      p('판다월드 & 사파리월드', '관광지', 86, 62, '#CFE2C8', { stay: '1시간 30분', memo: '[낮] 추위를 피해 실내 판다월드 & 난방 와일드 트램 사파리로', addr: '에버랜드 주토피아' }),
      p('티익스프레스', '관광지', 74, 14, '#C9DCEB', { stay: '1시간', memo: '[낮] 에버랜드 필수 코스! 하지만 겨울에는 꼭 운영 여부 확인하기', addr: '에버랜드 유러피언 어드벤처' }),
      p('로얄 쥬빌리 캐로셀', '관광지', 46, 40, '#F1E3CF', { stay: '30분', image: 'images/place-carousel.jpg', memo: '[밤] 조명이 켜지는 오후 5시 전후! 회전목마 앞에서 인생샷', addr: '에버랜드' }),
      p('홀랜드 빌리지', '맛집', 58, 32, '#EADFCB', { stay: '1시간', memo: '[밤] 포시즌스 가든 바로 옆에서 바비큐 플래터·치킨·맥주로 저녁', addr: '에버랜드' }),
      p('포시즌스 가든', '관광지', 50, 26, '#D9DDF0', { stay: '1시간', memo: '[밤] 매직 인 더 스카이 · 크리스마스 트리와 불꽃놀이 감상', addr: '에버랜드' }),
      p('스카이크루즈 · 정문', '관광지', 28, 78, '#D5E3EC', { stay: '20분', memo: '[밤] 스카이크루즈 상행 타고 정문 퇴장!', addr: '에버랜드' }),
    ],
  },
  {
    id: 'yongin-winter-date', kind: '루트', region: '경기', title: '용인 겨울 데이트 코스',
    author: '@abouttrip26', initial: 'A', authorTone: '#D6E7CF', creator: true, official: true,
    likes: 1600, saves: '970', tone: '#3B3F2A', photo: '용인 겨울 데이트',
    images: ['images/yongin-winter-1.jpg', 'images/yongin-winter-2.jpg', 'images/yongin-winter-3.jpg'],
    days: '하루', move: '자동차', visited: '2026년 12월 · aboutTrip 인스타그램 게시물',
    desc: '에버랜드 근처 용인, 겨울 데이트 이렇게만 다녀오세요! 실내 전시와 크리스마스 조명 거리, 뜨끈한 찜질방까지 추운 날에도 즐길 수 있는 겨울 놀거리와 카페 & 맛집을 모았어요.',
    tags: ['용인여행', '겨울데이트', '실내데이트', '용인맛집', '용인카페'],
    places: [
      p('문아트그라운드 뮤지엄', '관광지', 70, 18, '#3B3F2A', { stay: '1시간 30분', image: 'images/place-moonart.jpg', memo: '다양한 공간과 전시를 즐길 수 있는 곳', addr: '용인시 처인구 모현읍 문형동림로101번길 37' }),
      p('보정동 카페거리', '카페', 22, 30, '#2E2A3B', { stay: '1시간', image: 'images/place-bojeong.jpg', memo: '해 질 녘 크리스마스 조명이 켜지면 유럽 골목처럼 변하는 곳', addr: '용인시 기흥구 보정동' }),
      p('백남준아트센터', '관광지', 24, 62, '#2A1E1E', { stay: '1시간 30분', image: 'images/place-paiknamjune.jpg', memo: '〈별, 괘〉 전시중!', addr: '용인시 기흥구 백남준로 10' }),
      p('로만바스', '관광지', 76, 58, '#6B5B4E', { stay: '2시간', image: 'images/place-romanbath.jpg', memo: '추운 겨울에는 뜨끈한 찜질방으로', addr: '용인시 처인구 지삼로 470-3' }),
      p('고기리 막국수', '맛집', 8, 26, '#B8A48C', { stay: '1시간', image: 'images/place-gogiri.jpg', memo: '웨이팅해서라도 먹는 들기름 막국수 원조', addr: '용인시 수지구 이종무로 593-4' }),
      p('용인중앙시장 순대골목', '맛집', 66, 82, '#C9B9A6', { stay: '1시간', image: 'images/place-sundae.jpg', memo: '단돈 만 원으로 뜨끈한 순대국밥 한 그릇', addr: '용인시 처인구 김량장동 133-37' }),
      p('어 로프 슬라이스 피스', '카페', 80, 72, '#C8B8A6', { stay: '1시간', image: 'images/place-loafslice.jpg', memo: '놀이공원 컨셉의 초대형 빵집', addr: '용인시 처인구 백령로 47' }),
      p('칼리오페', '카페', 60, 74, '#D8C3B8', { stay: '1시간', image: 'images/place-calliope.jpg', memo: '그리스 신전에 들어온 듯한 초대형 카페', addr: '용인시 처인구 역북동 89-29' }),
    ],
  },
  {
    id: 'busan-sea', kind: '루트', region: '부산', title: '부산 1박 2일 바다 코스',
    author: '@바다보러가자', initial: '바', authorTone: '#CBE0E8', creator: true,
    likes: 3200, saves: '2.1천', tone: '#BFD9E2', photo: '광안리 야경',
    days: '1박 2일', move: '도보·버스', visited: '2026년 10월 방문 · 3일 전 작성',
    desc: '해운대에서 시작해서 광안리 야경으로 마무리하는 코스예요. 첫날은 해운대 주변을 걸어서, 둘째 날은 민락·기장 쪽으로 이동했어요. 동백섬 산책로는 아침에 가면 한적해서 좋아요!',
    tags: ['부산여행', '1박2일', '바다', '야경', '해운대맛집'],
    places: [
      p('해운대 해수욕장', '관광지', 18, 26, '#BFD9E2', { day: 1, stay: '1시간', memo: '아침 산책 추천. 해변 따라 동백섬까지 이어져요.' }),
      p('해리단길 브런치 카페', '카페', 34, 50, '#E8D9C7', { day: 1, stay: '1시간', memo: '옛 해운대역 뒤 골목. 창가 자리가 예뻐요.' }),
      p('동백섬 누리마루', '관광지', 54, 36, '#CFE2C8', { day: 1, stay: '40분', memo: '산책로 한 바퀴 30분. 광안대교 뷰 포인트.' }),
      p('광안리 해변', '관광지', 68, 62, '#C9DCEB', { day: 1, stay: '저녁 · 야경', memo: '해 지고 나서 광안대교 조명 꼭 보세요.' }),
      p('민락동 횟집 골목', '맛집', 80, 46, '#F1D4C8', { day: 2, stay: '점심 1시간 30분', memo: '모둠회 추천. 2층 오션뷰 자리 있어요.' }),
      p('해동용궁사', '관광지', 88, 74, '#E4DCCF', { day: 2, stay: '1시간', memo: '바다 위 절. 주말엔 이른 시간 방문 추천.' }),
    ],
  },
  {
    id: 'seongsu-cafe', kind: '루트', region: '서울', title: '성수동 카페 & 소품샵 반나절',
    author: '@서울산책러', initial: '산', authorTone: '#EADFCB', creator: true,
    likes: 1900, saves: '1.4천', tone: '#E8D9C7', photo: '성수 카페 골목', days: '반나절', move: '도보',
    visited: '2026년 9월 방문', desc: '성수역에서 시작해 서울숲까지 걸으며 들르는 카페와 소품샵 코스예요.',
    tags: ['서울', '성수', '카페투어'],
    places: [
      p('성수 대림창고', '카페', 22, 30, '#E8D9C7', { stay: '1시간', memo: '공장 개조 카페' }),
      p('연무장길 소품샵', '관광지', 40, 48, '#EADFCB', { stay: '40분', memo: '편집숍이 몰려 있어요' }),
      p('성수 베이커리', '카페', 58, 36, '#F1E3CF', { stay: '30분', memo: '소금빵 추천' }),
      p('서울숲', '관광지', 76, 62, '#CFE2C8', { stay: '1시간', memo: '산책 마무리' }),
      p('뚝섬 한강공원', '관광지', 86, 80, '#C9DCEB', { stay: '노을', memo: '해 질 녘 추천' }),
    ],
  },
  {
    id: 'jeju-east', kind: '루트', region: '제주', title: '제주 동쪽 감성 드라이브',
    author: '@귤밭여행', initial: '귤', authorTone: '#D6E7CF', creator: true,
    likes: 1500, saves: '980', tone: '#CFE2C8', photo: '성산일출봉', days: '1일', move: '자동차',
    visited: '2026년 10월 방문', desc: '함덕에서 출발해 섭지코지까지 동쪽 해안도로를 따라가는 드라이브 코스예요.',
    tags: ['제주', '드라이브', '바다'],
    places: [
      p('함덕해변', '관광지', 14, 30, '#C9DCEB', { stay: '40분', memo: '에메랄드빛 바다' }),
      p('월정리 카페거리', '카페', 32, 24, '#E8D9C7', { stay: '1시간', memo: '오션뷰 카페' }),
      p('세화 해변', '관광지', 50, 34, '#BFD9E2', { stay: '30분', memo: '조용한 해변' }),
      p('성산일출봉', '관광지', 72, 46, '#CFE2C8', { stay: '1시간 30분', memo: '이른 아침 추천' }),
      p('섭지코지', '관광지', 84, 66, '#D6E7CF', { stay: '1시간', memo: '산책로 한 바퀴' }),
    ],
  },
  {
    id: 'gangwon-surf', kind: '루트', region: '강원', title: '강릉·양양 서핑과 바다 맛집',
    author: '@파도타기', initial: '파', authorTone: '#C9DCEB', likes: 990, saves: '760', tone: '#C9DCEB', photo: '양양 해변',
    days: '1박 2일', move: '자동차', visited: '2026년 8월 방문', desc: '서핑 강습과 바다 맛집을 묶은 코스예요.',
    tags: ['강원', '서핑', '양양'],
    places: [
      p('양양 서피비치', '관광지', 30, 24, '#C9DCEB', { stay: '3시간', memo: '서핑 강습' }),
      p('양양 물회집', '맛집', 46, 44, '#F1D4C8', { stay: '1시간', memo: '시원한 물회' }),
      p('강릉 안목해변 카페', '카페', 64, 60, '#E8D9C7', { stay: '1시간', memo: '커피거리' }),
      p('경포대', '관광지', 80, 76, '#CFE2C8', { stay: '40분', memo: '호수 산책' }),
    ],
  },
  {
    id: 'osaka-food', kind: '루트', region: '오사카', title: '오사카 2박 3일 먹방 루트',
    author: '@먹고또먹고', initial: '먹', authorTone: '#F4DCD1', creator: true,
    likes: 2400, saves: '1.8천', tone: '#F1D4C8', photo: '도톤보리', days: '2박 3일', move: '지하철',
    visited: '2026년 7월 방문', desc: '현지인이 줄 서는 맛집 위주로 정리한 오사카 먹방 루트예요.',
    tags: ['오사카', '먹방', '해외여행'],
    places: [
      p('구로몬 시장', '맛집', 20, 30, '#F4DCD1', { day: 1, stay: '1시간', memo: '아침 먹방' }),
      p('도톤보리', '관광지', 40, 46, '#F1D4C8', { day: 1, stay: '2시간', memo: '타코야키 필수' }),
      p('신세카이', '맛집', 56, 64, '#EADFCB', { day: 2, stay: '1시간', memo: '쿠시카츠' }),
      p('오사카성', '관광지', 72, 30, '#CFE2C8', { day: 2, stay: '1시간 30분', memo: '천수각 전망' }),
      p('우메다 라멘 골목', '맛집', 84, 18, '#F1E3CF', { day: 3, stay: '1시간', memo: '마지막 날 저녁' }),
    ],
  },
  {
    id: 'jongno-old', kind: '루트', region: '서울', title: '종로 노포 맛집 한 바퀴',
    author: '@골목미식가', initial: '골', authorTone: '#E4DCCF', likes: 910, saves: '640', tone: '#E4DCCF', photo: '익선동 골목',
    days: '하루', move: '도보', visited: '2026년 6월 방문', desc: '오래된 맛집 위주로 걷는 종로 코스예요.',
    tags: ['서울', '노포', '맛집'],
    places: [
      p('광장시장', '맛집', 24, 40, '#F1D4C8', { stay: '1시간', memo: '빈대떡' }),
      p('익선동 한옥거리', '관광지', 44, 28, '#E4DCCF', { stay: '1시간', memo: '골목 산책' }),
      p('종로 칼국수', '맛집', 62, 50, '#F4DCD1', { stay: '40분', memo: '오래된 노포' }),
      p('청계천', '관광지', 80, 66, '#C9DCEB', { stay: '30분', memo: '저녁 산책' }),
    ],
  },
  {
    id: 'seongsu-rain', kind: '게시물', region: '서울', title: '성수동 비 오는 날 가기 좋은 카페 3곳',
    author: '@서울산책러', initial: '산', authorTone: '#EADFCB', likes: 842, saves: '410', tone: '#E8D9C7', photo: '성수 카페',
    days: '반나절', move: '도보', visited: '2026년 10월 방문', desc: '비 오는 날 창밖 보기 좋은 카페만 골랐어요.', tags: ['서울', '카페'],
    places: [p('성수 대림창고', '카페', 30, 40, '#E8D9C7', { stay: '1시간' }), p('성수 베이커리', '카페', 54, 52, '#F1E3CF', { stay: '40분' }), p('서울숲 카페', '카페', 74, 34, '#EADFCB', { stay: '1시간' })],
  },
  {
    id: 'yangyang-sunset', kind: '게시물', region: '강원', title: '양양 서피비치 일몰, 이 시간에 가세요',
    author: '@파도타기', initial: '파', authorTone: '#C9DCEB', likes: 620, saves: '305', tone: '#C9DCEB', photo: '서피비치',
    days: '당일', move: '자동차', visited: '2026년 9월 방문', desc: '일몰은 오후 6시쯤이 가장 예뻤어요.', tags: ['강원', '일몰'],
    places: [p('양양 서피비치', '관광지', 40, 40, '#C9DCEB', { stay: '2시간' }), p('양양 물회집', '맛집', 64, 58, '#F1D4C8', { stay: '1시간' })],
  },
  {
    id: 'huinnyeoul', kind: '게시물', region: '부산', title: '흰여울문화마을 골목 산책 기록',
    author: '@느린여행자', initial: '느', authorTone: '#D5E3EC', likes: 388, saves: '122', tone: '#D5E3EC', photo: '흰여울마을',
    days: '반나절', move: '버스', visited: '2026년 10월 방문', desc: '바다를 끼고 걷는 골목 산책.', tags: ['부산', '산책'],
    places: [p('흰여울문화마을', '관광지', 46, 46, '#D5E3EC', { stay: '1시간 30분' })],
  },
  {
    id: 'jeju-west', kind: '루트', region: '제주', title: '제주 서쪽 오름 & 바다 하루 코스',
    author: '@오름러버', initial: '오', authorTone: '#D9E6CF', likes: 770, saves: '512', tone: '#D9E6CF', photo: '새별오름',
    days: '1일', move: '자동차', visited: '2026년 10월 방문', desc: '오름 하나, 바다 둘, 카페 하나.', tags: ['제주', '오름'],
    places: [p('새별오름', '관광지', 24, 30, '#D9E6CF', { stay: '1시간' }), p('협재해변', '관광지', 46, 56, '#C9DCEB', { stay: '1시간' }), p('애월 카페거리', '카페', 66, 40, '#E8D9C7', { stay: '1시간' }), p('곽지해변', '관광지', 82, 64, '#BFD9E2', { stay: '노을' })],
  },
  {
    id: 'kuromon', kind: '게시물', region: '오사카', title: '구로몬 시장 아침 먹방 후기',
    author: '@먹고또먹고', initial: '먹', authorTone: '#F4DCD1', likes: 1100, saves: '430', tone: '#F4DCD1', photo: '구로몬 시장',
    days: '오전', move: '도보', visited: '2026년 7월 방문', desc: '아침 9시 전에 가면 덜 붐벼요.', tags: ['오사카', '시장'],
    places: [p('구로몬 시장', '맛집', 40, 44, '#F4DCD1', { stay: '1시간' }), p('도톤보리', '관광지', 64, 60, '#F1D4C8', { stay: '1시간' })],
  },
];

export const getRoute = (id) => ROUTES.find((r) => r.id === id);

export const CREATORS = [
  { initial: 'A', name: '@abouttrip26', tag: 'aboutTrip 공식', course: '용인 명수당 단풍 데이트 코스', tone: '#D6E7CF', routeId: 'yongin-myungsudang', image: 'images/myungsudang-1.jpg' },
  { initial: 'A', name: '@abouttrip26', tag: 'aboutTrip 공식', course: '에버랜드 먼작귀 홀리데이 위시 코스', tone: '#D9C6E8', routeId: 'everland-holiday-wish', image: 'images/everland-1.jpg' },
  { initial: 'A', name: '@abouttrip26', tag: 'aboutTrip 공식', course: '용인 겨울 데이트 코스', tone: '#3B3F2A', routeId: 'yongin-winter-date', image: 'images/yongin-winter-1.jpg' },
  { initial: '바', name: '@바다보러가자', tag: '바다·해변 여행', course: '부산 해안선 따라 1박 2일', tone: '#CBE0E8', routeId: 'busan-sea' },
  { initial: '먹', name: '@먹고또먹고', tag: '맛집 크리에이터', course: '오사카 현지인 맛집 9곳', tone: '#F4DCD1', routeId: 'osaka-food' },
  { initial: '귤', name: '@귤밭여행', tag: '제주 감성 여행', course: '제주 동쪽 숨은 카페 코스', tone: '#D6E7CF', routeId: 'jeju-east' },
  { initial: '산', name: '@서울산책러', tag: '도심 산책', course: '서울 한옥 골목 걷기', tone: '#EADFCB', routeId: 'seongsu-cafe' },
];

export const STEPS = [
  { n: 1, title: '루트 발견', desc: '크리에이터와 여행자가 공유한 여행 콘텐츠를 탐색해요' },
  { n: 2, title: '루트 선택', desc: '마음에 드는 코스를 원클릭으로 내 여행에 담아요' },
  { n: 3, title: '지도 확인', desc: '맛집·카페·관광지의 위치와 방문 순서를 지도에서 봐요' },
  { n: 4, title: '루트 수정', desc: '장소를 추가·삭제하고 순서를 자유롭게 바꿔요' },
  { n: 5, title: '여행 시작', desc: '선택한 루트를 따라 이동하고, 상황에 맞게 경로를 바꿔요' },
];

// 지도 화면에서 고를 수 있는 지역
export const MAP_AREAS = [
  { id: 'busan', label: '부산 해운대·광안리' },
  { id: 'yongin', label: '용인 명수당 일대' },
  { id: 'everland', label: '용인 에버랜드' },
  { id: 'yongin-winter', label: '용인 겨울 데이트' },
  { id: 'seongsu', label: '서울 성수·서울숲' },
  { id: 'jongno', label: '서울 종로·익선동' },
  { id: 'gangwon', label: '강원 강릉·양양' },
  { id: 'jeju-east', label: '제주 동쪽' },
  { id: 'jeju-west', label: '제주 서쪽' },
  { id: 'osaka', label: '일본 오사카' },
];

// 지도 화면 장소 (area = 위 지역 id)
export const MAP_PLACES = [
  { id: 'myungsudang', area: 'yongin', name: '한국외대 글로벌캠퍼스 명수당', cat: '관광지', x: 22, y: 62, addr: '용인시 처인구 모현읍 왕산리', hours: '상시 개방 · 교내 주차 사전 예약', quote: '지금 아니면 못 보는 한국의 캐나다', posts: 1, routes: 1, tone: '#E9C9A3', image: 'images/myungsudang-2.jpg', routeId: 'yongin-myungsudang' },
  { id: 'eomkal', area: 'yongin', name: '엄마손칼국수 엄칼', cat: '맛집', x: 48, y: 34, addr: '용인시 처인구 모현읍 왕산리 794-10', hours: '영업시간 확인 필요', quote: '들깨 칼국수부터 야채전까지 따뜻하게', posts: 1, routes: 1, tone: '#F1D4C8', routeId: 'yongin-myungsudang' },
  { id: 'rotentorte', area: 'yongin', name: '로텐토르테', cat: '카페', x: 66, y: 50, addr: '용인시 처인구 모현읍 왕산리 490', hours: '12월 12일부터 영업 종료 예정', quote: '갓 구운 수제 케이크', posts: 1, routes: 1, tone: '#EADFCB', routeId: 'yongin-myungsudang' },
  { id: 'allthat', area: 'yongin', name: '올댓Allthat 생크림카스테라', cat: '카페', x: 82, y: 28, addr: '용인시 처인구 모현읍 왕산리 794-2', hours: '영업시간 확인 필요', quote: '생크림 카스테라와 아이스크림 브륄레', posts: 1, routes: 1, tone: '#F4DCD1', routeId: 'yongin-myungsudang' },
  { id: 'ev-goods', area: 'everland', name: '먼작귀 굿즈샵 & 포토존', cat: '관광지', x: 18, y: 72, addr: '에버랜드 (처인구 포곡읍 에버랜드로 199)', hours: '운영 시간 확인 필요', quote: '홀리데이 위시 먼작귀 굿즈샵과 포토존', posts: 1, routes: 1, tone: '#E7DDF2', routeId: 'everland-holiday-wish' },
  { id: 'ev-american', area: 'everland', name: '아메리칸 어드벤처', cat: '관광지', x: 12, y: 46, addr: '에버랜드 (처인구 포곡읍 에버랜드로 199)', hours: '운영 시간 확인 필요', quote: '대기 짧은 오전에는 무조건 스릴 어트랙션!', posts: 1, routes: 1, tone: '#F1D4C8', routeId: 'everland-holiday-wish' },
  { id: 'ev-burger', area: 'everland', name: '버거카페 아메리카', cat: '맛집', x: 8, y: 40, addr: '에버랜드 (처인구 포곡읍 에버랜드로 199)', hours: '운영 시간 확인 필요', quote: '아메리칸 어드벤처에서 점심', posts: 1, routes: 1, tone: '#F4DCD1', routeId: 'everland-holiday-wish' },
  { id: 'ev-zootopia', area: 'everland', name: '판다월드 & 사파리월드', cat: '관광지', x: 86, y: 62, addr: '에버랜드 (처인구 포곡읍 에버랜드로 199)', hours: '운영 시간 확인 필요', quote: '실내 판다월드 & 난방 와일드 트램 사파리', posts: 1, routes: 1, tone: '#CFE2C8', routeId: 'everland-holiday-wish' },
  { id: 'ev-texpress', area: 'everland', name: '티익스프레스', cat: '관광지', x: 74, y: 14, addr: '에버랜드 (처인구 포곡읍 에버랜드로 199)', hours: '운영 시간 확인 필요', quote: '겨울에는 꼭 운영 여부 확인하기', posts: 1, routes: 1, tone: '#C9DCEB', routeId: 'everland-holiday-wish' },
  { id: 'ev-carousel', area: 'everland', name: '로얄 쥬빌리 캐로셀', cat: '관광지', x: 46, y: 40, addr: '에버랜드 (처인구 포곡읍 에버랜드로 199)', hours: '운영 시간 확인 필요', quote: '조명이 켜지는 오후 5시 전후 인생샷', posts: 1, routes: 1, tone: '#F1E3CF', image: 'images/place-carousel.jpg', routeId: 'everland-holiday-wish' },
  { id: 'ev-holland', area: 'everland', name: '홀랜드 빌리지', cat: '맛집', x: 58, y: 32, addr: '에버랜드 (처인구 포곡읍 에버랜드로 199)', hours: '운영 시간 확인 필요', quote: '바비큐 플래터·치킨·맥주로 저녁', posts: 1, routes: 1, tone: '#EADFCB', routeId: 'everland-holiday-wish' },
  { id: 'ev-fourseasons', area: 'everland', name: '포시즌스 가든', cat: '관광지', x: 50, y: 26, addr: '에버랜드 (처인구 포곡읍 에버랜드로 199)', hours: '운영 시간 확인 필요', quote: '크리스마스 트리와 불꽃놀이 감상', posts: 1, routes: 1, tone: '#D9DDF0', routeId: 'everland-holiday-wish' },
  { id: 'yw-moonart', area: 'yongin-winter', name: '문아트그라운드 뮤지엄', cat: '관광지', x: 70, y: 18, addr: '용인시 처인구 모현읍 문형동림로101번길 37', hours: '운영 시간 확인 필요', quote: '다양한 공간과 전시를 즐길 수 있는 곳', posts: 1, routes: 1, tone: '#3B3F2A', image: 'images/place-moonart.jpg', routeId: 'yongin-winter-date' },
  { id: 'yw-bojeong', area: 'yongin-winter', name: '보정동 카페거리', cat: '카페', x: 22, y: 30, addr: '용인시 기흥구 보정동', hours: '운영 시간 확인 필요', quote: '크리스마스 조명이 켜지면 유럽 골목처럼', posts: 1, routes: 1, tone: '#2E2A3B', image: 'images/place-bojeong.jpg', routeId: 'yongin-winter-date' },
  { id: 'yw-paik', area: 'yongin-winter', name: '백남준아트센터', cat: '관광지', x: 24, y: 62, addr: '용인시 기흥구 백남준로 10', hours: '운영 시간 확인 필요', quote: '〈별, 괘〉 전시중!', posts: 1, routes: 1, tone: '#2A1E1E', image: 'images/place-paiknamjune.jpg', routeId: 'yongin-winter-date' },
  { id: 'yw-romanbath', area: 'yongin-winter', name: '로만바스', cat: '관광지', x: 76, y: 58, addr: '용인시 처인구 지삼로 470-3', hours: '운영 시간 확인 필요', quote: '추운 겨울에는 뜨끈한 찜질방으로', posts: 1, routes: 1, tone: '#6B5B4E', image: 'images/place-romanbath.jpg', routeId: 'yongin-winter-date' },
  { id: 'yw-gogiri', area: 'yongin-winter', name: '고기리 막국수', cat: '맛집', x: 8, y: 26, addr: '용인시 수지구 이종무로 593-4', hours: '운영 시간 확인 필요', quote: '웨이팅해서라도 먹는 들기름 막국수 원조', posts: 1, routes: 1, tone: '#B8A48C', image: 'images/place-gogiri.jpg', routeId: 'yongin-winter-date' },
  { id: 'yw-sundae', area: 'yongin-winter', name: '용인중앙시장 순대골목', cat: '맛집', x: 66, y: 82, addr: '용인시 처인구 김량장동 133-37', hours: '운영 시간 확인 필요', quote: '단돈 만 원으로 뜨끈한 순대국밥', posts: 1, routes: 1, tone: '#C9B9A6', image: 'images/place-sundae.jpg', routeId: 'yongin-winter-date' },
  { id: 'yw-loaf', area: 'yongin-winter', name: '어 로프 슬라이스 피스', cat: '카페', x: 80, y: 72, addr: '용인시 처인구 백령로 47', hours: '운영 시간 확인 필요', quote: '놀이공원 컨셉의 초대형 빵집', posts: 1, routes: 1, tone: '#C8B8A6', image: 'images/place-loafslice.jpg', routeId: 'yongin-winter-date' },
  { id: 'yw-calliope', area: 'yongin-winter', name: '칼리오페', cat: '카페', x: 60, y: 74, addr: '용인시 처인구 역북동 89-29', hours: '운영 시간 확인 필요', quote: '그리스 신전에 들어온 듯한 초대형 카페', posts: 1, routes: 1, tone: '#D8C3B8', image: 'images/place-calliope.jpg', routeId: 'yongin-winter-date' },
  { id: 'haeundae', area: 'busan', name: '해운대 해수욕장', cat: '관광지', x: 74, y: 22, addr: '해운대구 우동', hours: '상시 개방', quote: '아침 산책하기 제일 좋은 시간은 7시!', posts: 312, routes: 88, tone: '#BFD9E2', routeId: 'busan-sea' },
  { id: 'haeridan', area: 'busan', name: '해리단길 카페', cat: '카페', x: 62, y: 14, addr: '해운대구 우동', hours: '10:00–21:00', quote: '창가 자리 브런치 강추', posts: 96, routes: 31, tone: '#E8D9C7', routeId: 'busan-sea' },
  { id: 'dongbaek', area: 'busan', name: '동백섬', cat: '관광지', x: 56, y: 40, addr: '해운대구 우동', hours: '상시 개방', quote: '광안대교 뷰 포인트 숨은 명소', posts: 140, routes: 52, tone: '#CFE2C8', routeId: 'busan-sea' },
  { id: 'gwangalli', area: 'busan', name: '광안리 해변', cat: '관광지', x: 40, y: 56, addr: '수영구 광안동', hours: '상시 개방', quote: '해 지고 나서 다리 조명 꼭 보세요', posts: 421, routes: 104, tone: '#C9DCEB', routeId: 'busan-sea' },
  { id: 'millak', area: 'busan', name: '민락동 횟집', cat: '맛집', x: 48, y: 30, addr: '수영구 민락동', hours: '11:00–23:00', quote: '2층 오션뷰 자리에서 모둠회', posts: 77, routes: 24, tone: '#F1D4C8', routeId: 'busan-sea' },
  { id: 'gukbap', area: 'busan', name: '수영 돼지국밥', cat: '맛집', x: 26, y: 34, addr: '수영구 수영동', hours: '24시간', quote: '해장으로 완벽', posts: 58, routes: 19, tone: '#F4DCD1', routeId: 'busan-sea' },
  { id: 'hotel', area: 'busan', name: '광안 오션 스테이', cat: '숙소', x: 32, y: 48, addr: '수영구 광안동', hours: '체크인 15:00', quote: '오션뷰 객실에서 야경 감상', posts: 34, routes: 12, tone: '#D9DDF0', routeId: 'huinnyeoul' },
  { id: 'rooftop', area: 'busan', name: '민락 루프탑 카페', cat: '카페', x: 52, y: 22, addr: '수영구 민락동', hours: '11:00–22:00', quote: '노을 질 때 루프탑 최고', posts: 63, routes: 17, tone: '#EADFCB', routeId: 'busan-sea' },
].map(withCoords);


// 루트·게시물에 들어 있는 장소 중 위 목록에 없는 장소를 지도에 자동으로 추가
// (루트 id → 지도 지역 id. 새 루트를 만들면 여기에 한 줄 추가하면 돼요)
const ROUTE_AREA = {
  'busan-sea': 'busan', huinnyeoul: 'busan',
  'seongsu-cafe': 'seongsu', 'seongsu-rain': 'seongsu',
  'jongno-old': 'jongno',
  'gangwon-surf': 'gangwon', 'yangyang-sunset': 'gangwon',
  'jeju-east': 'jeju-east', 'jeju-west': 'jeju-west',
  'osaka-food': 'osaka', kuromon: 'osaka',
};
ROUTES.forEach((r) => {
  const area = ROUTE_AREA[r.id];
  if (!area) return;
  r.places.forEach((pl) => {
    if (typeof pl.lat !== 'number') return; // 좌표가 없는 장소는 건너뜀
    const same = MAP_PLACES.find((m) => m.name === pl.name || (m.lat === pl.lat && m.lng === pl.lng));
    if (same) { if (same.auto && same.routeId !== r.id) { same.routes += 1; same.posts += 1; } return; }
    MAP_PLACES.push({
      id: 'auto-' + pl.name, auto: true, area, name: pl.name, cat: pl.cat, x: pl.x, y: pl.y, lat: pl.lat, lng: pl.lng,
      addr: pl.addr || MAP_AREAS.find((a) => a.id === area).label, hours: '운영 시간 확인 필요',
      quote: pl.memo || r.title, posts: 1, routes: 1, tone: pl.tone, image: pl.image, routeId: r.id,
    });
  });
});

// 내 여행 화면의 '동선 근처 추천 장소' (region = 루트의 지역과 같을 때만 보여줌)
export const SUGGESTIONS = [
  { id: '민락 루프탑 카페', region: '부산', name: '민락 루프탑 카페', cat: '카페', stay: '1시간', x: 48, y: 70, tone: '#EADFCB', why: '광안리에서 도보 8분 · 노을 명소' },
  { id: '수영 돼지국밥', region: '부산', name: '수영 돼지국밥', cat: '맛집', stay: '40분', x: 24, y: 72, tone: '#F4DCD1', why: '동선 위 · 24시간 영업' },
].map(withCoords);

export const COMMENTS = [
  { id: 1, initial: '여', name: '@여행가고싶다', when: '2시간 전', text: '해동용궁사는 대중교통으로 가셨나요? 이동 시간이 궁금해요!', likes: 12, tone: '#E4DCCF' },
  { id: 2, initial: '바', name: '@바다보러가자', when: '1시간 전', text: '버스 타고 갔어요! 내 여행으로 가져가시면 장소 사이 이동 경로도 같이 보여요.', likes: 21, tone: '#CBE0E8' },
  { id: 3, initial: '느', name: '@느린여행자', when: '어제', text: '이 루트 그대로 다녀왔는데 동백섬 아침 산책 최고였어요.', likes: 34, tone: '#D5E3EC' },
];

export const COMMUNITY_POSTS = [
  { id: 1, type: '후기', initial: '귤', name: '@귤밭여행', tone: '#D6E7CF', where: '제주 라운지 · 1시간 전',
    text: '2박 3일 제주 동쪽 다녀왔어요. 비 예보 있어서 걱정했는데 오히려 사람 없이 한적했어요. 다녀온 장소들 루트로 묶어뒀으니 그대로 가져가셔도 돼요!',
    photos: ['#CFE2C8', '#D5E3EC', '#EADFCB'], routeId: 'jeju-east', likes: 214, comments: 32, saves: 88 },
  { id: 2, type: '질문', initial: '여', name: '@여행가고싶다', tone: '#E4DCCF', where: '오사카 라운지 · 3시간 전',
    title: 'Q. 오사카 먹방 루트, 2박 3일이면 하루에 몇 곳이 적당할까요?',
    text: '@먹고또먹고 님 루트를 가져왔는데 장소가 많아서 일정이 빡빡할까 봐요. 부모님이랑 같이 가요.',
    answer: { by: '@먹고또먹고', text: '부모님과 가시면 하루 3곳 정도 추천드려요. 구로몬 시장은 2일차 아침으로 옮기고, 신세카이는 빼셔도 동선이 훨씬 편해요.' },
    likes: 46, comments: 7 },
  { id: 3, type: '일반', initial: '파', name: '@파도타기', tone: '#C9DCEB', where: '강원 라운지 · 어제',
    text: '이번 주말 양양 서피비치 파도 좋다고 해요. 서핑 강습 + 근처 맛집 묶은 당일 코스 올려볼게요. 같이 가실 분들 참고하세요!',
    video: '#C9DCEB', likes: 132, comments: 19, saves: 41 },
];

export const PEOPLE = [
  { id: 'a', initial: '먹', name: '@먹고또먹고', desc: '맛집 크리에이터 · 루트 24개', tone: '#F4DCD1' },
  { id: 'b', initial: '바', name: '@바다보러가자', desc: '바다 여행 · 루트 12개', tone: '#CBE0E8' },
  { id: 'c', initial: '오', name: '@오름러버', desc: '제주 오름 · 루트 9개', tone: '#D9E6CF' },
  { id: 'd', initial: '골', name: '@골목미식가', desc: '서울 노포 · 루트 15개', tone: '#E4DCCF' },
];

export const TRENDS = [
  { n: 1, tag: '겨울바다', q: '바다', count: '1.2천' }, { n: 2, tag: '부산야경', q: '야경', count: '860' },
  { n: 3, tag: '오사카먹방', q: '먹방', count: '740' }, { n: 4, tag: '제주카페', q: '카페', count: '690' }, { n: 5, tag: '당일치기', q: '일몰', count: '520' },
];

export const LOUNGES = [
  { name: '서울', n: 32 }, { name: '부산', n: 18 }, { name: '제주', n: 27 }, { name: '강원', n: 9 }, { name: '오사카', n: 21 },
];
