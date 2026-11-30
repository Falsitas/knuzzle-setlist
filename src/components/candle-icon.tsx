import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

/**
 * 컵 받침에 꽂힌 촛불 그림 (참고 이미지 스타일).
 * - 크림색 초 + 촛농, 주황 불꽃(안쪽 노랑) + 빛줄기, 줄무늬 주황 컵 받침(손잡이)
 * - 자체 색을 쓰므로 어두운 배경 위에 올려야 잘 보입니다 (CandleBadge 참고).
 * - 불꽃 일렁임 / 빛줄기 깜빡임은 globals.css 의 .candle-icon__flame / __rays
 *   ("동작 줄이기" 설정을 켠 기기에서는 멈춰 있음)
 */
export function CandleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* 빛줄기 */}
      <g className="candle-icon__rays" stroke="#ffb27a" strokeWidth="1.8">
        <path d="M24 0.6 V2" />
        <path d="M17.6 2.2 L19 3.8" />
        <path d="M30.4 2.2 L29 3.8" />
        <path d="M15.2 8 H17.4" />
        <path d="M32.8 8 H30.6" />
      </g>

      {/* 불꽃 */}
      <g className="candle-icon__flame">
        <path d="M24 3 C28 7 28 11 24 13.4 C20 11 20 7 24 3 Z" fill="#ff7a1a" />
        <path d="M24 6.6 C25.8 8.8 25.8 10.8 24 12.2 C22.2 10.8 22.2 8.8 24 6.6 Z" fill="#ffd27a" />
      </g>

      {/* 심지 */}
      <path d="M24 13.4 V15.4" stroke="#5a3418" strokeWidth="1.5" />

      {/* 초 몸통 + 촛농 (컵보다 키가 크게) */}
      <path d="M15.5 15.4 H32.5 V35 H15.5 Z" fill="#fff6e8" stroke="#ff7a1a" strokeWidth="1.6" />
      <path
        d="M15.5 18.4 C17.2 18.4 17.2 23 19 23 C20.8 23 20.8 19 22.6 19 C24.4 19 24.4 21.4 26.2 21.4 C28 21.4 28 18.4 32.5 18.4"
        stroke="#ff9545"
        strokeWidth="1.2"
      />

      {/* 컵 받침 (얕고 작게, 오른쪽 손잡이) */}
      <path d="M36.4 35.6 C41.4 35.2 41.8 41 36 41" stroke="#ff7a1a" strokeWidth="2.2" />
      <path d="M11.5 34 H36.5 C36.5 41 31.2 44.5 24 44.5 C16.8 44.5 11.5 41 11.5 34 Z" fill="#ff7a1a" stroke="#ffb27a" strokeWidth="1.2" />
      <ellipse cx="24" cy="34" rx="12.5" ry="1.9" fill="#ff9545" stroke="#ffb27a" strokeWidth="1.2" />
      <path d="M13.6 38 C17 36.7 20.4 39.3 24 38 C27.6 36.7 31 39.3 34.4 38" stroke="#a8430a" strokeWidth="1.3" />
      <path d="M16 41.2 C19 40 21.4 42.4 24 41.3 C26.6 40.2 29 42.4 32 41.2" stroke="#a8430a" strokeWidth="1.3" />
      <ellipse cx="24" cy="45.4" rx="6" ry="1.1" fill="#a8430a" />
    </svg>
  );
}

/** 촛불 그림을 검은 동그라미 위에 올린 배지. 주황 버튼 위에서도 원래 색이 잘 보입니다. */
export function CandleBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-14 shrink-0 place-items-center rounded-full bg-background shadow-inner",
        className,
      )}
    >
      <CandleIcon className="size-11" />
    </span>
  );
}
