import { sections } from "./data";

/**
 * data.ts 의 sections 순서대로 1부, 2부… 페이지(/setlist/1, /setlist/2…)가 만들어집니다.
 * 섹션을 추가하면 페이지도 자동으로 늘어납니다.
 */
export const parts = sections.map((section, i) => ({
  number: i + 1,
  href: `/setlist/${i + 1}`,
  ...section,
}));

export type Part = (typeof parts)[number];

/** URL 의 "1", "2" 를 해당 부로 바꿉니다. 없는 번호면 null. */
export function getPart(param: string): Part | null {
  const n = Number(param);
  return parts.find((p) => p.number === n) ?? null;
}
