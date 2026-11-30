import { Suspense } from "react";
import Link from "next/link";
import { PenLine } from "lucide-react";
import { sections, show } from "@/data/setlist";
import { CommentList } from "@/components/CommentList";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// 섹션이 바뀌어도 곡 번호가 이어지도록 시작 번호를 미리 계산
const sectionStarts = sections.map((_, i) =>
  sections.slice(0, i).reduce((sum, s) => sum + s.songs.length, 1),
);

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-12">
      <header className="mb-10">
        <Badge className="text-primary">Setlist</Badge>
        <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight">
          {show.title}
        </h1>
        <Separator className="my-5 bg-primary" />
        <p className="text-sm text-muted-foreground">{show.date}</p>
        <p className="text-sm text-muted-foreground">{show.venue}</p>
      </header>

      {sections.map((section, sectionIndex) => (
        <section key={section.title} className="mb-10">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">
            {section.title}
          </h2>
          <ol>
            {section.songs.map((song, songIndex) => {
              const index = sectionStarts[sectionIndex] + songIndex;
              return (
                <li
                  key={`${section.title}-${song.title}`}
                  className="flex items-baseline gap-4 border-b py-3.5"
                >
                  {/* Playfair 기본 숫자는 높이가 들쭉날쭉한 old-style 라서 lining 으로 맞춤 */}
                  <span className="w-6 shrink-0 text-right font-heading text-sm lining-nums tabular-nums text-primary">
                    {String(index).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block text-base">{song.title}</span>
                    {song.note && (
                      <span className="block text-xs text-muted-foreground">
                        {song.note}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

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
