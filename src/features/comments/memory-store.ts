import "server-only";
import type { Comment, NewComment } from "./types";

/**
 * 로컬 개발용 메모리 저장소. DATABASE_URL 이 없을 때만 service.ts 가 사용합니다.
 * 서버를 재시작하면 내용이 사라지며, 프로덕션에서는 사용할 수 없습니다.
 */

type StoredComment = Comment & { pageSlug: string };

const globalForMemory = globalThis as unknown as {
  memoryComments?: StoredComment[];
  memoryNextId?: number;
};

function store() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL 환경변수가 설정되지 않았습니다.");
  }
  globalForMemory.memoryComments ??= [];
  globalForMemory.memoryNextId ??= 1;
  return globalForMemory as Required<typeof globalForMemory>;
}

export function memoryList(pageSlug: string): Comment[] {
  return store()
    .memoryComments.filter((c) => c.pageSlug === pageSlug)
    .toReversed() // 최신순
    .map(({ id, instagramId, content, createdAt }) => ({
      id,
      instagramId,
      content,
      createdAt,
    }));
}

export function memoryCreate(input: Required<NewComment>): void {
  const s = store();
  s.memoryComments.push({
    id: s.memoryNextId++,
    instagramId: input.instagramId,
    content: input.content,
    createdAt: new Date(),
    pageSlug: input.pageSlug,
  });
}
