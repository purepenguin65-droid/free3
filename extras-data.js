const REGION_EXTRAS = {
  서울: [
    { name: "인사동", category: "문화·거리", description: "전통 공예와 갤러리, 골목 카페가 어우러진 문화 거리.", tip: "주말 보행자 전용.", duration: "1~2시간", restaurants: [
      { name: "인사동 쌈지길", cuisine: "한식", rating: 4.4, specialty: "전통차, 한과", distance: "인사동" },
      { name: "종로3가 떡볶이", cuisine: "분식", rating: 4.3, specialty: "떡볶이", distance: "종로" },
    ]},
    { name: "DDP", category: "건축·전시", description: "자하 하디드 설계의 미래지향적 복합 문화 공간.", tip: "야경과 LED 장미.", duration: "1~2시간", restaurants: [
      { name: "동대문 패션타운", cuisine: "다양", rating: 4.2, specialty: "분식, 한식", distance: "DDP 근처" },
      { name: "을지로 노가리", cuisine: "주점", rating: 4.4, specialty: "노가리, 치킨", distance: "을지로" },
    ]},
    { name: "창덕궁", category: "역사·궁궐", description: "UNESCO 세계문화유산. 후원이 아름다운 궁궐.", tip: "후원 guided tour 예약.", duration: "1~2시간", restaurants: [
      { name: "삼청동 수제비", cuisine: "한식", rating: 4.5, specialty: "수제비", distance: "삼청동" },
      { name: "북촌 차", cuisine: "카페", rating: 4.3, specialty: "전통차", distance: "북촌" },
    ]},
  ],
  부산: [
    { name: "광안리해수욕장", category: "해변·야경", description: "광안대교 야경이 아름다운 해변.", tip: "저녁 야경 추천.", duration: "2~3시간", restaurants: [
      { name: "광안리 횟집", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "광안리" },
      { name: "민락회센터", cuisine: "해산물", rating: 4.4, specialty: "민물매운탕", distance: "민락" },
    ]},
    { name: "해동용궁사", category: "사찰·해안", description: "바다 위 절벽에 지어진 아름다운 사찰.", tip: "일출·일몰 명소.", duration: "1~2시간", restaurants: [
      { name: "기장 국밥", cuisine: "한식", rating: 4.4, specialty: "돼지국밥", distance: "기장" },
      { name: "해동용궁 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "용궁사 근처" },
    ]},
    { name: "송정해수욕장", category: "해변·서핑", description: "서핑과 해변 산책을 즐기기 좋은 해변.", tip: "서핑 강습.", duration: "2~3시간", restaurants: [
      { name: "송정 씨앗호떡", cuisine: "길거리음식", rating: 4.5, specialty: "씨앗호떡", distance: "송정" },
      { name: "송정 밀면", cuisine: "밀면", rating: 4.4, specialty: "밀면", distance: "송정" },
    ]},
  ],
  제주: [
    { name: "섭지코지", category: "해안·자연", description: "성산일출봉 근처 드라마 촬영지. 등대와 초원.", tip: "성산일출봉과 함께.", duration: "1~2시간", restaurants: [
      { name: "섭지코지 해물", cuisine: "해산물", rating: 4.4, specialty: "전복죽", distance: "섭지코지" },
      { name: "성산 해녀식당", cuisine: "해산물", rating: 4.5, specialty: "해물탕", distance: "성산" },
    ]},
    { name: "천지연폭포", category: "폭포·자연", description: "서귀포 시내 중심의 아름다운 폭포.", tip: "저녁 조명.", duration: "1시간", restaurants: [
      { name: "서귀포 올레시장", cuisine: "시장음식", rating: 4.5, specialty: "회, 갈치", distance: "올레시장" },
      { name: "천지연 흑돼지", cuisine: "한식", rating: 4.6, specialty: "흑돼지", distance: "서귀포" },
    ]},
    { name: "월정리해변", category: "해변·카페", description: "에메랄드 바다와 카페 거리.", tip: "일몰 카페.", duration: "2~3시간", restaurants: [
      { name: "월정리 카페", cuisine: "카페", rating: 4.6, specialty: "핸드드립", distance: "월정리" },
      { name: "월정리 해물", cuisine: "해산물", rating: 4.4, specialty: "조개구이", distance: "해변" },
    ]},
  ],
  경주: [
    { name: "보문관광단지", category: "호수·휴양", description: "보문호와 놀이공원, 키즈월드.", tip: "유람선.", duration: "반나절", restaurants: [
      { name: "보문 한정식", cuisine: "한정식", rating: 4.4, specialty: "경주 한정식", distance: "보문" },
      { name: "충효당", cuisine: "한과", rating: 4.4, specialty: "경주 한과", distance: "보문" },
    ]},
    { name: "경주월드", category: "테마파크", description: "롤러코스터와 가족 놀이시설.", tip: "주말 혼잡.", duration: "반나절", restaurants: [
      { name: "경주월드 푸드", cuisine: "다양", rating: 4.2, specialty: "분식", distance: "경주월드" },
      { name: "교리김밥", cuisine: "분식", rating: 4.6, specialty: "경주김밥", distance: "시내" },
    ]},
    { name: "양동마을", category: "마을·문화", description: "전통 한옥과 벽화 마을.", tip: "조용한 산책.", duration: "1~2시간", restaurants: [
      { name: "양동 카페", cuisine: "카페", rating: 4.3, specialty: "커피", distance: "양동" },
      { name: "할매손칼국수", cuisine: "한식", rating: 4.5, specialty: "칼국수", distance: "시내" },
    ]},
  ],
  전주: [
    { name: "전주동물원", category: "동물원", description: "가족과 함께 즐기는 동물원.", tip: "주말 체험.", duration: "2~3시간", restaurants: [
      { name: "전주 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "시내" },
      { name: "베테랑", cuisine: "분식", rating: 4.6, specialty: "콩나물국밥", distance: "전주역" },
    ]},
    { name: "모악산", category: "등산·사찰", description: "전주 시내에서 가까운 명산. 적벽같.", tip: "등산로.", duration: "2~3시간", restaurants: [
      { name: "모악산 산채", cuisine: "한식", rating: 4.3, specialty: "산채정식", distance: "입구" },
      { name: "성미당", cuisine: "한식", rating: 4.8, specialty: "비빔밥", distance: "한옥마을" },
    ]},
    { name: "전주천", category: "강·산책", description: "도심 속 산책로와 자전거길.", tip: "저녁 산책.", duration: "1~2시간", restaurants: [
      { name: "객사 콩나물국밥", cuisine: "한식", rating: 4.5, specialty: "콩나물국밥", distance: "객사" },
      { name: "전주교동짬뽕", cuisine: "중식", rating: 4.4, specialty: "짬뽕", distance: "교동" },
    ]},
  ],
  강릉: [
    { name: "오죽헌", category: "역사·유적", description: "신사임당과 율곡 이이 생가.", tip: "메타세쿼이아.", duration: "1~2시간", restaurants: [
      { name: "강릉 커피", cuisine: "카페", rating: 4.5, specialty: "커피", distance: "시내" },
      { name: "초당순두부", cuisine: "한식", rating: 4.5, specialty: "순두부", distance: "초당" },
    ]},
    { name: "사천진해변", category: "해변", description: "영화 촬영지로 유명한 조용한 해변.", tip: "일출.", duration: "1~2시간", restaurants: [
      { name: "사천진 해물", cuisine: "해산물", rating: 4.4, specialty: "회", distance: "사천진" },
      { name: "강릉 커피거리", cuisine: "카페", rating: 4.6, specialty: "핸드드립", distance: "안목" },
    ]},
    { name: "대관령양떼목장", category: "자연·체험", description: "초원과 양 떼, 목장 체험.", tip: "가족 여행.", duration: "2~3시간", restaurants: [
      { name: "대관령 감자옹심이", cuisine: "한식", rating: 4.5, specialty: "감자옹심이", distance: "대관령" },
      { name: "평창 메밀", cuisine: "한식", rating: 4.4, specialty: "메밀국수", distance: "평창" },
    ]},
  ],
  여수: [
    { name: "돌산공원", category: "공원·전망", description: "돌산대교와 바다 전망.", tip: "야경.", duration: "1~2시간", restaurants: [
      { name: "돌산갓김치", cuisine: "한식", rating: 4.6, specialty: "갓김치, 회", distance: "돌산" },
      { name: "게장집", cuisine: "해산물", rating: 4.8, specialty: "게장", distance: "여수항" },
    ]},
    { name: "여수낭만포차거리", category: "야경·먹거리", description: "밤바다와 포장마차 거리.", tip: "저녁 방문.", duration: "2~3시간", restaurants: [
      { name: "여수낙지", cuisine: "해산물", rating: 4.7, specialty: "낙지", distance: "거리" },
      { name: "종합수산시장", cuisine: "해산물", rating: 4.4, specialty: "회", distance: "여수항" },
    ]},
    { name: "진남관", category: "역사·유적", description: "이순신 장군 유적.", tip: "오동도 근처.", duration: "30분~1시간", restaurants: [
      { name: "충무김밥", cuisine: "분식", rating: 4.5, specialty: "충무김밥", distance: "충무" },
      { name: "여수 해물", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "시내" },
    ]},
  ],
  속초: [
    { name: "속초해랑전망대", category: "전망", description: "속초 시내와 바다 전망.", tip: "케이블카.", duration: "1~2시간", restaurants: [
      { name: "속초 닭강정", cuisine: "분식", rating: 4.8, specialty: "닭강정", distance: "중앙시장" },
      { name: "청초수물회", cuisine: "해산물", rating: 4.7, specialty: "물회", distance: "속초" },
    ]},
    { name: "신흥사", category: "사찰", description: "설악산 입구의 천년 고찰.", tip: "설악산과 함께.", duration: "1~2시간", restaurants: [
      { name: "설악산 산채", cuisine: "한식", rating: 4.4, specialty: "산채정식", distance: "입구" },
      { name: "황태회관", cuisine: "한식", rating: 4.6, specialty: "황태", distance: "속초" },
    ]},
    { name: "청초호", category: "호수·자연", description: "몽돌해변과 맑은 호수.", tip: "일몰.", duration: "1~2시간", restaurants: [
      { name: "청초수물회", cuisine: "해산물", rating: 4.7, specialty: "물회", distance: "청초호" },
      { name: "대포항", cuisine: "해산물", rating: 4.4, specialty: "대게", distance: "대포항" },
    ]},
  ],
  대구: [
    { name: "동성로", category: "쇼핑·거리", description: "대구 최대 번화가.", tip: "쇼핑·먹거리.", duration: "2~3시간", restaurants: [
      { name: "막창골목", cuisine: "한식", rating: 4.7, specialty: "막창", distance: "동성로" },
      { name: "성주식당", cuisine: "한식", rating: 4.5, specialty: "불고기", distance: "중앙로" },
    ]},
    { name: "대구근대골목", category: "역사·거리", description: "근대 건축과 골목 문화.", tip: "사진 명소.", duration: "1~2시간", restaurants: [
      { name: "근대골목 카페", cuisine: "카페", rating: 4.4, specialty: "브런치", distance: "골목" },
      { name: "동인동찜갈비", cuisine: "한식", rating: 4.8, specialty: "찜갈비", distance: "동인동" },
    ]},
    { name: "이월드", category: "테마파크", description: "83타워와 놀이기구.", tip: "야경.", duration: "반나절", restaurants: [
      { name: "E-월드 푸드", cuisine: "다양", rating: 4.2, specialty: "분식", distance: "E-월드" },
      { name: "봉산막창", cuisine: "한식", rating: 4.6, specialty: "막창", distance: "봉산동" },
    ]},
  ],
  인천: [
    { name: "을왕리해수욕장", category: "해변", description: "영종도 대표 해변.", tip: "공항 근처.", duration: "2~3시간", restaurants: [
      { name: "을왕리 조개구이", cuisine: "해산물", rating: 4.4, specialty: "조개구이", distance: "을왕리" },
      { name: "송도해수회", cuisine: "해산물", rating: 4.6, specialty: "회", distance: "송도" },
    ]},
    { name: "트리플스트리트", category: "쇼핑·거리", description: "송도 쇼핑·먹거리 거리.", tip: "브런치.", duration: "2~3시간", restaurants: [
      { name: "송도 카페", cuisine: "카페", rating: 4.5, specialty: "브런치", distance: "송도" },
      { name: "공화춘", cuisine: "중식", rating: 4.6, specialty: "짜장면", distance: "차이나타운" },
    ]},
    { name: "인천차이나타운", category: "문화·먹거리", description: "한국 최대 차이나타운.", tip: "공화춘.", duration: "1~2시간", restaurants: [
      { name: "공화춘", cuisine: "중식", rating: 4.6, specialty: "짜장면", distance: "차이나타운" },
      { name: "신포닭강정", cuisine: "분식", rating: 4.7, specialty: "닭강정", distance: "신포동" },
    ]},
  ],
  춘천: [
    { name: "강촌", category: "자연·레일", description: "레일바이크와 강촌역.", tip: "겨울연가.", duration: "2~3시간", restaurants: [
      { name: "강촌 닭갈비", cuisine: "한식", rating: 4.5, specialty: "닭갈비", distance: "강촌" },
      { name: "막국수", cuisine: "강원향토", rating: 4.5, specialty: "막국수", distance: "춘천" },
    ]},
    { name: "춘천호", category: "호수·자연", description: "유람선과 산책.", tip: "일몰.", duration: "1~2시간", restaurants: [
      { name: "춘천호수병", cuisine: "디저트", rating: 4.7, specialty: "호수병", distance: "의암호" },
      { name: "춘천닭갈비", cuisine: "한식", rating: 4.8, specialty: "닭갈비", distance: "명동" },
    ]},
    { name: "삼악산", category: "등산·전망", description: "의암호 전망과 케이블카.", tip: "전망대.", duration: "2~3시간", restaurants: [
      { name: "삼천동순두부", cuisine: "한식", rating: 4.6, specialty: "순두부", distance: "삼천동" },
      { name: "춘천닭갈비", cuisine: "한식", rating: 4.8, specialty: "닭갈비", distance: "명동" },
    ]},
  ],
  포항: [
    { name: "죽도시장", category: "시장·먹거리", description: "과메기와 해산물 시장.", tip: "겨울 과메기.", duration: "1~2시간", restaurants: [
      { name: "죽도시장 과메기", cuisine: "향토음식", rating: 4.6, specialty: "과메기", distance: "시장" },
      { name: "포항 물회", cuisine: "해산물", rating: 4.5, specialty: "물회", distance: "영일대" },
    ]},
    { name: "포항제철", category: "산업·전망", description: "야간 조명이 아름다운 제철소.", tip: "야경.", duration: "1시간", restaurants: [
      { name: "포항 돼지국밥", cuisine: "한식", rating: 4.5, specialty: "국밥", distance: "시내" },
      { name: "쌍벽포장마차", cuisine: "분식", rating: 4.5, specialty: "떡볶이", distance: "시내" },
    ]},
    { name: "연오랑세오랑", category: "해안·전설", description: "신라 왕과 공주 전설 장소.", tip: "일출.", duration: "1~2시간", restaurants: [
      { name: "호미곶 해물", cuisine: "해산물", rating: 4.5, specialty: "물회", distance: "호미곶" },
      { name: "구룡포 과메기", cuisine: "향토음식", rating: 4.7, specialty: "과메기", distance: "구룡포" },
    ]},
  ],
  안동: [
    { name: "안동찜닭골목", category: "먹거리", description: "안동찜닭 원조 거리.", tip: "점심.", duration: "1~2시간", restaurants: [
      { name: "안동찜닭", cuisine: "한식", rating: 4.7, specialty: "찜닭", distance: "골목" },
      { name: "안동 간고등어", cuisine: "한식", rating: 4.5, specialty: "간고등어", distance: "시내" },
    ]},
    { name: "안동댐", category: "자연·전망", description: "넓은 호수와 전망.", tip: "드라이브.", duration: "1~2시간", restaurants: [
      { name: "안동찜닭", cuisine: "한식", rating: 4.7, specialty: "찜닭", distance: "시내" },
      { name: "하회 찐빵", cuisine: "향토음식", rating: 4.6, specialty: "찐빵", distance: "하회" },
    ]},
    { name: "봉정사", category: "사찰", description: "고즈넉한 산사.", tip: "조용한 산책.", duration: "1~2시간", restaurants: [
      { name: "봉정사 템플스테이", cuisine: "사찰음식", rating: 4.4, specialty: "사찰음식", distance: "사찰" },
      { name: "안동찜닭", cuisine: "한식", rating: 4.7, specialty: "찜닭", distance: "시내" },
    ]},
  ],
  통영: [
    { name: "충무공원", category: "공원·역사", description: "이순신 장군 기념 공원.", tip: "통영항 근처.", duration: "1~2시간", restaurants: [
      { name: "통영 굴", cuisine: "해산물", rating: 4.7, specialty: "굴보쌈", distance: "항구" },
      { name: "충무김밥", cuisine: "분식", rating: 4.6, specialty: "충무김밥", distance: "충무" },
    ]},
    { name: "용화사", category: "사찰·자연", description: "산사와 숲길.", tip: "등산.", duration: "2~3시간", restaurants: [
      { name: "통영 해물", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "항구" },
      { name: "동피랑 카페", cuisine: "카페", rating: 4.5, specialty: "커피", distance: "동피랑" },
    ]},
    { name: "통영유달산", category: "전망", description: "통영 시내 전망.", tip: "케이블카.", duration: "1~2시간", restaurants: [
      { name: "통영 굴", cuisine: "해산물", rating: 4.7, specialty: "굴", distance: "항구" },
      { name: "통영 회", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "항구" },
    ]},
  ],
  목포: [
    { name: "유달산케이블카", category: "전망·체험", description: "유달산 정상 케이블카.", tip: "야경.", duration: "1~2시간", restaurants: [
      { name: "목포 해물", cuisine: "해산물", rating: 4.5, specialty: "홍어", distance: "항구" },
      { name: "육대장", cuisine: "한식", rating: 4.6, specialty: "육대장", distance: "시내" },
    ]},
    { name: "목포근대역사관", category: "박물관", description: "근대 역사 체험.", tip: "실내.", duration: "1~2시간", restaurants: [
      { name: "목포 짬뽕", cuisine: "중식", rating: 4.4, specialty: "짬뽕", distance: "시내" },
      { name: "목포 홍어", cuisine: "해산물", rating: 4.4, specialty: "홍어", distance: "시장" },
    ]},
    { name: "삼학도", category: "섬·자연", description: "다도해 섬 투어.", tip: "유람선.", duration: "2~3시간", restaurants: [
      { name: "삼학도 해산물", cuisine: "해산물", rating: 4.3, specialty: "회", distance: "삼학도" },
      { name: "목포 해물", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "항구" },
    ]},
  ],
  순천: [
    { name: "순천만습지", category: "자연·생태", description: "갈대밭과 갯벌 생태.", tip: "일몰.", duration: "2~3시간", restaurants: [
      { name: "순천만 꼬막", cuisine: "해산물", rating: 4.6, specialty: "꼬막", distance: "순천만" },
      { name: "순천 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "시내" },
    ]},
    { name: "순천드라마촬영장", category: "테마", description: "SBS 드라마 세트.", tip: "포토존.", duration: "1~2시간", restaurants: [
      { name: "순천 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "시내" },
      { name: "정남진 민물매운탕", cuisine: "한식", rating: 4.5, specialty: "민물매운탕", distance: "정남진" },
    ]},
    { name: "초연정", category: "정원·유적", description: "조선 시대 정원.", tip: "고즈넉.", duration: "1시간", restaurants: [
      { name: "순천 한정식", cuisine: "한정식", rating: 4.3, specialty: "향토정식", distance: "시내" },
      { name: "순천 떡갈비", cuisine: "한식", rating: 4.5, specialty: "떡갈비", distance: "시내" },
    ]},
  ],
  울산: [
    { name: "울산대왕암공원", category: "해안·공원", description: "기암과 등대.", tip: "일출.", duration: "2~3시간", restaurants: [
      { name: "대왕암 해물", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "공원" },
      { name: "울산 언양불고기", cuisine: "한식", rating: 4.7, specialty: "불고기", distance: "언양" },
    ]},
    { name: "울주반구대암각화", category: "유네스코·유적", description: "선사 시대 바위 그림.", tip: "예약.", duration: "1~2시간", restaurants: [
      { name: "울산 돼지국밥", cuisine: "한식", rating: 4.4, specialty: "국밥", distance: "시내" },
      { name: "울산 회", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "항구" },
    ]},
    { name: "간절곶", category: "일출·해안", description: "해돋이 명소.", tip: "새벽.", duration: "1~2시간", restaurants: [
      { name: "간절곶 해물", cuisine: "해산물", rating: 4.4, specialty: "해물탕", distance: "근처" },
      { name: "울산 언양불고기", cuisine: "한식", rating: 4.7, specialty: "불고기", distance: "언양" },
    ]},
  ],
  광주: [
    { name: "518민주광장", category: "역사·기념", description: "5·18 민주화운동 기념.", tip: "국립518민주묘지.", duration: "1~2시간", restaurants: [
      { name: "송정 떡갈비", cuisine: "한식", rating: 4.7, specialty: "떡갈비", distance: "송정" },
      { name: "광주 육전", cuisine: "한식", rating: 4.5, specialty: "육전", distance: "시내" },
    ]},
    { name: "국립아시아문화전당", category: "문화·예술", description: "아시아 문화 예술.", tip: "전시.", duration: "2~3시간", restaurants: [
      { name: "ACC 카페", cuisine: "카페", rating: 4.4, specialty: "브런치", distance: "전당" },
      { name: "충장로 분식", cuisine: "분식", rating: 4.3, specialty: "떡볶이", distance: "충장로" },
    ]},
    { name: "무등산케이블카", category: "전망·자연", description: "무등산 전망.", tip: "케이블카.", duration: "2~3시간", restaurants: [
      { name: "무등산 보리밥", cuisine: "한식", rating: 4.5, specialty: "보리밥", distance: "입구" },
      { name: "송정 떡갈비", cuisine: "한식", rating: 4.7, specialty: "떡갈비", distance: "송정" },
    ]},
  ],
  수원: [
    { name: "수원화성행궁", category: "역사·궁궐", description: "화성과 함께 둘러보는 행궁.", tip: "화성어차.", duration: "1~2시간", restaurants: [
      { name: "수원통닭", cuisine: "치킨", rating: 4.6, specialty: "통닭", distance: "행궁" },
      { name: "수원왕갈비", cuisine: "한식", rating: 4.7, specialty: "왕갈비", distance: "화성" },
    ]},
    { name: "광교호", category: "호수·공원", description: "호수 산책과 야경.", tip: "일몰.", duration: "1~2시간", restaurants: [
      { name: "광교 카페", cuisine: "카페", rating: 4.4, specialty: "브런치", distance: "광교" },
      { name: "수원왕갈비", cuisine: "한식", rating: 4.7, specialty: "왕갈비", distance: "화성" },
    ]},
    { name: "수원시립아이파크", category: "박물관", description: "수원 역사와 문화.", tip: "실내.", duration: "1~2시간", restaurants: [
      { name: "수원왕갈비", cuisine: "한식", rating: 4.7, specialty: "왕갈비", distance: "화성" },
      { name: "수원 냉면", cuisine: "한식", rating: 4.4, specialty: "냉면", distance: "시내" },
    ]},
  ],
  담양: [
    { name: "담양죽녹원", category: "정원·자연", description: "대나무 숲 산책.", tip: "아침.", duration: "2~3시간", restaurants: [
      { name: "죽녹원 대나무", cuisine: "한식", rating: 4.5, specialty: "대나무 밥", distance: "죽녹원" },
      { name: "담양 떡갈비", cuisine: "한식", rating: 4.6, specialty: "떡갈비", distance: "시내" },
    ]},
    { name: "담양메타세쿼이아", category: "자연·도로", description: "4km 가로수길.", tip: "가을.", duration: "1~2시간", restaurants: [
      { name: "메타 카페", cuisine: "카페", rating: 4.5, specialty: "커피", distance: "길" },
      { name: "담양 순대", cuisine: "향토음식", rating: 4.4, specialty: "순대", distance: "시내" },
    ]},
    { name: "관방제림", category: "자연·숲", description: "300년 숲.", tip: "산책.", duration: "1~2시간", restaurants: [
      { name: "관방 한정식", cuisine: "한정식", rating: 4.3, specialty: "향토정식", distance: "근처" },
      { name: "담양 떡갈비", cuisine: "한식", rating: 4.6, specialty: "떡갈비", distance: "시내" },
    ]},
  ],
  거제: [
    { name: "거제외도", category: "섬·자연", description: "보타니아 정원.", tip: "유람선.", duration: "반나절", restaurants: [
      { name: "외도 해산물", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "외도" },
      { name: "거제 멸치", cuisine: "향토음식", rating: 4.4, specialty: "멸치", distance: "항구" },
    ]},
    { name: "거제바람의언덕", category: "전망·자연", description: "풍력발전기와 바다.", tip: "일몰.", duration: "1~2시간", restaurants: [
      { name: "바람의언덕 카페", cuisine: "카페", rating: 4.5, specialty: "커피", distance: "언덕" },
      { name: "거제 해산물", cuisine: "해산물", rating: 4.5, specialty: "회", distance: "항구" },
    ]},
    { name: "거제해금강", category: "해안·절벽", description: "기암괴석과 바다.", tip: "유람선.", duration: "1~2시간", restaurants: [
      { name: "해금강 해산물", cuisine: "해산물", rating: 4.4, specialty: "회", distance: "해금강" },
      { name: "거제 멸치", cuisine: "향토음식", rating: 4.4, specialty: "멸치정식", distance: "시내" },
    ]},
  ],
};

for (const [key, extras] of Object.entries(REGION_EXTRAS)) {
  if (REGIONS[key]) REGIONS[key].extras = extras;
}

function getPlaceByKey(region, placeKey) {
  const [type, idStr] = placeKey.split("-");
  const id = Number(idStr);
  if (type === "a") return region.attractions.find((p) => p.rank === id);
  if (type === "e") return (region.extras || [])[id];
  return null;
}

function getPlaceSortOrder(regionKey, place, placeKey) {
  const meta = getPlaceMeta(regionKey, place.name);
  const areaOrder = getAreaOrder(regionKey, meta.area || place.area || "default");
  const [type, idStr] = placeKey.split("-");
  const typeOrder = type === "a" ? 0 : 1;
  const id = Number(idStr);
  return areaOrder * 1000 + typeOrder * 100 + id;
}
