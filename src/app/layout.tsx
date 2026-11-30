import type { Metadata, Viewport } from "next";
import {
  Noto_Sans,
  Noto_Sans_KR,
  Noto_Serif_KR,
  Playfair_Display,
} from "next/font/google";
import { show } from "@/features/setlist/data";
import { cn } from "@/lib/utils";
import "./globals.css";

/*
 * 폰트 구성 (shadcn Sera 스타일 + 한글)
 * - 본문: Noto Sans(영문) → Noto Sans KR(한글)
 * - 제목: Playfair Display(영문 세리프) → Noto Serif KR(한글 세리프)
 * 브라우저가 글자마다 앞쪽 폰트부터 찾기 때문에, 영문은 Sera 원래 폰트로,
 * 한글은 KR 폰트로 표시됩니다. 조합은 globals.css 의 --font-sans/--font-heading.
 *
 * 한글 폰트는 미리 로드할 서브셋이 없어서 preload: false 로 두고,
 * 페이지에 실제로 쓰인 글자 범위의 파일만 필요할 때 받아옵니다.
 */
const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-noto-sans" });
const notoSansKr = Noto_Sans_KR({ preload: false, variable: "--font-noto-sans-kr" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const notoSerifKr = Noto_Serif_KR({ preload: false, variable: "--font-noto-serif-kr" });

export const metadata: Metadata = {
  title: `${show.title} 셋리스트`,
  description: `${show.date} · ${show.venue}`,
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={cn(
        "dark h-full antialiased",
        notoSans.variable,
        notoSansKr.variable,
        playfair.variable,
        notoSerifKr.variable,
      )}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
