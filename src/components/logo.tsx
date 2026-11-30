import Image from "next/image";
import { cn } from "@/lib/utils";
import logo from "../../public/knuzzle_logo.png";

/**
 * 밴드 로고 (public/knuzzle_logo.png, 934×567).
 * 정적 import 라서 크기는 자동으로 잡히고, next/image 가 기기에 맞는 크기로 줄여서 보냅니다.
 *
 * 로고 이미지에 검은 배경이 있어서, mix-blend-lighten 으로 검은 부분이 뒤 배경(크리스마스 패턴)에
 * 자연스럽게 섞이게 합니다. 밝은 로고 부분은 그대로 보입니다.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src={logo}
      alt="너즐 BAND KNUZZLE"
      priority
      sizes="(max-width: 448px) 100vw, 448px"
      className={cn("mix-blend-lighten", className)}
    />
  );
}
