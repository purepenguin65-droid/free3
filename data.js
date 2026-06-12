const REGIONS = {
  서울: {
    name: "서울",
    description: "대한민국의 수도, 역사와 현대가 공존하는 도시",
    attractions: [
      { rank: 1, name: "경복궁", category: "역사·문화", description: "조선 왕조의 대표 궁궐. 수문장 교대식과 한복 체험으로 유명합니다.", tip: "오전 10시 수문장 교대식을 꼭 보세요.", duration: "2~3시간", restaurants: [
        { name: "토속촌", cuisine: "한식", rating: 4.6, specialty: "삼계탕", distance: "도보 5분" },
        { name: "광장시장", cuisine: "시장음식", rating: 4.7, specialty: "마약김밥, 빈대떡", distance: "차량 10분" },
        { name: "북촌손만두", cuisine: "한식", rating: 4.4, specialty: "만두, 칼국수", distance: "도보 8분" },
      ]},
      { rank: 2, name: "N서울타워", category: "전망·랜드마크", description: "서울 전경을 한눈에 담을 수 있는 상징적인 전망대입니다.", tip: "일몰 시간대 방문을 추천합니다.", duration: "1~2시간", restaurants: [
        { name: "남산돈까스", cuisine: "일식", rating: 4.5, specialty: "돈까스 정식", distance: "케이블카 하차점" },
        { name: "명동교자", cuisine: "한식", rating: 4.6, specialty: "칼국수, 만두", distance: "차량 10분" },
        { name: "해방촌 카페거리", cuisine: "카페", rating: 4.4, specialty: "브런치, 디저트", distance: "도보 15분" },
      ]},
      { rank: 3, name: "북촌한옥마을", category: "역사·문화", description: "600년 역사의 한옥이 밀집한 골목, 서울의 전통미를 느낄 수 있습니다.", tip: "조용한 이른 아침 산책이 좋습니다.", duration: "1~2시간", restaurants: [
        { name: "삼청동 수제비", cuisine: "한식", rating: 4.5, specialty: "수제비, 두부전골", distance: "도보 3분" },
        { name: "차마루", cuisine: "한식", rating: 4.4, specialty: "한정식", distance: "도보 5분" },
        { name: "오스테리아", cuisine: "이탈리안", rating: 4.6, specialty: "파스타, 피자", distance: "도보 7분" },
      ]},
      { rank: 4, name: "명동", category: "쇼핑·거리", description: "서울 최대 쇼핑·먹거리 거리. K-뷰티와 길거리 음식의 메카입니다.", tip: "저녁 시간대가 가장 활기찹니다.", duration: "2~4시간", restaurants: [
        { name: "명동교자", cuisine: "한식", rating: 4.6, specialty: "칼국수, 만두", distance: "명동 중심" },
        { name: "을지면옥", cuisine: "한식", rating: 4.5, specialty: "냉면", distance: "도보 5분" },
        { name: "명동핫도그", cuisine: "길거리음식", rating: 4.3, specialty: "치즈 핫도그", distance: "명동 거리" },
      ]},
      { rank: 5, name: "한강공원", category: "자연·휴식", description: "도심 속 휴식 공간. 치맥, 자전거, 유람선을 즐길 수 있습니다.", tip: "여의도·반포·뚝섬 중 취향에 맞게 선택하세요.", duration: "2~3시간", restaurants: [
        { name: "반포 치킨거리", cuisine: "치킨", rating: 4.5, specialty: "후라이드, 양념치킨", distance: "반포 한강공원" },
        { name: "뚝섬 BBQ존", cuisine: "바베큐", rating: 4.4, specialty: "삼겹살, 갈비", distance: "뚝섬유원지" },
        { name: "여의도 떡볶이", cuisine: "분식", rating: 4.3, specialty: "떡볶이, 순대", distance: "여의도" },
      ]},
    ],
  },
  부산: {
    name: "부산",
    description: "바다와 산이 어우러진 항구 도시, 해운대와 감천문화마을로 유명",
    attractions: [
      { rank: 1, name: "해운대해수욕장", category: "해변", description: "대한민국 대표 해변. 넓은 백사장과 해안 산책로가 아름답습니다.", tip: "일출·일몰 시간대가 특히 좋습니다.", duration: "2~4시간", restaurants: [
        { name: "해운대 암소갈비", cuisine: "한식", rating: 4.6, specialty: "갈비, 육회", distance: "해운대역 근처" },
        { name: "밀면집", cuisine: "밀면", rating: 4.5, specialty: "밀면, 비빔밀면", distance: "도보 5분" },
        { name: "해운대 회센터", cuisine: "해산물", rating: 4.4, specialty: "모듬회", distance: "해변로" },
      ]},
      { rank: 2, name: "감천문화마을", category: "문화·예술", description: "알록달록한 벽화와 골목길이 있는 부산의 산토리니.", tip: "편한 신발 필수, 골목길이 가파릅니다.", duration: "2~3시간", restaurants: [
        { name: "감천 김밥천국", cuisine: "분식", rating: 4.4, specialty: "김밥, 라면", distance: "마을 입구" },
        { name: "초량밀면", cuisine: "밀면", rating: 4.7, specialty: "밀면, 만두", distance: "차량 10분" },
        { name: "카페 마을", cuisine: "카페", rating: 4.5, specialty: "커피, 베이커리", distance: "마을 내" },
      ]},
      { rank: 3, name: "자갈치시장", category: "시장·먹거리", description: "부산 최대 수산시장. 싱싱한 회와 해산물을 맛볼 수 있습니다.", tip: "1층에서 구매 후 2층에서 요리해 드세요.", duration: "1~2시간", restaurants: [
        { name: "자갈치 회센터", cuisine: "해산물", rating: 4.6, specialty: "활어회", distance: "시장 2층" },
        { name: "부산어묵", cuisine: "분식", rating: 4.5, specialty: "어묵, 핫바", distance: "시장 1층" },
        { name: "할매집국밥", cuisine: "한식", rating: 4.6, specialty: "돼지국밥", distance: "도보 5분" },
      ]},
      { rank: 4, name: "태종대", category: "자연·전망", description: "절벽과 등대, 부산 바다의 장관을 감상할 수 있는 국립공원.", tip: "다누비열차 이용 시 편리합니다.", duration: "2~3시간", restaurants: [
        { name: "태종대 해물탕", cuisine: "해산물", rating: 4.4, specialty: "해물탕, 생선구이", distance: "입구 근처" },
        { name: "영도 막창", cuisine: "한식", rating: 4.5, specialty: "막창, 곱창", distance: "차량 15분" },
        { name: "오션뷰 카페", cuisine: "카페", rating: 4.3, specialty: "커피, 케이크", distance: "영도" },
      ]},
      { rank: 5, name: "용두산공원", category: "전망·공원", description: "부산타워와 부산항 전망, 도심 한복판 휴식 공간.", tip: "부산타워 전망대 야경 추천.", duration: "1~2시간", restaurants: [
        { name: "남포동 밀면", cuisine: "밀면", rating: 4.5, specialty: "밀면", distance: "남포동" },
        { name: "씨앗호떡", cuisine: "길거리음식", rating: 4.6, specialty: "씨앗호떡", distance: "BIFF광장" },
        { name: "본전돼지국밥", cuisine: "한식", rating: 4.8, specialty: "돼지국밥", distance: "차량 10분" },
      ]},
    ],
  },
  제주: {
    name: "제주",
    description: "화산섬의 아름다운 자연과 독특한 문화가 있는 휴양지",
    attractions: [
      { rank: 1, name: "성산일출봉", category: "자연·유네스코", description: "UNESCO 세계자연유산. 분화구 정상에서 일출을 감상할 수 있습니다.", tip: "일출 보려면 새벽 5시 전 도착.", duration: "2~3시간", restaurants: [
        { name: "명진전복", cuisine: "해산물", rating: 4.8, specialty: "전복죽, 전복구이", distance: "도보 3분" },
        { name: "해녀의집", cuisine: "해산물", rating: 4.5, specialty: "해물뚝배기, 성게국", distance: "도보 5분" },
        { name: "성산포 해녀식당", cuisine: "해산물", rating: 4.4, specialty: "해산물탕, 회", distance: "도보 7분" },
      ]},
      { rank: 2, name: "한라산", category: "등산·자연", description: "대한민국 최남단 최고봉. 계절마다 다른 풍경이 매력적입니다.", tip: "날씨 확인 후 등반, 예약 필수.", duration: "5~8시간", restaurants: [
        { name: "1100고지 휴게소", cuisine: "한식", rating: 4.3, specialty: "고기국수, 옹심이", distance: "1100고지" },
        { name: "어리목 등산로 식당", cuisine: "한식", rating: 4.4, specialty: "된장찌개, 백반", distance: "어리목 입구" },
        { name: "제주 흑돼지", cuisine: "한식", rating: 4.6, specialty: "흑돼지 구이", distance: "차량 15분" },
      ]},
      { rank: 3, name: "협재해수욕장", category: "해변", description: "에메랄드빛 바다와 검은 현무암, 제주 대표 해변.", tip: "비양도 전망대에서 전체 조망.", duration: "2~3시간", restaurants: [
        { name: "협재 해산물", cuisine: "해산물", rating: 4.5, specialty: "조개구이, 회", distance: "해변 앞" },
        { name: "한림 흑돼지", cuisine: "한식", rating: 4.6, specialty: "흑돼지", distance: "차량 10분" },
        { name: "비양도 카페", cuisine: "카페", rating: 4.4, specialty: "커피, 감귤주스", distance: "비양도" },
      ]},
      { rank: 4, name: "우도", category: "섬·자전거", description: "제주 동쪽 작은 섬. 자전거로 한 바퀴 돌며 풍경을 즐깁니다.", tip: "페리 예약, 땅콩아이스크림 필수.", duration: "반나절", restaurants: [
        { name: "우도 땅콩아이스크림", cuisine: "디저트", rating: 4.7, specialty: "땅콩아이스크림", distance: "항구 근처" },
        { name: "우도 해산물", cuisine: "해산물", rating: 4.5, specialty: "전복죽, 해물라면", distance: "성인봉 근처" },
        { name: "우도 갈치조림", cuisine: "한식", rating: 4.4, specialty: "갈치조림", distance: "우도 마을" },
      ]},
      { rank: 5, name: "카멜리아힐", category: "정원·자연", description: "동양 최대 동백나무 수목원. 사계절 꽃과 산책로.", tip: "봄 동백, 여름 수국 시즌 추천.", duration: "2~3시간", restaurants: [
        { name: "애월 카페거리", cuisine: "카페", rating: 4.6, specialty: "핸드드립, 디저트", distance: "차량 10분" },
        { name: "돔베고기", cuisine: "제주향토", rating: 4.7, specialty: "돔베고기", distance: "차량 15분" },
        { name: "올레국수", cuisine: "제주향토", rating: 4.6, specialty: "고기국수", distance: "차량 20분" },
      ]},
    ],
  },
  경주: {
    name: "경주",
    description: "신라 천년의 고도, 유네스코 세계문화유산이 가득한 역사 도시",
    attractions: [
      { rank: 1, name: "불국사", category: "유네스코·사찰", description: "신라 불교 예술의 정수. 석굴암과 함께 세계문화유산.", tip: "석굴암은 별도 예약·입장.", duration: "2~3시간", restaurants: [
        { name: "불국사 두부", cuisine: "한식", rating: 4.5, specialty: "두부전골, 두부정식", distance: "사찰 입구" },
        { name: "토함산 한정식", cuisine: "한정식", rating: 4.4, specialty: "경주 한정식", distance: "차량 5분" },
        { name: "황남빵", cuisine: "디저트", rating: 4.8, specialty: "황남빵", distance: "차량 15분" },
      ]},
      { rank: 2, name: "첨성대", category: "역사·유적", description: "동양 최고(最古)의 천문대. 경주 시내 중심 랜드마크.", tip: "대릉원과 함께 둘러보세요.", duration: "30분~1시간", restaurants: [
        { name: "교리김밥", cuisine: "분식", rating: 4.6, specialty: "경주김밥", distance: "도보 5분" },
        { name: "할매손칼국수", cuisine: "한식", rating: 4.5, specialty: "칼국수", distance: "도보 8분" },
        { name: "황리단길 카페", cuisine: "카페", rating: 4.4, specialty: "커피, 한과", distance: "도보 10분" },
      ]},
      { rank: 3, name: "대릉원", category: "역사·공원", description: "신라 왕릉이 모여 있는 거대 고분 공원.", tip: "천마총 내부 관람 추천.", duration: "1~2시간", restaurants: [
        { name: "소반", cuisine: "한정식", rating: 4.7, specialty: "경주 한정식", distance: "황리단길" },
        { name: "충효당", cuisine: "한과", rating: 4.4, specialty: "경주 한과", distance: "도보 10분" },
        { name: "교리김밥", cuisine: "분식", rating: 4.6, specialty: "경주김밥", distance: "도보 5분" },
      ]},
      { rank: 4, name: "황리단길", category: "카페·거리", description: "한옥과 감성 카페가 어우러진 경주 핫플.", tip: "저녁 조명이 아름답습니다.", duration: "1~2시간", restaurants: [
        { name: "소반", cuisine: "한정식", rating: 4.7, specialty: "경주 한정식", distance: "황리단길" },
        { name: "황남빵", cuisine: "디저트", rating: 4.8, specialty: "황남빵, 경주빵", distance: "황리단길" },
        { name: "감성 카페", cuisine: "카페", rating: 4.5, specialty: "브런치, 디저트", distance: "황리단길" },
      ]},
      { rank: 5, name: "안압지", category: "역사·정원", description: "신라 왕궁 연못. 야경 명소로 유명합니다.", tip: "해 질 무렵 방문 추천.", duration: "1시간", restaurants: [
        { name: "월정교 막걸리", cuisine: "주점", rating: 4.4, specialty: "막걸리, 전", distance: "월정교 근처" },
        { name: "할매손칼국수", cuisine: "한식", rating: 4.5, specialty: "칼국수", distance: "도보 10분" },
        { name: "경주 교동 베이커리", cuisine: "베이커리", rating: 4.3, specialty: "빵, 커피", distance: "도보 8분" },
      ]},
    ],
  },
  전주: {
    name: "전주",
    description: "한옥마을과 비빔밥의 고장, 전통과 미식이 살아 있는 도시",
    attractions: [
      { rank: 1, name: "전주한옥마을", category: "전통·문화", description: "700여 채 한옥이 보존된 국내 최대 규모 한옥마을.", tip: "한복 대여 후 골목 산책 추천.", duration: "3~4시간", restaurants: [
        { name: "성미당", cuisine: "한식", rating: 4.8, specialty: "전주비빔밥", distance: "한옥마을" },
        { name: "가족회관", cuisine: "한식", rating: 4.7, specialty: "전주비빔밥", distance: "한옥마을" },
        { name: "전주 콩나물국밥", cuisine: "한식", rating: 4.5, specialty: "콩나물국밥", distance: "한옥마을" },
      ]},
      { rank: 2, name: "경기전", category: "역사·사적", description: "조선 태조 이성계의 어진을 모신 사당.", tip: "한옥마을과 도보 5분.", duration: "30분~1시간", restaurants: [
        { name: "성미당", cuisine: "한식", rating: 4.8, specialty: "전주비빔밥", distance: "도보 5분" },
        { name: "한옥마을 막걸리", cuisine: "주점", rating: 4.4, specialty: "전주 막걸리, 전", distance: "도보 3분" },
        { name: "전주 한과", cuisine: "디저트", rating: 4.5, specialty: "전주 한과", distance: "도보 5분" },
      ]},
      { rank: 3, name: "오목대", category: "역사·유적", description: "이순신 장군의 전략 회의 장소.", tip: "한옥마을 서쪽 끝.", duration: "30분", restaurants: [
        { name: "왱이콩나물국밥", cuisine: "한식", rating: 4.5, specialty: "콩나물국밥", distance: "객사" },
        { name: "베테랑", cuisine: "분식", rating: 4.6, specialty: "콩나물국밥", distance: "전주역" },
        { name: "한옥마을 찻집", cuisine: "카페", rating: 4.3, specialty: "전통차, 떡", distance: "도보 5분" },
      ]},
      { rank: 4, name: "전주향교", category: "교육·유적", description: "조선 시대 교육기관. 고즈넉한 분위기.", tip: "한옥마을 북쪽.", duration: "30분~1시간", restaurants: [
        { name: "전주교동짬뽕", cuisine: "중식", rating: 4.4, specialty: "짬뽕, 탕수육", distance: "교동" },
        { name: "교동 칼국수", cuisine: "한식", rating: 4.3, specialty: "칼국수", distance: "교동" },
        { name: "성미당", cuisine: "한식", rating: 4.8, specialty: "비빔밥", distance: "도보 10분" },
      ]},
      { rank: 5, name: "덕진공원", category: "자연·공원", description: "전주 시민의 휴식처. 유람선과 야경이 아름답습니다.", tip: "저녁 유람선 추천.", duration: "1~2시간", restaurants: [
        { name: "덕진공원 떡갈비", cuisine: "한식", rating: 4.4, specialty: "떡갈비", distance: "공원 근처" },
        { name: "전주 호수 카페", cuisine: "카페", rating: 4.5, specialty: "커피, 디저트", distance: "공원" },
        { name: "베테랑", cuisine: "분식", rating: 4.6, specialty: "콩나물국밥", distance: "차량 10분" },
      ]},
    ],
  },
  강릉: {
    name: "강릉",
    description: "동해안의 바다와 커피, 경포대가 있는 감성 여행지",
    attractions: [
      { rank: 1, name: "경포대", category: "자연·해변", description: "동해와 호수가 만나는 강릉 대표 관광지.", tip: "경포해변 산책과 함께.", duration: "2~3시간", restaurants: [
        { name: "동화가든", cuisine: "한식", rating: 4.7, specialty: "짬뽕순두부", distance: "강릉시내" },
        { name: "경포대 해물", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "경포대" },
        { name: "초당순두부", cuisine: "한식", rating: 4.5, specialty: "순두부", distance: "초당" },
      ]},
      { rank: 2, name: "안목해변 커피거리", category: "카페·해변", description: "바다를 보며 커피를 즐기는 감성 거리.", tip: "일몰 시간대 카페 추천.", duration: "1~2시간", restaurants: [
        { name: "보헤미안", cuisine: "카페", rating: 4.6, specialty: "핸드드립", distance: "커피거리" },
        { name: "테라로사", cuisine: "카페", rating: 4.7, specialty: "스페셜티 커피", distance: "커피거리" },
        { name: "안목 해물", cuisine: "해산물", rating: 4.4, specialty: "회, 조개구이", distance: "해변" },
      ]},
      { rank: 3, name: "주문진", category: "항구·시장", description: "활어회와 오징어순대로 유명한 항구 마을.", tip: "오징어순대 꼭 드세요.", duration: "2~3시간", restaurants: [
        { name: "주문진 회센터", cuisine: "해산물", rating: 4.6, specialty: "활어회", distance: "항구" },
        { name: "오징어순대", cuisine: "향토음식", rating: 4.5, specialty: "오징어순대", distance: "시장" },
        { name: "중앙시장", cuisine: "시장음식", rating: 4.5, specialty: "감자옹심이", distance: "강릉시내" },
      ]},
      { rank: 4, name: "하슬라아트월드", category: "예술·전망", description: "바다 위 예술 공간. 모노레일과 전망대.", tip: "모노레일 탑승 추천.", duration: "2~3시간", restaurants: [
        { name: "하슬라 카페", cuisine: "카페", rating: 4.5, specialty: "커피, 브런치", distance: "아트월드 내" },
        { name: "강구항", cuisine: "해산물", rating: 4.4, specialty: "대게, 회", distance: "차량 15분" },
        { name: "정동진 해물", cuisine: "해산물", rating: 4.3, specialty: "해물라면", distance: "차량 10분" },
      ]},
      { rank: 5, name: "정동진", category: "해변·기차", description: "바다와 가장 가까운 기차역. 일출 명소.", tip: "새벽 일출 기차역 방문.", duration: "1~2시간", restaurants: [
        { name: "정동진 해물", cuisine: "해산물", rating: 4.4, specialty: "해물라면, 회", distance: "역 근처" },
        { name: "모래시계공원 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "공원" },
        { name: "엄지네포장마차", cuisine: "분식", rating: 4.6, specialty: "닭강정", distance: "차량 20분" },
      ]},
    ],
  },
  여수: {
    name: "여수",
    description: "남해의 아름다운 항구 도시, 밤바다와 해산물의 천국",
    attractions: [
      { rank: 1, name: "여수밤바다", category: "야경·해변", description: "이순신 광장과 돌산대교 야경. 여수의 상징.", tip: "저녁 7시 이후 방문.", duration: "1~2시간", restaurants: [
        { name: "여수낙지", cuisine: "해산물", rating: 4.7, specialty: "낙지볶음", distance: "여서천" },
        { name: "게장집", cuisine: "해산물", rating: 4.8, specialty: "간장게장", distance: "여수항" },
        { name: "종합수산시장", cuisine: "해산물", rating: 4.4, specialty: "활어회", distance: "여수항" },
      ]},
      { rank: 2, name: "오동도", category: "섬·공원", description: "동백꽃과 해안 산책로가 아름다운 작은 섬.", tip: "봄 동백 시즌 최고.", duration: "1~2시간", restaurants: [
        { name: "오동도 해산물", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "오동도 입구" },
        { name: "돌산갓김치", cuisine: "한식", rating: 4.6, specialty: "돌산갓김치, 회", distance: "돌산" },
        { name: "여수 낙지", cuisine: "해산물", rating: 4.5, specialty: "낙지탕", distance: "시내" },
      ]},
      { rank: 3, name: "향일암", category: "일출·해안", description: "한반도 최남단 일출 명소.", tip: "새벽 일출 관람.", duration: "1~2시간", restaurants: [
        { name: "향일암 해물", cuisine: "해산물", rating: 4.3, specialty: "해물라면", distance: "향일암 근처" },
        { name: "돌산갓김치", cuisine: "한식", rating: 4.6, specialty: "갓김치, 회", distance: "차량 10분" },
        { name: "충무김밥", cuisine: "분식", rating: 4.5, specialty: "충무김밥", distance: "충무" },
      ]},
      { rank: 4, name: "돌산대교", category: "랜드마크", description: "국내 최초 케이블스테이 교량. 야경이 환상적.", tip: "해상케이블카와 함께.", duration: "30분~1시간", restaurants: [
        { name: "돌산갓김치", cuisine: "한식", rating: 4.6, specialty: "갓김치, 회", distance: "돌산" },
        { name: "케이블카 카페", cuisine: "카페", rating: 4.3, specialty: "커피, 디저트", distance: "케이블카" },
        { name: "게장집", cuisine: "해산물", rating: 4.8, specialty: "양념게장", distance: "차량 15분" },
      ]},
      { rank: 5, name: "여수엑스포", category: "테마·전망", description: "2012 여수세계박람회장. 빅오와 스카이타워.", tip: "빅오 분수쇼 확인.", duration: "2~3시간", restaurants: [
        { name: "엑스포 해산물", cuisine: "해산물", rating: 4.4, specialty: "회, 조개구이", distance: "엑스포" },
        { name: "여수 낙지", cuisine: "해산물", rating: 4.7, specialty: "낙지볶음", distance: "차량 10분" },
        { name: "스카이타워 카페", cuisine: "카페", rating: 4.3, specialty: "커피, 빵", distance: "스카이타워" },
      ]},
    ],
  },
  속초: {
    name: "속초",
    description: "설악산과 동해가 만나는 북부 해양 관광 도시",
    attractions: [
      { rank: 1, name: "설악산국립공원", category: "등산·자연", description: "대한민국 대표 국립공원. 오색·권금 계곡이 유명.", tip: "계절별 셔틀버스 확인.", duration: "반나절~1일", restaurants: [
        { name: "설악산 산채정식", cuisine: "한식", rating: 4.4, specialty: "산채정식", distance: "공원 입구" },
        { name: "황태회관", cuisine: "한식", rating: 4.6, specialty: "황태구이", distance: "속초" },
        { name: "오색 계곡 식당", cuisine: "한식", rating: 4.3, specialty: "메밀국수", distance: "오색" },
      ]},
      { rank: 2, name: "속초해수욕장", category: "해변", description: "동해안 대표 해변. 해변가 카페와 산책로.", tip: "해변가 일출 추천.", duration: "2~3시간", restaurants: [
        { name: "청초수물회", cuisine: "해산물", rating: 4.7, specialty: "물회", distance: "해변" },
        { name: "속초 닭강정", cuisine: "분식", rating: 4.8, specialty: "닭강정", distance: "중앙시장" },
        { name: "해변 카페", cuisine: "카페", rating: 4.4, specialty: "커피", distance: "해변로" },
      ]},
      { rank: 3, name: "영금정", category: "전망·해안", description: "바위 위 전망대. 속초 바다 전경.", tip: "케이블카 이용 가능.", duration: "1~2시간", restaurants: [
        { name: "영금정 해산물", cuisine: "해산물", rating: 4.4, specialty: "회, 조개구이", distance: "영금정" },
        { name: "황태회관", cuisine: "한식", rating: 4.6, specialty: "황태촌", distance: "속초" },
        { name: "대포항", cuisine: "해산물", rating: 4.4, specialty: "대게", distance: "대포항" },
      ]},
      { rank: 4, name: "속초중앙시장", category: "시장·먹거리", description: "닭강정과 오징어순대의 성지.", tip: "저녁 시간대 활기참.", duration: "1~2시간", restaurants: [
        { name: "속초 닭강정", cuisine: "분식", rating: 4.8, specialty: "닭강정", distance: "시장 내" },
        { name: "오징어순대", cuisine: "향토음식", rating: 4.5, specialty: "오징어순대", distance: "시장" },
        { name: "속초 회", cuisine: "해산물", rating: 4.4, specialty: "회", distance: "시장" },
      ]},
      { rank: 5, name: "아바이마을", category: "문화·마을", description: "북한 이탈 주민 마을. 오징어순대 거리.", tip: "공영갯벌열차 체험.", duration: "1~2시간", restaurants: [
        { name: "아바이 오징어순대", cuisine: "향토음식", rating: 4.5, specialty: "오징어순대", distance: "마을" },
        { name: "청초수물회", cuisine: "해산물", rating: 4.7, specialty: "물회", distance: "도보 10분" },
        { name: "갯벌 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "마을" },
      ]},
    ],
  },
  대구: {
    name: "대구",
    description: "팔공산과 섬유산업, 매콤한 음식으로 유명한 내륙 도시",
    attractions: [
      { rank: 1, name: "팔공산", category: "등산·사찰", description: "동화사를 품은 대구의 명산. 케이블카 이용 가능.", tip: "동화사와 함께 방문.", duration: "반나절", restaurants: [
        { name: "팔공산 산채", cuisine: "한식", rating: 4.4, specialty: "산채정식", distance: "동화사" },
        { name: "동화사 두부", cuisine: "한식", rating: 4.5, specialty: "두부정식", distance: "동화사" },
        { name: "동인동찜갈비", cuisine: "한식", rating: 4.8, specialty: "찜갈비", distance: "차량 20분" },
      ]},
      { rank: 2, name: "서문시장", category: "시장·먹거리", description: "100년 전통 시장. 야시장과 길거리 음식.", tip: "금~토 야시장 운영.", duration: "2~3시간", restaurants: [
        { name: "서문시장 야시장", cuisine: "길거리음식", rating: 4.4, specialty: "납작만두, 떡볶이", distance: "시장" },
        { name: "막창골목", cuisine: "한식", rating: 4.7, specialty: "막창", distance: "동성로" },
        { name: "성주식당", cuisine: "한식", rating: 4.5, specialty: "불고기", distance: "중앙로" },
      ]},
      { rank: 3, name: "83타워", category: "전망·랜드마크", description: "대구 최고층 전망대. E-월드와 함께.", tip: "야경 추천.", duration: "2~3시간", restaurants: [
        { name: "E-월드 푸드코트", cuisine: "다양", rating: 4.2, specialty: "분식, 한식", distance: "E-월드" },
        { name: "봉산막창", cuisine: "한식", rating: 4.6, specialty: "막창", distance: "봉산동" },
        { name: "83타워 카페", cuisine: "카페", rating: 4.3, specialty: "커피, 디저트", distance: "타워" },
      ]},
      { rank: 4, name: "수성못", category: "공원·휴식", description: "도심 속 호수 공원. 유람선과 산책.", tip: "저녁 조명 산책.", duration: "1~2시간", restaurants: [
        { name: "수성못 카페거리", cuisine: "카페", rating: 4.5, specialty: "브런치", distance: "수성못" },
        { name: "동인동찜갈비", cuisine: "한식", rating: 4.8, specialty: "찜갈비", distance: "차량 10분" },
        { name: "수성구 막창", cuisine: "한식", rating: 4.5, specialty: "막창", distance: "수성구" },
      ]},
      { rank: 5, name: "김광석거리", category: "문화·거리", description: "김광석 추모 벽화 거리. 대구 대학로.", tip: "대구역 근처.", duration: "1시간", restaurants: [
        { name: "김광석거리 카페", cuisine: "카페", rating: 4.4, specialty: "커피", distance: "거리" },
        { name: "대구역 막창", cuisine: "한식", rating: 4.5, specialty: "막창", distance: "대구역" },
        { name: "성주식당", cuisine: "한식", rating: 4.5, specialty: "불고기", distance: "도보 10분" },
      ]},
    ],
  },
  인천: {
    name: "인천",
    description: "국제공항과 차이나타운, 섬과 항구가 있는 관문 도시",
    attractions: [
      { rank: 1, name: "월미도", category: "테마·해변", description: "문화의 거리와 놀이기구, 바다 전망.", tip: "디스코 팡팡 체험.", duration: "2~3시간", restaurants: [
        { name: "월미도 해물", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "월미도" },
        { name: "신포닭강정", cuisine: "분식", rating: 4.7, specialty: "닭강정", distance: "차량 15분" },
        { name: "월미도 푸드", cuisine: "길거리음식", rating: 4.3, specialty: "핫도그, 호떡", distance: "문화의거리" },
      ]},
      { rank: 2, name: "차이나타운", category: "문화·먹거리", description: "한국 최대 차이나타운. 짜장면과 중국 문화.", tip: "공화춘 짜장면.", duration: "1~2시간", restaurants: [
        { name: "공화춘", cuisine: "중식", rating: 4.6, specialty: "짜장면", distance: "차이나타운" },
        { name: "차이나타운 만두", cuisine: "중식", rating: 4.4, specialty: "군만두, 탕수육", distance: "차이나타운" },
        { name: "짬뽕집", cuisine: "중식", rating: 4.3, specialty: "짬뽕", distance: "차이나타운" },
      ]},
      { rank: 3, name: "송도센트럴파크", category: "공원·도시", description: "국내 최초 해수 공원. G타워 전망.", tip: "해수 운하 보트 체험.", duration: "1~2시간", restaurants: [
        { name: "송도해수회", cuisine: "해산물", rating: 4.6, specialty: "회, 해물탕", distance: "송도" },
        { name: "G타워 레스토랑", cuisine: "양식", rating: 4.4, specialty: "스테이크, 파스타", distance: "G타워" },
        { name: "송도 카페", cuisine: "카페", rating: 4.5, specialty: "브런치", distance: "센트럴파크" },
      ]},
      { rank: 4, name: "강화도", category: "섬·역사", description: "조선 왕릉과 참성단, 해변.", tip: "교동도 조약돌해변.", duration: "반나절~1일", restaurants: [
        { name: "강화순두부", cuisine: "한식", rating: 4.5, specialty: "순두부", distance: "강화도" },
        { name: "강화 갈치", cuisine: "해산물", rating: 4.4, specialty: "갈치조림", distance: "강화" },
        { name: "교동 조개구이", cuisine: "해산물", rating: 4.3, specialty: "조개구이", distance: "교동도" },
      ]},
      { rank: 5, name: "인천대공원", category: "자연·공원", description: "대규모 도시 공원. 벚꽃과 수목원.", tip: "봄 벚꽃 시즌.", duration: "2~3시간", restaurants: [
        { name: "부평시장", cuisine: "시장음식", rating: 4.4, specialty: "부평 냉면", distance: "부평" },
        { name: "공원 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "공원" },
        { name: "계양산 한정식", cuisine: "한정식", rating: 4.4, specialty: "한정식", distance: "차량 10분" },
      ]},
    ],
  },
  춘천: {
    name: "춘천",
    description: "닭갈비와 남이섬, 의암호가 있는 강원도 관문",
    attractions: [
      { rank: 1, name: "남이섬", category: "섬·자연", description: "겨울연가 촬영지. 메타세쿼이아길과 자전거.", tip: "유람선 + 섬 입장권.", duration: "반나절", restaurants: [
        { name: "남이섬 갈비", cuisine: "한식", rating: 4.4, specialty: "갈비", distance: "남이섬" },
        { name: "남이섬 카페", cuisine: "카페", rating: 4.3, specialty: "커피, 빵", distance: "섬 내" },
        { name: "춘천닭갈비", cuisine: "한식", rating: 4.8, specialty: "닭갈비", distance: "차량 20분" },
      ]},
      { rank: 2, name: "소양강스카이워크", category: "전망·체험", description: "유리 바닥 전망대. 춘천 시내 조망.", tip: "스카이워크 + 짚와이어.", duration: "1~2시간", restaurants: [
        { name: "춘천닭갈비", cuisine: "한식", rating: 4.8, specialty: "닭갈비", distance: "명동" },
        { name: "삼천동순두부", cuisine: "한식", rating: 4.6, specialty: "순두부", distance: "삼천동" },
        { name: "스카이워크 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "스카이워크" },
      ]},
      { rank: 3, name: "구곡폭포", category: "자연", description: "소양강변 8단 폭포. 계곡 산책.", tip: "여름 피서지.", duration: "1~2시간", restaurants: [
        { name: "구곡폭포 메밀", cuisine: "한식", rating: 4.3, specialty: "메밀국수", distance: "폭포 근처" },
        { name: "막국수", cuisine: "강원향토", rating: 4.5, specialty: "막국수", distance: "춘천시내" },
        { name: "춘천닭갈비", cuisine: "한식", rating: 4.8, specialty: "닭갈비", distance: "차량 15분" },
      ]},
      { rank: 4, name: "춘천명동", category: "쇼핑·거리", description: "닭갈비 거리와 쇼핑.", tip: "저녁 닭갈비.", duration: "2~3시간", restaurants: [
        { name: "춘천닭갈비", cuisine: "한식", rating: 4.8, specialty: "닭갈비", distance: "명동" },
        { name: "막국수", cuisine: "강원향토", rating: 4.5, specialty: "막국수", distance: "명동" },
        { name: "춘천호수병", cuisine: "디저트", rating: 4.7, specialty: "호수병", distance: "명동" },
      ]},
      { rank: 5, name: "의암호", category: "호수·자연", description: "아름다운 호수. 유람선과 산책.", tip: "일몰 유람선.", duration: "1~2시간", restaurants: [
        { name: "춘천호수병", cuisine: "디저트", rating: 4.7, specialty: "호수병", distance: "의암호" },
        { name: "의암호 횟집", cuisine: "해산물", rating: 4.4, specialty: "민물매운탕", distance: "호수" },
        { name: "춘천닭갈비", cuisine: "한식", rating: 4.8, specialty: "닭갈비", distance: "차량 10분" },
      ]},
    ],
  },
  포항: {
    name: "포항",
    description: "동해의 항구 도시, 호미곶 일출과 철강산업의 도시",
    attractions: [
      { rank: 1, name: "호미곶", category: "일출·해안", description: "한반도 최동단, 새해 첫 일출 성지.", tip: "새해·일출 시즌은 혼잡.", duration: "2~3시간", restaurants: [
        { name: "호미곶 해물", cuisine: "해산물", rating: 4.5, specialty: "물회, 회", distance: "호미곶" },
        { name: "구룡포 과메기", cuisine: "향토음식", rating: 4.7, specialty: "과메기", distance: "구룡포" },
        { name: "영일대 횟집", cuisine: "해산물", rating: 4.4, specialty: "활어회", distance: "영일대" },
      ]},
      { rank: 2, name: "영일대해수욕장", category: "해변", description: "포항 대표 해변. 스페이스워크 조형물.", tip: "스페이스워크 야경.", duration: "2~3시간", restaurants: [
        { name: "영일대 해산물", cuisine: "해산물", rating: 4.4, specialty: "회, 조개구이", distance: "해변" },
        { name: "쌍벽포장마차", cuisine: "분식", rating: 4.5, specialty: "떡볶이, 순대", distance: "시내" },
        { name: "포항 물회", cuisine: "해산물", rating: 4.6, specialty: "물회", distance: "영일대" },
      ]},
      { rank: 3, name: "스페이스워크", category: "랜드마크", description: "철강 산업을 모티브로 한 거대 조형물.", tip: "야경이 아름답습니다.", duration: "1시간", restaurants: [
        { name: "영일대 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "영일대" },
        { name: "포항 해물탕", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "근처" },
        { name: "구룡포 과메기", cuisine: "향토음식", rating: 4.7, specialty: "과메기", distance: "차량 30분" },
      ]},
      { rank: 4, name: "구룡포", category: "항구·마을", description: "과메기와 근대 건축물이 있는 항구 마을.", tip: "겨울 과메기 시즌.", duration: "2~3시간", restaurants: [
        { name: "구룡포 과메기", cuisine: "향토음식", rating: 4.7, specialty: "과메기", distance: "구룡포" },
        { name: "일본 가옥 카페", cuisine: "카페", rating: 4.4, specialty: "커피, 디저트", distance: "마을" },
        { name: "항구 회센터", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "항구" },
      ]},
      { rank: 5, name: "포스코역사박물관", category: "박물관", description: "철강 산업의 역사를 보여주는 박물관.", tip: "실내 관람.", duration: "1~2시간", restaurants: [
        { name: "포항 돼지국밥", cuisine: "한식", rating: 4.5, specialty: "돼지국밥", distance: "시내" },
        { name: "쌍벽포장마차", cuisine: "분식", rating: 4.5, specialty: "떡볶이", distance: "시내" },
        { name: "영일대 해산물", cuisine: "해산물", rating: 4.4, specialty: "회", distance: "차량 10분" },
      ]},
    ],
  },
  안동: {
    name: "안동",
    description: "유네스코 세계유산 하회마을, 한국 전통문화의 수도",
    attractions: [
      { rank: 1, name: "하회마을", category: "유네스코·마을", description: "600년 전통 민속마을. 병산서원과 함께.", tip: "민박 체험 추천.", duration: "반나절~1일", restaurants: [
        { name: "하회 찐빵", cuisine: "향토음식", rating: 4.6, specialty: "찐빵", distance: "마을" },
        { name: "안동찜닭", cuisine: "한식", rating: 4.7, specialty: "안동찜닭", distance: "마을" },
        { name: "하회 한정식", cuisine: "한정식", rating: 4.5, specialty: "허브정식", distance: "마을" },
      ]},
      { rank: 2, name: "병산서원", category: "유네스코·서원", description: "조선 시대 대표 서원. 유교 문화의 정수.", tip: "하회마을과 함께.", duration: "1~2시간", restaurants: [
        { name: "하회 찐빵", cuisine: "향토음식", rating: 4.6, specialty: "찐빵", distance: "도보 5분" },
        { name: "서원 한정식", cuisine: "한정식", rating: 4.4, specialty: "한정식", distance: "근처" },
        { name: "안동찜닭", cuisine: "한식", rating: 4.7, specialty: "찜닭", distance: "차량 10분" },
      ]},
      { rank: 3, name: "월영교", category: "랜드마크", description: "안동호 위 아름다운 목재 다리. 야경 명소.", tip: "저녁 조명 추천.", duration: "1시간", restaurants: [
        { name: "안동찜닭", cuisine: "한식", rating: 4.7, specialty: "안동찜닭", distance: "시내" },
        { name: "안동 간고등어", cuisine: "한식", rating: 4.5, specialty: "간고등어", distance: "시내" },
        { name: "월영교 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "교 근처" },
      ]},
      { rank: 4, name: "도산서원", category: "서원·역사", description: "퇴계 이황 선생을 기리는 서원.", tip: "유교 문화 체험.", duration: "1~2시간", restaurants: [
        { name: "도산서원 한정식", cuisine: "한정식", rating: 4.4, specialty: "한정식", distance: "서원" },
        { name: "안동찜닭", cuisine: "한식", rating: 4.7, specialty: "찜닭", distance: "차량 15분" },
        { name: "안동 소주", cuisine: "주점", rating: 4.3, specialty: "안동소주, 안주", distance: "시내" },
      ]},
      { rank: 5, name: "안동민속박물관", category: "박물관", description: "안동 지역 민속 문화를 한눈에.", tip: "실내 관람.", duration: "1~2시간", restaurants: [
        { name: "안동찜닭", cuisine: "한식", rating: 4.7, specialty: "안동찜닭", distance: "시내" },
        { name: "안동 간고등어", cuisine: "한식", rating: 4.5, specialty: "간고등어", distance: "시내" },
        { name: "하회 찐빵", cuisine: "향토음식", rating: 4.6, specialty: "찐빵", distance: "차량 20분" },
      ]},
    ],
  },
  통영: {
    name: "통영",
    description: "케이블카와 미륵산, 동피랑 벽화마을의 남해 관광 도시",
    attractions: [
      { rank: 1, name: "통영케이블카", category: "전망·체험", description: "한려수도 전경을 내려다보는 케이블카.", tip: "일몰 시간 추천.", duration: "2~3시간", restaurants: [
        { name: "통영 충무김밥", cuisine: "분식", rating: 4.6, specialty: "충무김밥", distance: "충무" },
        { name: "통영 굴", cuisine: "해산물", rating: 4.7, specialty: "굴보쌈, 굴전", distance: "항구" },
        { name: "케이블카 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "정상" },
      ]},
      { rank: 2, name: "동피랑벽화마을", category: "문화·마을", description: "벽화와 골목길이 아름다운 언덕 마을.", tip: "편한 신발 필수.", duration: "1~2시간", restaurants: [
        { name: "동피랑 카페", cuisine: "카페", rating: 4.5, specialty: "커피, 디저트", distance: "마을" },
        { name: "통영 굴", cuisine: "해산물", rating: 4.7, specialty: "굴보쌈", distance: "도보 10분" },
        { name: "통영 해물", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "항구" },
      ]},
      { rank: 3, name: "미륵산", category: "산·사찰", description: "통영의 상징. 미륵대불과 전망.", tip: "케이블카 이용.", duration: "2~3시간", restaurants: [
        { name: "미륵산 산채", cuisine: "한식", rating: 4.3, specialty: "산채정식", distance: "산 입구" },
        { name: "통영 굴", cuisine: "해산물", rating: 4.7, specialty: "굴", distance: "차량 15분" },
        { name: "충무김밥", cuisine: "분식", rating: 4.6, specialty: "충무김밥", distance: "충무" },
      ]},
      { rank: 4, name: "통영항", category: "항구·시장", description: "활어회와 굴, 해산물의 천국.", tip: "아침 활어회.", duration: "1~2시간", restaurants: [
        { name: "통영 굴", cuisine: "해산물", rating: 4.7, specialty: "굴보쌈", distance: "항구" },
        { name: "통영 회센터", cuisine: "해산물", rating: 4.5, specialty: "활어회", distance: "항구" },
        { name: "통영 해물탕", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "항구" },
      ]},
      { rank: 5, name: "한려수도", category: "자연·바다", description: "아름다운 섬과 바다 풍경. 유람선 체험.", tip: "유람선 예약.", duration: "2~3시간", restaurants: [
        { name: "유람선 해물", cuisine: "해산물", rating: 4.3, specialty: "회", distance: "항구" },
        { name: "통영 굴", cuisine: "해산물", rating: 4.7, specialty: "굴", distance: "항구" },
        { name: "충무김밥", cuisine: "분식", rating: 4.6, specialty: "충무김밥", distance: "충무" },
      ]},
    ],
  },
  목포: {
    name: "목포",
    description: "서남해의 관문, 유달산과 평화광장, 해산물의 도시",
    attractions: [
      { rank: 1, name: "유달산", category: "전망·공원", description: "목포 시내와 항구를 한눈에. 야경 명소.", tip: "케이블카 이용.", duration: "1~2시간", restaurants: [
        { name: "목포 해물", cuisine: "해산물", rating: 4.5, specialty: "홍어, 회", distance: "항구" },
        { name: "유달산 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "정상" },
        { name: "목포 짬뽕", cuisine: "중식", rating: 4.4, specialty: "목포 짬뽕", distance: "시내" },
      ]},
      { rank: 2, name: "갓바위", category: "해안·전망", description: "바다 위 기암괴석. 일출·일몰 명소.", tip: "일출 추천.", duration: "1~2시간", restaurants: [
        { name: "갓바위 해산물", cuisine: "해산물", rating: 4.4, specialty: "회, 조개구이", distance: "근처" },
        { name: "목포 해물", cuisine: "해산물", rating: 4.5, specialty: "홍어", distance: "차량 20분" },
        { name: "육대장", cuisine: "한식", rating: 4.6, specialty: "육대장", distance: "시내" },
      ]},
      { rank: 3, name: "목포근대역사관", category: "박물관", description: "일제강점기 근대 역사를 보여주는 박물관.", tip: "실내 관람.", duration: "1~2시간", restaurants: [
        { name: "목포 짬뽕", cuisine: "중식", rating: 4.4, specialty: "짬뽕", distance: "시내" },
        { name: "육대장", cuisine: "한식", rating: 4.6, specialty: "육대장", distance: "시내" },
        { name: "근대역사관 카페", cuisine: "카페", rating: 4.2, specialty: "커피", distance: "근처" },
      ]},
      { rank: 4, name: "평화광장", category: "광장·야경", description: "목포항과 대교 야경. 축제 장소.", tip: "저녁 방문.", duration: "1~2시간", restaurants: [
        { name: "목포 해물", cuisine: "해산물", rating: 4.5, specialty: "회, 홍어", distance: "항구" },
        { name: "평화광장 푸드", cuisine: "길거리음식", rating: 4.3, specialty: "분식", distance: "광장" },
        { name: "목포 짬뽕", cuisine: "중식", rating: 4.4, specialty: "짬뽕", distance: "시내" },
      ]},
      { rank: 5, name: "목포수산시장", category: "시장·먹거리", description: "신선한 해산물과 목포 향토음식.", tip: "아침 시장.", duration: "1~2시간", restaurants: [
        { name: "수산시장 회", cuisine: "해산물", rating: 4.5, specialty: "활어회", distance: "시장" },
        { name: "목포 홍어", cuisine: "해산물", rating: 4.4, specialty: "홍어", distance: "시장" },
        { name: "육대장", cuisine: "한식", rating: 4.6, specialty: "육대장", distance: "도보 10분" },
      ]},
    ],
  },
  순천: {
    name: "순천",
    description: "순천만 갈대와 정남진, 생태관광의 메카",
    attractions: [
      { rank: 1, name: "순천만국가정원", category: "자연·정원", description: "세계 5대 연안습지. 갈대와 노을이 아름답습니다.", tip: "일몰 시간 추천.", duration: "3~4시간", restaurants: [
        { name: "순천만 꼬막", cuisine: "해산물", rating: 4.6, specialty: "꼬막무침", distance: "정원 근처" },
        { name: "순천만 밥상", cuisine: "한식", rating: 4.4, specialty: "갈대밭 밥상", distance: "정원" },
        { name: "순천 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "시내" },
      ]},
      { rank: 2, name: "낙안읍성", category: "역사·마을", description: "조선 시대 성곽과 민속마을.", tip: "민속 공연 확인.", duration: "2~3시간", restaurants: [
        { name: "낙안읍성 한정식", cuisine: "한정식", rating: 4.4, specialty: "향토정식", distance: "읍성" },
        { name: "순천 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "차량 15분" },
        { name: "읍성 찐빵", cuisine: "향토음식", rating: 4.3, specialty: "찐빵", distance: "읍성" },
      ]},
      { rank: 3, name: "선암사", category: "사찰·유네스코", description: "유네스코 세계문화유산. 바위 절벽 위 사찰.", tip: "일출 명소.", duration: "2~3시간", restaurants: [
        { name: "선암사 템플스테이", cuisine: "사찰음식", rating: 4.5, specialty: "사찰음식", distance: "사찰" },
        { name: "순천 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "차량 20분" },
        { name: "선암사 산채", cuisine: "한식", rating: 4.3, specialty: "산채정식", distance: "입구" },
      ]},
      { rank: 4, name: "정남진", category: "강·자연", description: "섬진강과 둔치 공원. 유람선.", tip: "유람선 체험.", duration: "1~2시간", restaurants: [
        { name: "정남진 민물매운탕", cuisine: "한식", rating: 4.5, specialty: "민물매운탕", distance: "정남진" },
        { name: "순천 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "차량 10분" },
        { name: "섬진강 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "둔치" },
      ]},
      { rank: 5, name: "순천 드라마세트장", category: "테마·문화", description: "SBS 드라마 촬영지. 1970~80년대 거리.", tip: "포토존.", duration: "1~2시간", restaurants: [
        { name: "세트장 분식", cuisine: "분식", rating: 4.2, specialty: "떡볶이", distance: "세트장" },
        { name: "순천 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "차량 10분" },
        { name: "순천만 꼬막", cuisine: "해산물", rating: 4.6, specialty: "꼬막", distance: "차량 15분" },
      ]},
    ],
  },
  울산: {
    name: "울산",
    description: "대왕암과 간절스님, 공업과 자연이 공존하는 동해 도시",
    attractions: [
      { rank: 1, name: "대왕암공원", category: "해안·공원", description: "바다 위 기암과 등대. 울산 대표 명소.", tip: "일출·일몰 추천.", duration: "2~3시간", restaurants: [
        { name: "대왕암 해물", cuisine: "해산물", rating: 4.5, specialty: "회, 조개구이", distance: "공원" },
        { name: "울산 언양불고기", cuisine: "한식", rating: 4.7, specialty: "언양불고기", distance: "언양" },
        { name: "간절곶 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "근처" },
      ]},
      { rank: 2, name: "간절스님", category: "사찰·해안", description: "바다를 향한 기도의 성지.", tip: "일출 명소.", duration: "1~2시간", restaurants: [
        { name: "간절곶 해물", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "근처" },
        { name: "울산 회", cuisine: "해산물", rating: 4.5, specialty: "활어회", distance: "항구" },
        { name: "울산 언양불고기", cuisine: "한식", rating: 4.7, specialty: "불고기", distance: "언양" },
      ]},
      { rank: 3, name: "울산대공원", category: "공원·동물원", description: "대규모 도시 공원과 동물원.", tip: "가족 여행.", duration: "반나절", restaurants: [
        { name: "대공원 푸드코트", cuisine: "다양", rating: 4.2, specialty: "분식, 한식", distance: "공원" },
        { name: "울산 언양불고기", cuisine: "한식", rating: 4.7, specialty: "불고기", distance: "언양" },
        { name: "울산 돼지국밥", cuisine: "한식", rating: 4.4, specialty: "돼지국밥", distance: "시내" },
      ]},
      { rank: 4, name: "태화강", category: "강·공원", description: "울산 시민의 휴식처. 국가정원.", tip: "벚꽃 시즌.", duration: "1~2시간", restaurants: [
        { name: "태화강 카페", cuisine: "카페", rating: 4.4, specialty: "브런치", distance: "강변" },
        { name: "울산 돼지국밥", cuisine: "한식", rating: 4.4, specialty: "돼지국밥", distance: "시내" },
        { name: "울산 회", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "항구" },
      ]},
      { rank: 5, name: "울산박물관", category: "박물관", description: "울산의 역사와 문화.", tip: "실내 관람.", duration: "1~2시간", restaurants: [
        { name: "울산 언양불고기", cuisine: "한식", rating: 4.7, specialty: "불고기", distance: "언양" },
        { name: "울산 돼지국밥", cuisine: "한식", rating: 4.4, specialty: "국밥", distance: "시내" },
        { name: "박물관 카페", cuisine: "카페", rating: 4.2, specialty: "커피", distance: "근처" },
      ]},
    ],
  },
  광주: {
    name: "광주",
    description: "무등산과 5·18 민주화, 예술과 미식의 도시",
    attractions: [
      { rank: 1, name: "무등산", category: "등산·자연", description: "광주의 상징. 주상절리와 정상 전망.", tip: "케이블카 이용.", duration: "반나절", restaurants: [
        { name: "무등산 보리밥", cuisine: "한식", rating: 4.5, specialty: "보리밥", distance: "산 입구" },
        { name: "송정 떡갈비", cuisine: "한식", rating: 4.7, specialty: "떡갈비", distance: "송정" },
        { name: "무등산 산채", cuisine: "한식", rating: 4.4, specialty: "산채정식", distance: "입구" },
      ]},
      { rank: 2, name: "양림동", category: "역사·마을", description: "근대 기독교 문화와 한옥 마을.", tip: "편안한 산책.", duration: "1~2시간", restaurants: [
        { name: "양림동 카페", cuisine: "카페", rating: 4.5, specialty: "브런치", distance: "마을" },
        { name: "광주 한정식", cuisine: "한정식", rating: 4.4, specialty: "한정식", distance: "근처" },
        { name: "송정 떡갈비", cuisine: "한식", rating: 4.7, specialty: "떡갈비", distance: "송정" },
      ]},
      { rank: 3, name: "518민주광장", category: "역사·기념", description: "5·18 민주화운동 기념 공간.", tip: "국립518민주묘지 함께.", duration: "1~2시간", restaurants: [
        { name: "광주 송정 떡갈비", cuisine: "한식", rating: 4.7, specialty: "떡갈비", distance: "송정" },
        { name: "광주 육전", cuisine: "한식", rating: 4.5, specialty: "육전", distance: "시내" },
        { name: "민주광장 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "근처" },
      ]},
      { rank: 4, name: "국립아시아문화전당", category: "문화·예술", description: "아시아 문화 예술의 중심.", tip: "전시 확인.", duration: "2~3시간", restaurants: [
        { name: "ACC 카페", cuisine: "카페", rating: 4.4, specialty: "브런치", distance: "전당" },
        { name: "송정 떡갈비", cuisine: "한식", rating: 4.7, specialty: "떡갈비", distance: "송정" },
        { name: "충장로 분식", cuisine: "분식", rating: 4.3, specialty: "떡볶이", distance: "충장로" },
      ]},
      { rank: 5, name: "충장로", category: "쇼핑·거리", description: "광주 최대 번화가. 쇼핑과 먹거리.", tip: "저녁 활기.", duration: "2~3시간", restaurants: [
        { name: "충장로 분식", cuisine: "분식", rating: 4.3, specialty: "떡볶이, 순대", distance: "충장로" },
        { name: "광주 육전", cuisine: "한식", rating: 4.5, specialty: "육전", distance: "충장로" },
        { name: "송정 떡갈비", cuisine: "한식", rating: 4.7, specialty: "떡갈비", distance: "송정" },
      ]},
    ],
  },
  수원: {
    name: "수원",
    description: "화성과 삼성, 전통과 IT가 공존하는 경기 남부 중심 도시",
    attractions: [
      { rank: 1, name: "수원화성", category: "유네스코·성곽", description: "조선 시대 성곽. 화성행궁과 함께.", tip: "화성어차 이용.", duration: "3~4시간", restaurants: [
        { name: "수원왕갈비", cuisine: "한식", rating: 4.7, specialty: "왕갈비", distance: "화성" },
        { name: "수원통닭", cuisine: "치킨", rating: 4.6, specialty: "통닭", distance: "행궁" },
        { name: "화성 한정식", cuisine: "한정식", rating: 4.4, specialty: "한정식", distance: "행궁" },
      ]},
      { rank: 2, name: "화성행궁", category: "역사·궁궐", description: "조선 왕실의 임시 거처.", tip: "수원화성과 함께.", duration: "1~2시간", restaurants: [
        { name: "수원통닭", cuisine: "치킨", rating: 4.6, specialty: "통닭", distance: "행궁" },
        { name: "수원왕갈비", cuisine: "한식", rating: 4.7, specialty: "왕갈비", distance: "도보 5분" },
        { name: "행궁 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "행궁" },
      ]},
      { rank: 3, name: "행리단길", category: "카페·거리", description: "수원화성 근처 감성 거리.", tip: "카페 투어.", duration: "1~2시간", restaurants: [
        { name: "행리단길 카페", cuisine: "카페", rating: 4.5, specialty: "디저트", distance: "거리" },
        { name: "수원왕갈비", cuisine: "한식", rating: 4.7, specialty: "왕갈비", distance: "도보 5분" },
        { name: "수원통닭", cuisine: "치킨", rating: 4.6, specialty: "통닭", distance: "도보 10분" },
      ]},
      { rank: 4, name: "광교호", category: "호수·공원", description: "인공 호수와 산책로. 야경.", tip: "일몰 추천.", duration: "1~2시간", restaurants: [
        { name: "광교호 카페", cuisine: "카페", rating: 4.4, specialty: "브런치", distance: "호수" },
        { name: "광교 한정식", cuisine: "한정식", rating: 4.3, specialty: "한정식", distance: "광교" },
        { name: "수원왕갈비", cuisine: "한식", rating: 4.7, specialty: "왕갈비", distance: "차량 15분" },
      ]},
      { rank: 5, name: "수원시립아이파크박물관", category: "박물관", description: "수원의 역사와 문화.", tip: "실내 관람.", duration: "1~2시간", restaurants: [
        { name: "수원왕갈비", cuisine: "한식", rating: 4.7, specialty: "왕갈비", distance: "차량 10분" },
        { name: "수원통닭", cuisine: "치킨", rating: 4.6, specialty: "통닭", distance: "시내" },
        { name: "수원 냉면", cuisine: "한식", rating: 4.4, specialty: "냉면", distance: "시내" },
      ]},
    ],
  },
  담양: {
    name: "담양",
    description: "죽녹원과 메타세쿼이아, 대나무의 고장",
    attractions: [
      { rank: 1, name: "죽녹원", category: "정원·자연", description: "대나무 숲과 정원. 힐링 명소.", tip: "아침 방문 추천.", duration: "2~3시간", restaurants: [
        { name: "죽녹원 대나무", cuisine: "한식", rating: 4.5, specialty: "대나무 밥", distance: "죽녹원" },
        { name: "담양 떡갈비", cuisine: "한식", rating: 4.6, specialty: "떡갈비", distance: "시내" },
        { name: "죽녹원 카페", cuisine: "카페", rating: 4.4, specialty: "대나무 커피", distance: "근처" },
      ]},
      { rank: 2, name: "메타세쿼이아길", category: "자연·도로", description: "4km 메타세쿼이아 가로수길.", tip: "가을 단풍.", duration: "1~2시간", restaurants: [
        { name: "메타세쿼이아 카페", cuisine: "카페", rating: 4.5, specialty: "커피, 빵", distance: "길" },
        { name: "담양 떡갈비", cuisine: "한식", rating: 4.6, specialty: "떡갈비", distance: "차량 10분" },
        { name: "담양 순대", cuisine: "향토음식", rating: 4.4, specialty: "순대", distance: "시내" },
      ]},
      { rank: 3, name: "관방제림", category: "자연·숲", description: "천연기념물 수령 300년 숲.", tip: "산책로.", duration: "1~2시간", restaurants: [
        { name: "관방제림 한정식", cuisine: "한정식", rating: 4.3, specialty: "향토정식", distance: "근처" },
        { name: "담양 떡갈비", cuisine: "한식", rating: 4.6, specialty: "떡갈비", distance: "시내" },
        { name: "담양 순대", cuisine: "향토음식", rating: 4.4, specialty: "순대", distance: "시내" },
      ]},
      { rank: 4, name: "소쇄원", category: "정원·유적", description: "조선 시대 대표 정원.", tip: "고즈넉한 분위기.", duration: "1~2시간", restaurants: [
        { name: "소쇄원 한정식", cuisine: "한정식", rating: 4.4, specialty: "한정식", distance: "근처" },
        { name: "담양 떡갈비", cuisine: "한식", rating: 4.6, specialty: "떡갈비", distance: "차량 10분" },
        { name: "담양 순대", cuisine: "향토음식", rating: 4.4, specialty: "순대", distance: "시내" },
      ]},
      { rank: 5, name: "담양 창평", category: "마을·문화", description: "전통 마을과 창평 슬로시티.", tip: "슬로우 여행.", duration: "2~3시간", restaurants: [
        { name: "창평 한정식", cuisine: "한정식", rating: 4.3, specialty: "향토정식", distance: "창평" },
        { name: "담양 떡갈비", cuisine: "한식", rating: 4.6, specialty: "떡갈비", distance: "차량 15분" },
        { name: "창평 카페", cuisine: "카페", rating: 4.4, specialty: "커피", distance: "마을" },
      ]},
    ],
  },
  거제: {
    name: "거제",
    description: "외도와 바람의언덕, 남해의 아름다운 섬",
    attractions: [
      { rank: 1, name: "외도", category: "섬·자연", description: "보타니아 정원과 아일랜드 리조트.", tip: "유람선 예약.", duration: "반나절", restaurants: [
        { name: "외도 해산물", cuisine: "해산물", rating: 4.5, specialty: "회, 조개구이", distance: "외도" },
        { name: "거제 멸치", cuisine: "향토음식", rating: 4.4, specialty: "멸치정식", distance: "항구" },
        { name: "외도 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "섬" },
      ]},
      { rank: 2, name: "바람의언덕", category: "전망·자연", description: "풍력발전기와 바다 전망.", tip: "일몰 추천.", duration: "1~2시간", restaurants: [
        { name: "바람의언덕 카페", cuisine: "카페", rating: 4.5, specialty: "커피, 디저트", distance: "언덕" },
        { name: "거제 멸치", cuisine: "향토음식", rating: 4.4, specialty: "멸치", distance: "차량 15분" },
        { name: "거제 해산물", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "항구" },
      ]},
      { rank: 3, name: "해금강", category: "해안·절벽", description: "기암괴석과 바다. 거제 8경.", tip: "유람선.", duration: "1~2시간", restaurants: [
        { name: "해금강 해산물", cuisine: "해산물", rating: 4.4, specialty: "회", distance: "해금강" },
        { name: "거제 멸치", cuisine: "향토음식", rating: 4.4, specialty: "멸치정식", distance: "근처" },
        { name: "해금강 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "근처" },
      ]},
      { rank: 4, name: "거제포로수변공원", category: "공원·야경", description: "해상 케이블카와 야경.", tip: "야경 추천.", duration: "1~2시간", restaurants: [
        { name: "포로수변 해산물", cuisine: "해산물", rating: 4.4, specialty: "회", distance: "공원" },
        { name: "거제 멸치", cuisine: "향토음식", rating: 4.4, specialty: "멸치", distance: "시내" },
        { name: "케이블카 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "케이블카" },
      ]},
      { rank: 5, name: "학림사", category: "사찰·유적", description: "거제 최고(最古)의 사찰.", tip: "고즈넉한 분위기.", duration: "1~2시간", restaurants: [
        { name: "학림사 템플스테이", cuisine: "사찰음식", rating: 4.4, specialty: "사찰음식", distance: "사찰" },
        { name: "거제 멸치", cuisine: "향토음식", rating: 4.4, specialty: "멸치", distance: "차량 15분" },
        { name: "거제 해산물", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "항구" },
      ]},
    ],
  },
};

const REGION_ALIASES = {
  "서울특별시": "서울", "서울시": "서울", seoul: "서울",
  "부산광역시": "부산", "부산시": "부산", busan: "부산",
  "제주특별자치도": "제주", "제주도": "제주", jeju: "제주",
  "경주시": "경주", gyeongju: "경주",
  "전주시": "전주", jeonju: "전주",
  "강릉시": "강릉", gangneung: "강릉",
  "여수시": "여수", yeosu: "여수",
  "속초시": "속초", sokcho: "속초",
  "대구광역시": "대구", "대구시": "대구", daegu: "대구",
  "인천광역시": "인천", "인천시": "인천", incheon: "인천",
  "춘천시": "춘천", chuncheon: "춘천",
  "포항시": "포항", pohang: "포항",
  "안동시": "안동", andong: "안동",
  "통영시": "통영", tongyeong: "통영",
  "목포시": "목포", mokpo: "목포",
  "순천시": "순천", suncheon: "순천",
  "울산광역시": "울산", "울산시": "울산", ulsan: "울산",
  "광주광역시": "광주", "광주시": "광주", gwangju: "광주",
  "수원시": "수원", suwon: "수원",
  "담양군": "담양", damyang: "담양",
  "거제시": "거제", geoje: "거제",
};

function findRegionKey(name) {
  if (REGIONS[name]) return name;
  for (const [key, region] of Object.entries(REGIONS)) {
    if (region.name === name) return key;
  }
  return REGION_ALIASES[name] || null;
}

function searchRegions(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results = new Set();

  for (const [key, region] of Object.entries(REGIONS)) {
    if (key.includes(q) || region.name.includes(q) || region.description.includes(q)) {
      results.add(key);
    }
  }

  for (const [alias, key] of Object.entries(REGION_ALIASES)) {
    if (alias.toLowerCase().includes(q) && REGIONS[key]) {
      results.add(key);
    }
  }

  return Array.from(results).map((key) => REGIONS[key]);
}

function getAllRegionNames() {
  return Object.keys(REGIONS);
}
