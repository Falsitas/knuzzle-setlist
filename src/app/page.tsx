import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { show } from "@/features/setlist/data";
import { parts } from "@/features/setlist/parts";

/** 대문 페이지: 로고 + 공연 정보 + 각 페이지로 가는 링크 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-5 py-16 text-center">
      <Logo className="h-auto w-full" />

      <h1 className="mt-8 font-heading text-4xl font-semibold leading-tight">{show.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{show.date}</p>
      <p className="text-sm text-muted-foreground">{show.venue}</p>

      <nav aria-label="페이지 이동" className="mt-12 flex w-full flex-col gap-3">
        {parts.map((part) => (
          <Button key={part.href} asChild size="lg" variant="outline" className="w-full">
            <Link href={part.href}>{part.title} 셋리스트</Link>
          </Button>
        ))}
        <Button asChild size="lg" className="w-full">
          <Link href="/reviews">공연 후기</Link>
        </Button>
      </nav>
    </main>
  );
}
