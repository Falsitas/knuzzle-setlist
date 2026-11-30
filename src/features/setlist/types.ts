export type Show = {
  title: string;
  date: string;
  venue: string;
};

export type Song = {
  title: string;
  /** 커버곡 원곡자, 특이사항 등 (선택) */
  note?: string;
};

export type SetlistSection = {
  title: string;
  songs: Song[];
};
