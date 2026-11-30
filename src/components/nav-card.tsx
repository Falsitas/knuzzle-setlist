import type { ComponentType, ReactNode, SVGProps } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** lucide 아이콘이나 직접 그린 아이콘(예: CandleIcon) 모두 받을 수 있는 형태 */
export type NavCardIcon = ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number | string }>;

/**
 * 대문 페이지의 큰 이동 버튼.
 * [아이콘]  제목            [>]
 *           설명
 * - outline : 어두운 배경 + 주황빛 테두리 (셋리스트)
 * - primary : 주황색으로 채운 강조 버튼 (후기 이벤트)
 *
 * 아이콘은 icon(lucide 아이콘 등, 글자색을 따라감) 또는
 * iconElement(색이 정해진 그림, 예: CandleBadge) 중 하나를 넘깁니다.
 */
export function NavCard({
  href,
  icon: Icon,
  iconElement,
  title,
  description,
  variant = "outline",
}: {
  href: string;
  icon?: NavCardIcon;
  iconElement?: ReactNode;
  title: string;
  description?: string;
  variant?: "outline" | "primary";
}) {
  const primary = variant === "primary";

  return (
    <Link
      href={href}
      className={cn(
        "group flex w-full items-center gap-4 rounded-2xl border px-5 py-5 text-left transition-colors",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        primary
          ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
          : "border-primary/35 bg-card/40 text-foreground hover:border-primary/70 hover:bg-card",
      )}
    >
      {iconElement ??
        (Icon && (
          <Icon
            aria-hidden="true"
            strokeWidth={primary ? 2.25 : 2}
            className={cn("size-7 shrink-0", primary ? "text-primary-foreground" : "text-primary")}
          />
        ))}
      {/* break-keep: 한글이 단어 중간에서 줄바꿈되지 않게 (예: "받아가세/요!" 방지) */}
      <span className="flex min-w-0 flex-1 flex-col gap-1 break-keep">
        <span className="text-xl font-bold leading-tight">{title}</span>
        {description && (
          <span
            className={cn(
              "text-sm leading-snug",
              primary ? "text-primary-foreground/80" : "text-muted-foreground",
            )}
          >
            {description}
          </span>
        )}
      </span>
      <ChevronRight
        aria-hidden="true"
        className={cn(
          "size-5 shrink-0 transition-transform group-hover:translate-x-0.5",
          primary ? "text-primary-foreground" : "text-foreground/80",
        )}
      />
    </Link>
  );
}
