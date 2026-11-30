import { Suspense } from "react";
import type { Metadata } from "next";
import { BackLink } from "@/components/back-link";
import { PageHeader } from "@/components/page-header";
import { Separator } from "@/components/ui/separator";
import { CommentForm } from "@/features/comments/components/comment-form";
import { CommentList } from "@/features/comments/components/comment-list";
import { show } from "@/features/setlist/data";

export const metadata: Metadata = {
  title: `공연 후기 · ${show.title}`,
};

/** 공연 후기: 위에서 작성하고, 아래에서 남겨진 후기를 확인 */
export default function ReviewsPage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      <BackLink />

      <PageHeader eyebrow="Review" title="공연 후기">
        <p>{show.title}</p>
      </PageHeader>

      <CommentForm />

      <section className="mt-14" aria-labelledby="reviews-heading">
        <Suspense
          fallback={
            <>
              <h2 id="reviews-heading" className="font-heading text-2xl font-semibold">
                후기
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
