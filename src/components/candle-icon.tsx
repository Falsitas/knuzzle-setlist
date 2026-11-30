import type { SVGProps } from "react";

/**
 * 불꽃이 살짝 일렁이는 촛불 아이콘 (lucide 아이콘처럼 className 으로 크기 지정).
 * - 몸통·받침: currentColor 선 (버튼 글자색을 따라감)
 * - 불꽃: 크림색 채움 + currentColor 테두리라 주황 버튼 위에서도 잘 보임
 * - 일렁임 애니메이션은 globals.css 의 .candle-icon__flame ("동작 줄이기" 설정 시 정지)
 */
export function CandleIcon({
  strokeWidth = 2,
  ...props
}: SVGProps<SVGSVGElement> & { strokeWidth?: number | string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* 불꽃 */}
      <g className="candle-icon__flame">
        <path d="M12 1.8 C15.2 5 15.2 8 12 9.8 C8.8 8 8.8 5 12 1.8 Z" fill="#fff3d6" strokeWidth={1.4} />
        <path d="M12 4.8 C13.2 6.2 13.2 7.4 12 8.4 C10.8 7.4 10.8 6.2 12 4.8 Z" fill="#ffc266" stroke="none" />
      </g>
      {/* 심지 */}
      <path d="M12 9.8 V11.5" />
      {/* 몸통 + 촛농 */}
      <path d="M8 11.5 H16 V20.5 H8 Z" />
      <path d="M8 13.8 C9.3 13.8 9.3 16.2 10.6 16.2 C11.9 16.2 11.9 13.8 13.2 13.8" />
      {/* 받침 */}
      <path d="M5 22.5 H19" />
    </svg>
  );
}
