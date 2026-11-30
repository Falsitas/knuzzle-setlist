import Image from "next/image";
import logo from "../../public/knuzzle_logo.png";

/**
 * 밴드 로고 (public/knuzzle_logo.png, 934×567).
 * 정적 import 라서 크기는 자동으로 잡히고, next/image 가 기기에 맞는 크기로 줄여서 보냅니다.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src={logo}
      alt="너즐 BAND KNUZZLE"
      priority
      sizes="(max-width: 448px) 100vw, 448px"
      className={className}
    />
  );
}
