import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/back-link";
import { cn } from "@/lib/utils";
import { ReviewEventCard } from "@/features/comments/components/review-event-card";
import { SetlistHeading } from "@/features/setlist/components/setlist-heading";
import { SongList } from "@/features/setlist/components/song-list";
import { show } from "@/features/setlist/data";
import { setlistFontVariables } from "@/features/setlist/fonts";
import { getPart, parts } from "@/features/setlist/parts";

// 1부, 2부… 페이지를 빌드 시점에 미리 만들어 둡니다.
export function generateStaticParams() {
  return parts.map((p) => ({ part: String(p.number) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/setlist/[part]">): Promise<Metadata> {
  const part = getPart((await params).part);
  return { title: part ? `${part.title} 셋리스트 · ${show.title}` : show.title };
}

export default function SetlistPartPage({ params }: PageProps<"/setlist/[part]">) {
  return (
    <main className={cn("mx-auto w-full max-w-md px-5 pb-16 pt-6", setlistFontVariables)}>
      <BackLink />
      {/*
        URL 값(params)은 Suspense 안에서 읽습니다 (Cache Components 규칙).
        1부·2부는 빌드 때 미리 만들어지므로 실제로는 기다림 없이 바로 보입니다.
      */}
      <Suspense>
        {params.then(({ part }) => (
          <PartContent param={part} />
        ))}
      </Suspense>
    </main>
  );
}

function PartContent({ param }: { param: string }) {
  const part = getPart(param);
  if (!part) notFound();

  return (
    <>
      <SetlistHeading partTitle={part.title} subtitle={show.title} />

      <SongList songs={part.songs} />

      {/* 셋리스트를 본 뒤 후기 이벤트로 (대문과 같은 버튼, 아이콘만 촛불) */}
      <nav aria-label="공연 후기" className="mt-10">
        <ReviewEventCard icon="candle" />
      </nav>
    </>
  );
}
