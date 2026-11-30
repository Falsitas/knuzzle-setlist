import "server-only";
import { connection } from "next/server";
import { getSql } from "./db";

/**
 * 댓글 관련 DB 로직은 모두 이 파일에 모아둡니다.
 * 나중에 백엔드(NestJS, Django 등)를 분리할 때 이 파일만 API 호출로 바꾸면 됩니다.
 */

export type Comment = {
  id: number;
  instagramId: string;
  content: string;
  createdAt: Date;
};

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

// ---- 로컬 개발용 메모리 저장소 (DATABASE_URL 이 없을 때만 사용) ----
const globalForMemory = globalThis as unknown as {
  memoryComments?: (Comment & { pageSlug: string })[];
  memoryNextId?: number;
};

function memoryStore() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL 환경변수가 설정되지 않았습니다.");
  }
  globalForMemory.memoryComments ??= [];
  globalForMemory.memoryNextId ??= 1;
  return globalForMemory;
}

export function isUsingMemoryStore() {
  return !process.env.DATABASE_URL;
}
// ------------------------------------------------------------------

export async function listComments(pageSlug = "main"): Promise<Comment[]> {
  await connection(); // 항상 요청 시점에 조회 (빌드 시 미리 렌더링하지 않음)

  const sql = getSql();
  if (!sql) {
    return memoryStore()
      .memoryComments!.filter((c) => c.pageSlug === pageSlug)
      .map(({ id, instagramId, content, createdAt }) => ({
        id,
        instagramId,
        content,
        createdAt,
      }));
  }

  const rows = await sql<
    { id: string; instagram_id: string; content: string; created_at: Date }[]
  >`
    select id, instagram_id, content, created_at
    from comments
    where page_slug = ${pageSlug}
    order by created_at asc, id asc
    limit 500
  `;
  return rows.map((r) => ({
    id: Number(r.id),
    instagramId: r.instagram_id,
    content: r.content,
    createdAt: r.created_at,
  }));
}

export async function createComment(input: {
  instagramId: string;
  content: string;
  pageSlug?: string;
}): Promise<void> {
  const pageSlug = input.pageSlug ?? "main";

  const sql = getSql();
  if (!sql) {
    const store = memoryStore();
    store.memoryComments!.push({
      id: store.memoryNextId!++,
      instagramId: input.instagramId,
      content: input.content,
      createdAt: new Date(),
      pageSlug,
    });
    return;
  }

  await sql`
    insert into comments (page_slug, instagram_id, content)
    values (${pageSlug}, ${input.instagramId}, ${input.content})
  `;
}
