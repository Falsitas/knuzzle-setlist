import type { SnsConsent } from "./validation";

/** DB 에 저장되는 후기 전체 (서버 전용으로 다룹니다) */
export type Comment = {
  id: number;
  nickname: string;
  favoriteSong: string | null;
  content: string;
  snsConsent: SnsConsent;
  createdAt: Date;
};

export type NewComment = {
  nickname: string;
  favoriteSong: string | null;
  content: string;
  snsConsent: SnsConsent;
  pageSlug?: string;
};

/**
 * 페이지에 공개되는 후기.
 * SNS 게시에 동의한 후기만, 익명 동의는 닉네임 대신 "익명"으로 보냅니다.
 */
export type PublicComment = {
  id: number;
  displayName: string;
  favoriteSong: string | null;
  content: string;
  createdAt: Date;
};
