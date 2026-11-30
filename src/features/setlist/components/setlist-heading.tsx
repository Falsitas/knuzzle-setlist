/** 포스터의 "1부 / SETLIST" 제목 */
export function SetlistHeading({ partTitle, subtitle }: { partTitle: string; subtitle?: string }) {
  return (
    <header className="mb-10 text-center">
      <p className="font-setlist-title text-3xl">{partTitle}</p>
      {/* 폭이 넓은 폰트라 좁은 폰(320px)에서도 잘리지 않게 화면 폭에 맞춰 크기 조절 */}
      <h1 className="font-setlist-display text-[clamp(3rem,19vw,4.5rem)] leading-none tracking-wide text-primary">
        SETLIST
      </h1>
      {subtitle && <p className="mt-4 text-sm text-muted-foreground">{subtitle}</p>}
    </header>
  );
}
