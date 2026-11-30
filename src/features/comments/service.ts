import "server-only";
import { connection } from "next/server";
import { getSql } from "@/lib/db";
import { memoryCreate, memoryList } from "./memory-store";
import type { Comment, NewComment, PublicComment } from "./types";
import type { SnsConsent } from "./validation";

/**
 * 후기(comments 테이블) 데이터 접근은 모두 이 파일을 거칩니다.
 * 나중에 백엔드(NestJS, Django 등)를 분리하면 이 파일만 API 호출로 바꾸면 됩니다.
 */

const DEFAULT_PAGE = "main";

export function isUsingMemoryStore() {
  return !process.env.DATABASE_URL;
}

/** 페이지에 보여도 되는 후기로 바꿉니다. 게시를 원하지 않은 후기는 null. */
function toPublic(c: Comment): PublicComment | null {
  if (c.snsConsent === "none") return null;
  return {
    id: c.id,
    displayName: c.snsConsent === "with_nickname" ? c.nickname : "익명",
    favoriteSong: c.favoriteSong,
    content: c.content,
    createdAt: c.createdAt,
  };
}

/**
 * 페이지에 공개할 후기 목록 (최신순).
 * SNS 게시에 동의한 후기만 보이고, 익명 동의는 닉네임 대신 "익명"으로 보입니다.
 * 게시를 원하지 않은 후기는 DB 에만 남고 화면에는 나오지 않습니다.
 */
export async function listPublicComments(pageSlug = DEFAULT_PAGE): Promise<PublicComment[]> {
  await connection(); // 항상 요청 시점에 조회 (빌드 시 미리 렌더링하지 않음)

  const sql = getSql();
  const all: Comment[] = sql
    ? (
        await sql<
          {
            id: string;
            nickname: string;
            favorite_song: string | null;
            content: string;
            sns_consent: SnsConsent;
            created_at: Date;
          }[]
        >`
          select id, nickname, favorite_song, content, sns_consent, created_at
          from comments
          where page_slug = ${pageSlug}
            and sns_consent in ('anonymous', 'with_nickname')
          order by created_at desc, id desc
          limit 500
        `
      ).map((r) => ({
        id: Number(r.id),
        nickname: r.nickname,
        favoriteSong: r.favorite_song,
        content: r.content,
        snsConsent: r.sns_consent,
        createdAt: r.created_at,
      }))
    : memoryList(pageSlug);

  return all.map(toPublic).filter((c): c is PublicComment => c !== null);
}

export async function createComment(input: NewComment): Promise<void> {
  const pageSlug = input.pageSlug ?? DEFAULT_PAGE;

  const sql = getSql();
  if (!sql) return memoryCreate({ ...input, pageSlug });

  await sql`
    insert into comments (page_slug, nickname, favorite_song, content, sns_consent)
    values (${pageSlug}, ${input.nickname}, ${input.favoriteSong}, ${input.content}, ${input.snsConsent})
  `;
}
