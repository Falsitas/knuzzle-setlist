// 셋리스트 데이터. 곡/공연 정보를 여기서 수정하세요.
// 나중에 공연이 여러 개가 되거나 관리 화면이 생기면 DB 로 옮기고
// 이 파일을 service.ts(DB 조회)로 바꾸면 됩니다.

import type { SetlistSection, Show } from "./types";

export const show: Show = {
  title: "Knuzzle Live 2026",
  date: "2026.12.20 (일) 18:00",
  venue: "서울 마포구 OO 라이브홀",
};

export const sections: SetlistSection[] = [
  {
    title: "1부",
    songs: [
      { title: "자랑" },
      { title: "생각을 멈추다 보면" },
      { title: "I Like It" },
      { title: "우주를 건너" },
      { title: "춘래붉사춘" },
      { title: "Rose", note: "☆" },
      { title: "Never Ending Story" },
      { title: "제발" },
      { title: "바람이 분다" },
      { title: "거부" },
    ],
  },
  {
    title: "2부",
    songs: [
      { title: "기생충" },
      { title: "Metalingus" },
      { title: "불꽃놀이" },
      { title: "오래된 친구" },
      { title: "Valerie" },
      { title: "Love" },
      { title: "Golden Hour" },
      { title: "Forget You" },
      { title: "Whatcha Want" },
      { title: "복도식 아파트 + 미장원" },
      { title: "시간을 달리네" },
      { title: "T/F", note: "☆" },
    ],
  },
];
