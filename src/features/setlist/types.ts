export type Show = {
  title: string;
  date: string;
  venue: string;
};

export type Song = {
  title: string;
  /** 원곡자 (선택). 곡 제목 옆에 "- 아티스트" 로 표시 */
  artist?: string;
  /** 특이사항 등 (선택). 곡 제목 아래에 작게 표시 */
  note?: string;
};

export type SetlistSection = {
  title: string;
  songs: Song[];
};
