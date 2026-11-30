import { isUsingMemoryStore, listComments } from "@/lib/comments";

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export async function CommentList() {
  const comments = await listComments();

  return (
    <>
      <h2 id="comments-heading" className="mb-4 text-lg font-bold">
        댓글 <span className="text-accent">{comments.length}</span>
      </h2>

      {isUsingMemoryStore() && (
        <p className="mb-4 rounded-md border border-accent/40 px-3 py-2 text-xs text-accent">
          DATABASE_URL 이 없어 임시 메모리 저장소를 쓰는 중이에요. 서버를 재시작하면 댓글이 사라집니다.
        </p>
      )}

      {comments.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">첫 댓글을 남겨보세요.</p>
      ) : (
        <ul>
          {comments.map((c) => (
            <li key={c.id} className="border-b border-line py-4">
              <div className="flex items-baseline justify-between gap-3">
                <a
                  href={`https://www.instagram.com/${c.instagramId}/`}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="truncate text-sm font-semibold text-accent-strong"
                >
                  @{c.instagramId}
                </a>
                <time
                  dateTime={c.createdAt.toISOString()}
                  className="shrink-0 text-xs text-muted"
                >
                  {dateFormat.format(c.createdAt)}
                </time>
              </div>
              <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed">
                {c.content}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
