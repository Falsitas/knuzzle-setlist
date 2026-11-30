import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { CommentForm } from "@/features/comments/components/comment-form";
import { show } from "@/features/setlist/data";

export const metadata: Metadata = {
  title: `댓글 쓰기 · ${show.title}`,
  robots: { index: false },
};

export default function WritePage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      <Button asChild variant="ghost" size="sm" className="-ml-4 mb-6 text-muted-foreground">
        <Link href="/#comments">
          <ArrowLeft data-icon="inline-start" />
          셋리스트로
        </Link>
      </Button>

      <PageHeader eyebrow="Comment" title="댓글 쓰기">
        <p>{show.title}</p>
      </PageHeader>

      <CommentForm />
    </main>
  );
}
