import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

/** 페이지 상단 공통 헤더: 작은 라벨 + 세리프 제목 + 주황 구분선 + 부가 정보 */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-10">
      <Badge className="text-primary">{eyebrow}</Badge>
      <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight">{title}</h1>
      <Separator className="my-5 bg-primary" />
      {children && <div className="text-sm text-muted-foreground">{children}</div>}
    </header>
  );
}
