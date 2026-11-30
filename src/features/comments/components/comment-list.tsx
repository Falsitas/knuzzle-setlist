import { Music } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { isUsingMemoryStore, listPublicComments } from "../service";

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/** 남겨진 후기 목록. SNS 게시에 동의한 후기만 보입니다 (service.ts 참고). */
export async function CommentList() {
  const comments = await listPublicComments();

  return (
    <>
      <h2 id="reviews-heading" className="text-2xl font-bold">
        남겨진 후기 <span className="text-primary">{comments.length}</span>
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">SNS 게시에 동의한 후기만 보여요.</p>
      <Separator className="mt-4" />

      {isUsingMemoryStore() && (
        <p className="mt-4 border border-primary/40 px-3 py-2 text-xs text-primary">
          DATABASE_URL 이 없어 임시 메모리 저장소를 쓰는 중이에요. 서버를 재시작하면 후기가 사라집니다.
        </p>
      )}

      {comments.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">첫 후기를 남겨보세요.</p>
      ) : (
        <ul>
          {comments.map((c) => (
            <li key={c.id} className="flex flex-col gap-1.5 border-b py-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="truncate text-sm font-semibold text-primary">{c.displayName}</span>
                <time
                  dateTime={c.createdAt.toISOString()}
                  className="shrink-0 text-xs tabular-nums text-muted-foreground"
                >
                  {dateFormat.format(c.createdAt)}
                </time>
              </div>
              {c.favoriteSong && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Music aria-hidden="true" className="size-3.5 text-primary" />
                  {c.favoriteSong}
                </span>
              )}
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{c.content}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
