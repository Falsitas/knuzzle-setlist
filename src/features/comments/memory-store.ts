import "server-only";
import type { Comment, NewComment } from "./types";

/**
 * 로컬 개발용 메모리 저장소. DATABASE_URL 이 없을 때만 service.ts 가 사용합니다.
 * 서버를 재시작하면 내용이 사라지며, 프로덕션에서는 사용할 수 없습니다.
 */

type StoredComment = Comment & { pageSlug: string };

const globalForMemory = globalThis as unknown as {
  memoryReviews?: StoredComment[];
  memoryNextId?: number;
};

function store() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL 환경변수가 설정되지 않았습니다.");
  }
  globalForMemory.memoryReviews ??= [];
  globalForMemory.memoryNextId ??= 1;
  return globalForMemory as Required<typeof globalForMemory>;
}

/** 최신순 */
export function memoryList(pageSlug: string): Comment[] {
  return store()
    .memoryReviews.filter((c) => c.pageSlug === pageSlug)
    .toReversed()
    .map(({ id, nickname, favoriteSong, content, snsConsent, createdAt }) => ({
      id,
      nickname,
      favoriteSong,
      content,
      snsConsent,
      createdAt,
    }));
}

export function memoryCreate(input: Required<NewComment>): void {
  const s = store();
  s.memoryReviews.push({
    id: s.memoryNextId++,
    nickname: input.nickname,
    favoriteSong: input.favoriteSong,
    content: input.content,
    snsConsent: input.snsConsent,
    createdAt: new Date(),
    pageSlug: input.pageSlug,
  });
}
