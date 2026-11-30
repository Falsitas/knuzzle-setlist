/** 포스터의 "1부 / SETLIST" 제목 */
export function SetlistHeading({ partTitle, subtitle }: { partTitle: string; subtitle?: string }) {
  return (
    <header className="mb-10 text-center">
      <p className="font-setlist-title text-3xl">{partTitle}</p>
      <h1 className="font-setlist-display text-7xl leading-none tracking-wide text-primary">
        SETLIST
      </h1>
      {subtitle && <p className="mt-4 text-sm text-muted-foreground">{subtitle}</p>}
    </header>
  );
}
