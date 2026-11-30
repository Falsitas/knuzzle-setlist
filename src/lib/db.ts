import "server-only";
import postgres from "postgres";

type Sql = ReturnType<typeof postgres>;

const globalForDb = globalThis as unknown as { sql?: Sql };

/**
 * DATABASE_URL 이 없으면 null 을 반환합니다 (로컬 개발용 메모리 저장소로 대체).
 *
 * Supabase + Vercel 에서는 "Transaction pooler" 연결 문자열(포트 6543)을 쓰세요.
 * Transaction 모드는 prepared statement 를 지원하지 않아서 prepare: false 가 필요합니다.
 */
export function getSql(): Sql | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;

  if (!globalForDb.sql) {
    globalForDb.sql = postgres(url, {
      prepare: false,
      max: 3,
      idle_timeout: 20,
    });
  }
  return globalForDb.sql;
}
