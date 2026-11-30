import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

/** 하위 페이지 상단의 "처음으로" 링크 */
export function BackLink({ href = "/", label = "처음으로" }: { href?: string; label?: string }) {
  return (
    <Button asChild variant="ghost" size="sm" className="-ml-4 mb-6 text-muted-foreground">
      <Link href={href}>
        <ArrowLeft data-icon="inline-start" />
        {label}
      </Link>
    </Button>
  );
}
