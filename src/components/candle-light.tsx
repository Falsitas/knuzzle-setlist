/**
 * 화면에 하나만 고정되는 촛불 장식.
 *
 * - position: fixed 라서 스크롤해도 같은 자리에 있고, 어떤 기기든 화면에 딱 하나만 보입니다.
 * - 위치: 본문 영역(최대 448px)의 오른쪽, 세로 55% 지점 (globals.css 의 .candle-light)
 *   모서리를 피하고, 왼쪽 정렬인 곡 제목·버튼 글자와 잘 겹치지 않는 자리입니다.
 * - 본문 뒤(z-index: -1)에 깔려서 글자나 버튼을 가리지 않고, 터치도 막지 않습니다.
 * - 불꽃이 살짝 일렁이며, "동작 줄이기" 설정을 켠 기기에서는 멈춰 있습니다.
 */
export function CandleLight() {
  return (
    <div aria-hidden="true" className="candle-light">
      <svg viewBox="0 0 120 150" width="120" height="150">
        <defs>
          <radialGradient id="candle-light-glow">
            <stop offset="0" stopColor="#ffb347" stopOpacity="0.55" />
            <stop offset="0.4" stopColor="#ff7a1a" stopOpacity="0.18" />
            <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 빛 번짐 */}
        <circle className="candle-light__glow" cx="60" cy="42" r="58" fill="url(#candle-light-glow)" />

        {/* 초 몸통 + 받침 */}
        <g
          fill="none"
          stroke="#ff7a1a"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.75"
        >
          <path d="M60 58 V66" />
          <path d="M44 66 H76 V122 H44 Z" />
          <path d="M44 76 C49 76 49 88 54 88 C59 88 59 76 64 76" />
          <path d="M36 122 H84" />
          <path d="M28 130 H92" />
        </g>

        {/* 불꽃 */}
        <g className="candle-light__flame">
          <path d="M60 18 C72 32 72 46 60 56 C48 46 48 32 60 18 Z" fill="#ffc266" />
          <path d="M60 30 C65 38 65 45 60 51 C55 45 55 38 60 30 Z" fill="#fff3d6" />
        </g>
      </svg>
    </div>
  );
}
