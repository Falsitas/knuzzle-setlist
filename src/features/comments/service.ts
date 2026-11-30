import "server-only";
import { connection } from "next/server";
import { getSql } from "@/lib/db";
import { memoryCreate, memoryList } from "./memory-store";
import type { Comment, NewComment } from "./types";

/**
 * 후기(comments 테이블) 데이터 접근은 모두 이 파일을 거칩니다.
 * 나중에 백엔드(NestJS, Django 등)를 분리하면 이 파일만 API 호출로 바꾸면 됩니다.
 */

const DEFAULT_PAGE = "main";

export function isUsingMemoryStore() {
  return !process.env.DATABASE_URL;
}

/** 최신순으로 반환합니다. */
export async function listComments(pageSlug = DEFAULT_PAGE): Promise<Comment[]> {
  await connection(); // 항상 요청 시점에 조회 (빌드 시 미리 렌더링하지 않음)

  const sql = getSql();
  if (!sql) return memoryList(pageSlug);

  const rows = await sql<
    { id: string; instagram_id: string; content: string; created_at: Date }[]
  >`
    select id, instagram_id, content, created_at
    from comments
    where page_slug = ${pageSlug}
    order by created_at desc, id desc
    limit 500
  `;
  return rows.map((r) => ({
    id: Number(r.id),
    instagramId: r.instagram_id,
    content: r.content,
    createdAt: r.created_at,
  }));
}

export async function createComment(input: NewComment): Promise<void> {
  const pageSlug = input.pageSlug ?? DEFAULT_PAGE;

  const sql = getSql();
  if (!sql) return memoryCreate({ ...input, pageSlug });

  await sql`
    insert into comments (page_slug, instagram_id, content)
    values (${pageSlug}, ${input.instagramId}, ${input.content})
  `;
}
