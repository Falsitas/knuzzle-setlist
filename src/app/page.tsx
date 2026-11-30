import { Suspense } from "react";
import Link from "next/link";
import { sections, show } from "@/data/setlist";
import { CommentList } from "@/components/CommentList";

// 섹션이 바뀌어도 곡 번호가 이어지도록 시작 번호를 미리 계산
const sectionStarts = sections.map((_, i) =>
  sections.slice(0, i).reduce((sum, s) => sum + s.songs.length, 1),
);

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 pt-10">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Setlist
        </p>
        <h1 className="mt-2 text-2xl font-bold leading-tight">{show.title}</h1>
        <p className="mt-2 text-sm text-muted">{show.date}</p>
        <p className="text-sm text-muted">{show.venue}</p>
      </header>

      {sections.map((section, sectionIndex) => (
        <section key={section.title} className="mb-8">
          <h2 className="mb-2 border-b border-accent/40 pb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            {section.title}
          </h2>
          <ol>
            {section.songs.map((song, songIndex) => {
              const index = sectionStarts[sectionIndex] + songIndex;
              return (
                <li
                  key={`${section.title}-${song.title}`}
                  className="flex items-baseline gap-4 border-b border-line py-3"
                >
                  <span className="w-6 shrink-0 text-right text-sm font-semibold tabular-nums text-accent">
                    {String(index).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block text-base">{song.title}</span>
                    {song.note && (
                      <span className="block text-xs text-muted">{song.note}</span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <section id="comments" className="mt-12 scroll-mt-6" aria-labelledby="comments-heading">
        <Suspense
          fallback={
            <>
              <h2 id="comments-heading" className="mb-4 text-lg font-bold">
                댓글
              </h2>
              <p className="py-6 text-center text-sm text-muted">불러오는 중…</p>
            </>
          }
        >
          <CommentList />
        </Suspense>
        <Link
          href="/write"
          className="mt-6 block rounded-xl bg-accent py-3 text-center text-sm font-semibold text-black active:bg-accent-strong"
        >
          댓글 쓰기
        </Link>
      </section>
    </main>
  );
}
