import { Course, Spot } from '../types';

export const courses: Course[] = [
  {
    id: 'course-a',
    title: '문래창작촌',
    subtitle: '철과 예술이 만난 골목',
    description: '철공소가 예술가의 작업실로 변신한 문래동. 산업화와 재생의 이야기가 골목 곳곳에 숨어 있습니다.',
    coverImage: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab2?w=600',
    estimatedTime: 60,
    difficulty: 'easy',
    spotCount: 4,
    region: '영등포구 문래동',
    order: 1,
    color: '#D97706',
  },
  {
    id: 'course-b',
    title: '영등포 근현대사',
    subtitle: '시간을 건너는 산책',
    description: '1900년 영등포역 개통부터 시작된 근대의 흔적. 맥주공장, 제분공장, 경성방직이 남긴 이야기.',
    coverImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600',
    estimatedTime: 75,
    difficulty: 'moderate',
    spotCount: 4,
    region: '영등포구 영등포동',
    order: 2,
    color: '#1D4ED8',
  },
];

export const spots: Spot[] = [
  // === 코스 A: 문래창작촌 ===
  {
    id: 'spot-a1',
    courseId: 'course-a',
    title: '문래근린공원',
    address: '서울 영등포구 문래동3가 61',
    latitude: 37.5175,
    longitude: 126.8947,
    geofenceRadius: 50,
    order: 1,
    storyCard: {
      title: '이름이 곧 역사',
      body: "문래동은 1930년대 방직공장이 들어서며 마을이 형성되었습니다. 지명의 유래는 두 가지입니다. 하나는 글이 왔다 해서 '문래동'이 되었다는 설. 다른 하나는 실을 짓는 '물레'에서 변형되었다는 설입니다. 당시 문래동 동쪽에 굵직한 방직회사들이 많았기에 '물레'가 유래라는 쪽이 더 신빙성 있어 보입니다. 공원 중앙에 있는 물레 조형물이 그 증거입니다. 이곳은 단순한 공원이 아닌, 이 동네의 기원을 간직한 장소입니다.",
      imageUrl: 'https://images.unsplash.com/photo-1598908319930-0c67dd1a19c6?w=600',
    },
    mission: {
      title: '물레 조형물 찾기',
      description: '공원 중앙에 자리한 물레 조형물을 찾아보세요. 요즘 보기 어려운 이 조형물은 문래동 지명의 유래를 간직하고 있습니다.',
    },
    question: {
      text: '이름이 사라지면 그곳의 기억도 사라질까요?',
    },
  },
  {
    id: 'spot-a2',
    courseId: 'course-a',
    title: '문래동 철강골목',
    address: '서울 영등포구 문래동 2~4가 일대',
    latitude: 37.5182,
    longitude: 126.8970,
    geofenceRadius: 50,
    order: 2,
    storyCard: {
      title: '골목은 살아있다',
      body: '1960년대부터 영등포 서쪽으로 소규모 철공 업체들이 모여들었습니다. 철판을 가득 실은 트럭들이 줄을 지어 다닐 만큼 호경기를 맞았지만, 90년대 말 중국산 물품이 밀려오고 산업이 기계화되면서 문을 닫는 철공소들이 늘어났습니다. 그러나 2000년대 초반, 작업 공간이 필요했던 예술인들이 저렴한 임대료의 빈 철공소에 둥지를 틀기 시작했습니다. 누렇게 녹슨 철공소 대문은 화려한 벽화로 재탄생했고, 골목은 다시 사람들로 채워졌습니다.',
      imageUrl: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600',
    },
    mission: {
      title: '벽화와 철공소의 대비',
      description: '철공소 대문의 벽화와 녹슨 철제 대문을 함께 관찰해보세요. 화려한 색감과 산업시설의 대비에서 어떤 느낌이 드나요?',
    },
    question: {
      text: '쇠락한 공간은 어떻게 다시 살아날 수 있을까요?',
    },
  },
  {
    id: 'spot-a3',
    courseId: 'course-a',
    title: '영단 주택단지',
    address: '서울 영등포구 도림로 141길 / 143길 / 145길 일대',
    latitude: 37.5168,
    longitude: 126.8995,
    geofenceRadius: 50,
    order: 3,
    storyCard: {
      title: '벽돌에 새겨진 차별',
      body: '1941년 7월, 일제는 조선주택영단을 설립했습니다. 그리고 갑(20평), 을(15평), 병(10평), 정(8평), 무(6평)의 5개 등급으로 주택을 나눴습니다. 갑과 을형은 일본인 관리를 위한 것이었고, 나머지 작은 평수는 한국인 노동자에게 임대되었습니다. 똑같은 붉은 벽돌로 지었지만, 평수와 구조는 철저히 차별적이었습니다. 광복 후 이곳은 가정집과 철제상으로 쓰이다가 현재 문래 철강골목의 일부가 되었습니다.',
      imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600',
    },
    mission: {
      title: '건물 크기와 구조 비교',
      description: '골목을 걸으며 건물들의 크기와 구조 차이를 살펴보세요. 같은 동네인데도 집집마다 규모가 다른 이유를 발견할 수 있습니다.',
    },
    question: {
      text: '똑같은 벽돌, 다른 평수 — 누구를 위한 도시였을까요?',
    },
  },
  {
    id: 'spot-a4',
    courseId: 'course-a',
    title: '문래창작촌',
    address: '서울 영등포구 문래동 2~3가 일대',
    latitude: 37.5179,
    longitude: 126.8958,
    geofenceRadius: 50,
    order: 4,
    storyCard: {
      title: '철과 예술의 공존',
      body: '2003년부터 문래창작촌이 형성되었습니다. 시각 예술뿐만 아니라 문화기획, 전통 예술, 시나리오 등 다양한 분야의 활동가들이 철공소 공간에 작업실을 얻었습니다. 철강소 골목은 스릴러 영화에 나올법한 으슥한 건물들이 이어지지만, 그 안에서는 예술가들이 창작에 몰두하고 있습니다. 낯선 금속 냄새와 쇳소리가 들리는 철공소 골목을 익숙한 듯 오가는 이들이 바로 이곳에 터를 잡은 예술인들입니다.',
      imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600',
    },
    mission: {
      title: '공장 소리와 작업실의 분위기',
      description: '철공소에서 들리는 쇳소리와 예술 작업실의 고요함을 비교해보세요. 같은 골목, 다른 세계가 공존하는 이곳의 분위기를 기록해보세요.',
    },
    question: {
      text: '공장과 작업실, 무엇이 다르고 무엇이 같을까요?',
    },
  },

  // === 코스 B: 영등포 근현대사 ===
  {
    id: 'spot-b1',
    courseId: 'course-b',
    title: '영등포역',
    address: '서울 영등포구 경인로 846',
    latitude: 37.5158,
    longitude: 126.9074,
    geofenceRadius: 50,
    order: 1,
    storyCard: {
      title: '수도권 교통의 시작',
      body: '영등포역은 1900년 9월 5일 운행을 개시했습니다. 한국철도 개통년인 1899년에 개통됐다고 알려져 있으나, 당시 사진은 영등포역이 아닌 홍수로 임시 지은 노량진역 가역사였습니다. 이후 경인선과 경부선의 분기점이 되면서 영등포는 철도교통과 산업화의 중심지로 빠르게 발전했습니다. 1905년부터는 경성까지 직통으로 갈 수 있게 되었고, 지금도 대형 백화점과 마트, 영화관이 이웃한 입지 때문에 영등포역은 하루도 한가할 틈이 없습니다.',
      imageUrl: 'https://images.unsplash.com/photo-1597971053106-c1153585f476?w=600',
    },
    mission: {
      title: '역사 건축과 현대 건물의 대비',
      description: '영등포역 건물의 외관을 살펴보세요. 과거의 흔적과 현대적인 증축이 어떻게 어우러져 있는지 관찰해보세요.',
    },
    question: {
      text: '기차역은 도시를 어떻게 바꾸는가?',
    },
  },
  {
    id: 'spot-b2',
    courseId: 'course-b',
    title: '영등포공원',
    address: '서울 영등포구 신길로 275',
    latitude: 37.5138,
    longitude: 126.9047,
    geofenceRadius: 50,
    order: 2,
    storyCard: {
      title: '맥주가 흐르던 공원',
      body: "영등포 일대는 과거 최고의 수질로 평가받던 곳이었습니다. 한국 최초의 맥주 공장들은 대개 영등포에 위치했는데, 영등포공원은 원래 OB맥주 공장이 있던 자리입니다. 공원 중심부에는 1930년대 맥주 제조에 실제 사용하던 '순동제 담금솥'이 자리하고 있습니다. 맥아와 홉을 끓이던 이 솥은 한 번에 50hl(헥토리터, 1hl=100리터)까지 끓여냈습니다. 직경 7m, 높이 4.5m에 달하는 이 담금솥은 공원의 랜드마크가 되었습니다.",
      imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600',
    },
    mission: {
      title: '거대한 담금솥 체감',
      description: '공원 중심에 있는 순동제 담금솥(직경 7m) 앞에 서서 그 크기를 직접 체감해보세요. 50hl의 맥주가 끓던 현장을 상상해보세요.',
    },
    question: {
      text: '공장이 사라진 자리, 무엇을 남겼을까요?',
    },
  },
  {
    id: 'spot-b3',
    courseId: 'course-b',
    title: '대선제분',
    address: '서울 영등포구 영신로 87',
    latitude: 37.5112,
    longitude: 126.9091,
    geofenceRadius: 50,
    order: 3,
    storyCard: {
      title: '82년 밀가루 공장의 재탄생',
      body: '일제강점기에 문을 연 대선제분은 82년 된 밀가루 공장입니다. 영등포 일대는 방직, 제분 등 다양한 공장이 입지해 한국경제 발전을 이끌었고, 해방과 전쟁을 거치며 먹거리를 책임지는 제분 산업이 호황을 맞았습니다. 그러나 제분공장 건설에는 많은 돈과 기술이 필요했기에 공장이 하나둘씩 문을 닫기 시작했습니다. 현재는 과거의 흔적이 모두 사라지고 대선제분만 온전한 모습을 간직하고 있으며, 시민들을 위한 복합문화공간으로 변신할 예정입니다.',
      imageUrl: 'https://images.unsplash.com/photo-1578860139695-7ef8370c2556?w=600',
    },
    mission: {
      title: '산업시설의 흔적 찾기',
      description: '대선제분 건물 주변에서 과거 공장의 흔적을 찾아보세요. 굴뚝, 구조물, 건축 양식에서 80년의 시간을 읽을 수 있습니다.',
    },
    question: {
      text: '오래된 공장은 어떻게 새로운 기억이 될까요?',
    },
  },
  {
    id: 'spot-b4',
    courseId: 'course-b',
    title: '타임스퀘어',
    address: '서울 영등포구 영중로 15',
    latitude: 37.5170,
    longitude: 126.9033,
    geofenceRadius: 50,
    order: 4,
    storyCard: {
      title: '민족 자본의 상징, 경성방직',
      body: '타임스퀘어는 과거 경성방직이 있던 자리입니다. 1936년, 일제강점기 영등포에 일본인 자본으로 공장이 들어설 때, 경성방직은 유일하게 민족의 자본으로 세워졌습니다. 일본풍 건축양식에서 벗어난 외관은 처음 지어진 이후 한 번도 바뀌지 않았습니다. 2004년 경성방직 사무동은 국가등록문화재로 지정되었고, 공장이 이전한 자리에는 2009년 타임스퀘어가 들어섰습니다. 단순한 쇼핑몰이 아닌, 민족 자본의 역사를 간직한 공간입니다.',
      imageUrl: 'https://images.unsplash.com/photo-1581417478175-a9ef18f210c5?w=600',
    },
    mission: {
      title: '경성방직 사무동 찾기',
      description: '타임스퀘어 건물 사이에 보존된 경성방직 사무동(등록문화재)을 찾아보세요. 1936년의 건축 양식을 지금의 쇼핑몰과 비교해보세요.',
    },
    question: {
      text: '민족의 자본으로 세운 공장, 그 의미는 무엇일까요?',
    },
  },
];
