import "server-only";
import { connection } from "next/server";
import { getSql } from "./db";

/**
 * 댓글 관련 DB 로직은 모두 이 파일에 모아둡니다.
 * 나중에 백엔드(NestJS, Django 등)를 분리할 때 이 파일만 API 호출로 바꾸면 됩니다.
 */

export type Comment = {
  id: number;
  author: string;
  content: string;
  createdAt: Date;
};

export const COMMENT_LIMITS = {
  author: 20,
  content: 500,
} as const;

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
      .map(({ id, author, content, createdAt }) => ({ id, author, content, createdAt }));
  }

  const rows = await sql<{ id: string; author: string; content: string; created_at: Date }[]>`
    select id, author, content, created_at
    from comments
    where page_slug = ${pageSlug}
    order by created_at asc, id asc
    limit 500
  `;
  return rows.map((r) => ({
    id: Number(r.id),
    author: r.author,
    content: r.content,
    createdAt: r.created_at,
  }));
}

export async function createComment(input: {
  author: string;
  content: string;
  pageSlug?: string;
}): Promise<void> {
  const pageSlug = input.pageSlug ?? "main";

  const sql = getSql();
  if (!sql) {
    const store = memoryStore();
    store.memoryComments!.push({
      id: store.memoryNextId!++,
      author: input.author,
      content: input.content,
      createdAt: new Date(),
      pageSlug,
    });
    return;
  }

  await sql`
    insert into comments (page_slug, author, content)
    values (${pageSlug}, ${input.author}, ${input.content})
  `;
}
