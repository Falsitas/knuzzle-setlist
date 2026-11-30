import type { Metadata } from "next";
import Link from "next/link";
import { show } from "@/data/setlist";
import { CommentForm } from "@/components/CommentForm";

export const metadata: Metadata = {
  title: `댓글 쓰기 · ${show.title}`,
  robots: { index: false },
};

export default function WritePage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      <Link href="/#comments" className="inline-block py-2 text-sm text-muted">
        ← 셋리스트로 돌아가기
      </Link>

      <header className="mb-8 mt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Comment
        </p>
        <h1 className="mt-2 text-2xl font-bold leading-tight">댓글 쓰기</h1>
        <p className="mt-2 text-sm text-muted">{show.title}</p>
      </header>

      <CommentForm />
    </main>
  );
}
