export type Show = {
  title: string;
  date: string;
  venue: string;
};

export type Song = {
  title: string;
  /** 원곡자 (선택). 곡 제목 옆에 "- 아티스트" 로 표시 */
  artist?: string;
  /** 멤버 포지션·특이사항 등 (선택). 곡 제목 아래에 작게 표시, \n 으로 줄바꿈 */
  note?: string;
};

export type SetlistSection = {
  title: string;
  /** 대문 버튼에 보일 설명 (선택). 없으면 "1부 공연곡 확인하기" 처럼 표시 */
  description?: string;
  songs: Song[];
};
