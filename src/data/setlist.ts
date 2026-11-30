// 셋리스트 데이터. 곡/공연 정보를 여기서 수정하세요.

export type Song = {
  title: string;
  /** 커버곡 원곡자, 특이사항 등 (선택) */
  note?: string;
};

export type SetlistSection = {
  title: string;
  songs: Song[];
};

export const show = {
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
