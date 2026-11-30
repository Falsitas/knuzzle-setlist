import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/back-link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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

  const next = parts.find((p) => p.number === part.number + 1);

  return (
    <>
      <SetlistHeading partTitle={part.title} subtitle={show.title} />

      <SongList songs={part.songs} />

      <nav aria-label="다음 페이지" className="mt-10">
        <Button asChild size="lg" variant={next ? "outline" : "default"} className="w-full">
          {next ? (
            <Link href={next.href}>{next.title} 셋리스트</Link>
          ) : (
            <Link href="/reviews">공연 후기 남기기</Link>
          )}
        </Button>
      </nav>
    </>
  );
}
