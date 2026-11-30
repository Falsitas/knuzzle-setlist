/**
 * 후기 입력 규칙. 서버(actions)와 클라이언트(폼) 양쪽에서 같이 씁니다.
 * DB 쪽 제약은 db/schema.sql 과 맞춰야 합니다.
 */

export const COMMENT_LIMITS = {
  instagramId: 30,
  content: 500,
} as const;

/**
 * 인스타그램 아이디 정리 + 검사.
 * 앞의 @ 와 공백을 지우고 소문자로 바꾼 뒤, 인스타 규칙(영문/숫자/./_, 30자 이내,
 * 마침표로 시작·끝나거나 연속 불가)에 맞으면 반환하고 아니면 null.
 */
export function normalizeInstagramId(raw: string): string | null {
  const id = raw.trim().replace(/^@+/, "").toLowerCase();
  if (!/^[a-z0-9._]{1,30}$/.test(id)) return null;
  if (id.startsWith(".") || id.endsWith(".") || id.includes("..")) return null;
  return id;
}
