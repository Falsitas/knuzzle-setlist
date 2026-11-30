// 셋리스트 데이터. 곡/공연 정보를 여기서 수정하세요.
// 나중에 공연이 여러 개가 되거나 관리 화면이 생기면 DB 로 옮기고
// 이 파일을 service.ts(DB 조회)로 바꾸면 됩니다.
//
// 곡 하나의 형식:
//   { title: "곡 제목", artist: "원곡자", note: "멤버 포지션 등" }
//   - artist : 곡 제목 옆에 "- 원곡자" 로 표시. 비워두면("") 안 보임
//   - note   : 곡 제목 아래 작은 글씨로 표시. 비워두면("") 안 보임
//              줄을 나누려면 \n 을 넣으세요. 예) "보컬 OOO\n기타 OOO · 베이스 OOO"

import type { SetlistSection, Show } from "./types";

export const show: Show = {
  title: "2026 너즐 연말 공연",
  date: "2026.12.05 (토) 19:00",
  venue: "퍼플노이즈라이브홀",
};

export const sections: SetlistSection[] = [
  {
    title: "1부",
    songs: [
      { title: "자랑", artist: "곽진언", note: "" },
      { title: "생각을 멈추다 보면", artist: "최유리(&진영)", note: "" },
      { title: "I Like It", artist: "Debarge", note: "" },
      { title: "우주를 건너", artist: "백예린", note: "" },
      { title: "춘래불사춘", artist: "YEGNY", note: "" },
      { title: "Rose", artist: "김창덕", note: "" },
      { title: "Never Ending Story", artist: "부활&아이유", note: "" },
      { title: "제발", artist: "이소라", note: "" },
      { title: "바람이 분다", artist: "이소라(스윗소로우ver.)", note: "" },
      { title: "거부", artist: "빅마마", note: "" },
    ],
  },
  {
    title: "2부",
    songs: [
      { title: "기생충", artist: "NELL", note: "V 이도겸 G 이승현 김재호 B 조아현 D 박성준 K 조상연" },
      { title: "Metalingus", artist: "Alter Bridge", note: "V 석상은 G 김재호 B 조아현 D 박성준" },
      { title: "불꽃놀이", artist: "하현상", note: "V 홍석환 G 이승현 김재호 B 조아현 D 박성준 K 조상연" },
      { title: "오래된 친구", artist: "빛과 소금", note: "V 이윤태 홍석환 임한비 G 김재호 송지호 B 조아현 D 이강현 K 최시현" },
      { title: "Valerie", artist: "Amy Winehouse", note: "V 이윤태 G 송지호 B 최우영 D 이강현 K 조상연 김도훈" },
      { title: "Love", artist: "Keyshia Cole", note: "V 정민채 G 송지호 B 최우영 D 박성준 K 최시현" },
      { title: "Golden Hour", artist: "JVKE", note: "V 김진솔 석상은 이도겸 G 주현세 B 최우영 D 박성준 K 조상연 김도훈" },
      { title: "Forget You", artist: "Ceelo Green", note: "V 배재현 G 이승현 B 조아현 D 이강현 K 김도훈" },
      { title: "Whatcha Want", artist: "Lawrence", note: "V 배재현 정민채 G 주현세 B 최우영 D 이강현 K 김도훈 최시현" },
      { title: "복도식 아파트 + 미장원", artist: "주혜린", note: "V 임한비 G 주현세 B 최우영 D 이강현 K 김도훈 최시현" },
      { title: "시간을 달리네", artist: "한로로", note: "V 김진솔 G 이승현 주현세 B 최우영 D 박성준 K 조상연" },
      { title: "T/F", artist: "김창덕", note: "V 김창덕 G 송지호 이승현 B 조아현 D 이강현 K 조상연" },
    ],
  },
];
