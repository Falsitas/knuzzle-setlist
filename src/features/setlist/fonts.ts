import { Gaegu, Permanent_Marker, Yeon_Sung } from "next/font/google";

/*
 * 셋리스트 포스터(1부 SETLIST 이미지)와 비슷하게 맞춘 손글씨 폰트.
 * - Yeon Sung        : 곡 제목, 곡 번호, "1부" (굵은 손글씨)
 * - Gaegu            : 아티스트, 메모 (얇은 손글씨)
 * - Permanent Marker : "SETLIST" 큰 글자 (마커 손글씨, 영문 전용)
 *
 * next/font 는 빌드할 때 폰트 파일을 내려받아 이 사이트에 함께 넣어 배포합니다
 * (/_next/static/media/*.woff2). 그래서 접속하는 기기에 폰트가 없어도,
 * Google 서버에 연결하지 않고 우리 사이트에서 받아 항상 같은 폰트로 보입니다.
 * 한글 폰트는 글자 범위별로 나뉜 파일 중 페이지에 실제로 쓰인 것만 받습니다.
 *
 * 셋리스트 페이지에서만 쓰므로 여기서 불러와 해당 페이지에만 적용합니다.
 * 실제 글꼴 지정은 globals.css 의 --font-setlist-* 에서 합니다.
 */
const yeonSung = Yeon_Sung({ weight: "400", subsets: ["latin"], variable: "--font-yeon-sung" });
const gaegu = Gaegu({ weight: "400", subsets: ["latin"], variable: "--font-gaegu" });
const permanentMarker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-permanent-marker",
});

/** 셋리스트 페이지 최상위 요소의 className 에 넣어주세요. */
export const setlistFontVariables = [
  yeonSung.variable,
  gaegu.variable,
  permanentMarker.variable,
].join(" ");
