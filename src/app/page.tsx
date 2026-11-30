import { Gift, Music, Music2 } from "lucide-react";
import { Logo } from "@/components/logo";
import { NavCard } from "@/components/nav-card";
import { show } from "@/features/setlist/data";
import { parts } from "@/features/setlist/parts";

// 부마다 번갈아 쓰는 음표 아이콘 (1부 ♫, 2부 ♪ …)
const partIcons = [Music, Music2];

/** 대문 페이지: 로고 + 공연 정보 + 각 페이지로 가는 링크 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-5 py-16 text-center">
      <Logo className="h-auto w-full" />

      <h1 className="mt-8 font-heading text-4xl font-semibold leading-tight">{show.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{show.date}</p>
      <p className="text-sm text-muted-foreground">{show.venue}</p>

      <nav aria-label="페이지 이동" className="mt-12 flex w-full flex-col gap-4">
        {parts.map((part, i) => (
          <NavCard
            key={part.href}
            href={part.href}
            icon={partIcons[i % partIcons.length]}
            title={`${part.title} SETLIST`}
            description={part.description ?? `${part.title} 공연곡 확인하기`}
          />
        ))}
        <NavCard
          href="/reviews"
          icon={Gift}
          variant="primary"
          title="공연 후기 EVENT"
          description="후기를 남기고 선물도 받아가세요!"
        />
      </nav>
    </main>
  );
}
