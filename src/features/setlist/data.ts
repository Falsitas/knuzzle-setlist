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
    title: "Main",
    songs: [
      { title: "Opening Signal" },
      { title: "Orange Lights" },
      { title: "Midnight Run" },
      { title: "Static Bloom" },
      { title: "Paper Planes", note: "어쿠스틱 버전" },
      { title: "Afterglow" },
      { title: "Northbound" },
      { title: "Last Train Home" },
    ],
  },
  {
    title: "Encore",
    songs: [
      { title: "Ember" },
      { title: "See You Again", note: "관객 떼창" },
    ],
  },
];
