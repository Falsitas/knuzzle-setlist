/**
 * 후기 입력 규칙. 서버(actions)와 클라이언트(폼) 양쪽에서 같이 씁니다.
 * DB 쪽 제약은 db/schema.sql 과 맞춰야 합니다.
 */

export const COMMENT_LIMITS = {
  nickname: 20,
  favoriteSong: 100,
  content: 1000,
} as const;

/** 04. 공연 후기 SNS 게시 동의 선택지 */
export const SNS_CONSENT_OPTIONS = [
  { value: "anonymous", label: "익명으로 게시하는 것에 동의합니다." },
  { value: "with_nickname", label: "닉네임과 함께 게시하는 것에 동의합니다." },
  { value: "none", label: "게시를 원하지 않습니다." },
] as const;

export type SnsConsent = (typeof SNS_CONSENT_OPTIONS)[number]["value"];

export function isSnsConsent(value: string): value is SnsConsent {
  return SNS_CONSENT_OPTIONS.some((o) => o.value === value);
}
