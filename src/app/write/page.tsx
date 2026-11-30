import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { show } from "@/data/setlist";
import { CommentForm } from "@/components/CommentForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: `댓글 쓰기 · ${show.title}`,
  robots: { index: false },
};

export default function WritePage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-6">
      <Button asChild variant="ghost" size="sm" className="-ml-4 text-muted-foreground">
        <Link href="/#comments">
          <ArrowLeft data-icon="inline-start" />
          셋리스트로
        </Link>
      </Button>

      <header className="mb-10 mt-6">
        <Badge className="text-primary">Comment</Badge>
        <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight">
          댓글 쓰기
        </h1>
        <Separator className="my-5 bg-primary" />
        <p className="text-sm text-muted-foreground">{show.title}</p>
      </header>

      <CommentForm />
    </main>
  );
}
