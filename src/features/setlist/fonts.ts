import { Chewy, Gaegu, Yeon_Sung } from "next/font/google";

/*
 * 셋리스트 포스터(1부 SETLIST 이미지)와 비슷하게 맞춘 손글씨 폰트.
 * - Yeon Sung : 곡 제목, 곡 번호, "1부" (굵은 손글씨)
 * - Gaegu     : 아티스트, 메모 (얇은 손글씨)
 * - Chewy     : "SETLIST" 큰 글자 (굵고 둥근 마커 느낌, 영문 전용)
 * 셋리스트 페이지에서만 쓰므로 여기서 불러와 해당 페이지에만 적용합니다.
 * 실제 글꼴 지정은 globals.css 의 --font-setlist-* 에서 합니다.
 */
const yeonSung = Yeon_Sung({ weight: "400", subsets: ["latin"], variable: "--font-yeon-sung" });
const gaegu = Gaegu({ weight: "400", subsets: ["latin"], variable: "--font-gaegu" });
const chewy = Chewy({ weight: "400", subsets: ["latin"], variable: "--font-chewy" });

/** 셋리스트 페이지 최상위 요소의 className 에 넣어주세요. */
export const setlistFontVariables = [yeonSung.variable, gaegu.variable, chewy.variable].join(" ");
