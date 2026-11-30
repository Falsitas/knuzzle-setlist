import { Suspense } from "react";
import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { Separator } from "@/components/ui/separator";
import { CommentForm } from "@/features/comments/components/comment-form";
import { CommentList } from "@/features/comments/components/comment-list";
import { show } from "@/features/setlist/data";
import { parts } from "@/features/setlist/parts";

export const metadata: Metadata = {
  title: `공연 후기 · ${show.title}`,
};

// "기억에 남는 곡" 추천 목록 (1부·2부 전체 곡)
const songOptions = [...new Set(parts.flatMap((p) => p.songs.map((s) => s.title)))];
// "2026.12.05 (토) 19:00" → "2026.12.05"
const showDay = show.date.split(" ")[0];

/** 공연 후기 이벤트: 위에서 작성하고, 아래에서 남겨진 후기를 확인 */
export default function ReviewsPage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      <BackLink />

      <section aria-labelledby="review-event-title" className="rounded-3xl border bg-card/85 px-5 pb-6 pt-5">
        <header className="mb-4 rounded-2xl bg-background/70 px-5 py-6">
          <h1 id="review-event-title" className="text-3xl font-bold text-primary">
            너도 즐겼잖아?
          </h1>
          <p className="mt-4 text-lg">KNUZZLE LIVE REVIEW EVENT</p>
          <p className="mt-1 text-sm text-muted-foreground">{showDay}</p>
        </header>

        <CommentForm songOptions={songOptions} />
      </section>

      <section className="mt-14" aria-labelledby="reviews-heading">
        <Suspense
          fallback={
            <>
              <h2 id="reviews-heading" className="text-2xl font-bold">
                남겨진 후기
              </h2>
              <Separator className="mb-2 mt-4" />
              <p className="py-8 text-center text-sm text-muted-foreground">불러오는 중…</p>
            </>
          }
        >
          <CommentList />
        </Suspense>
      </section>
    </main>
  );
}
