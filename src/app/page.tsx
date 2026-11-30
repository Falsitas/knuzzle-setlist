import { Suspense } from "react";
import Link from "next/link";
import { PenLine } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CommentList } from "@/features/comments/components/comment-list";
import { Setlist } from "@/features/setlist/components/setlist";
import { sections, show } from "@/features/setlist/data";

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-12">
      <PageHeader eyebrow="Setlist" title={show.title}>
        <p>{show.date}</p>
        <p>{show.venue}</p>
      </PageHeader>

      <Setlist sections={sections} />

      <section id="comments" className="mt-14 scroll-mt-6" aria-labelledby="comments-heading">
        <Suspense
          fallback={
            <>
              <h2 id="comments-heading" className="font-heading text-2xl font-semibold">
                댓글
              </h2>
              <Separator className="mb-2 mt-4" />
              <p className="py-8 text-center text-sm text-muted-foreground">불러오는 중…</p>
            </>
          }
        >
          <CommentList />
        </Suspense>

        <Button asChild size="lg" className="mt-8 w-full">
          <Link href="/write">
            <PenLine data-icon="inline-start" />
            댓글 쓰기
          </Link>
        </Button>
      </section>
    </main>
  );
}
