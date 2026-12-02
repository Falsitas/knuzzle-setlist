import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { show } from "@/features/setlist/data";
import { cn } from "@/lib/utils";
import "./globals.css";

/*
 * 사이트 기본 폰트: Noto Sans KR 하나로 통일 (제목·본문·버튼, 영문·숫자 포함).
 * 셋리스트 페이지의 손글씨 폰트만 따로 씁니다 (src/features/setlist/fonts.ts).
 *
 * 영문 글자 범위(latin)는 미리 받아두고, 한글은 글자 범위별로 나뉜 파일 중
 * 페이지에 실제로 쓰인 것만 필요할 때 받아옵니다.
 */
const notoSansKr = Noto_Sans_KR({ subsets: ["latin"], variable: "--font-noto-sans-kr" });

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
    // suppressHydrationWarning: Grammarly 같은 브라우저 확장이 <html>/<body> 에 몰래 붙이는
    // 속성(data-gr-ext-installed 등) 때문에 생기는 하이드레이션 경고를 무시합니다.
    // 이 태그 자체의 속성 차이에만 적용되고, 안쪽 페이지 내용의 불일치는 그대로 잡아냅니다.
    <html
      lang="ko"
      className={cn("dark h-full antialiased", notoSansKr.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans" suppressHydrationWarning>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
