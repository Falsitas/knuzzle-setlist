import type { SetlistSection } from "../types";

/** 섹션(Main, Encore 등)별 곡 목록. 곡 번호는 섹션이 바뀌어도 이어집니다. */
export function Setlist({ sections }: { sections: SetlistSection[] }) {
  const sectionStarts = sections.map((_, i) =>
    sections.slice(0, i).reduce((sum, s) => sum + s.songs.length, 1),
  );

  return (
    <>
      {sections.map((section, sectionIndex) => (
        <section key={section.title} className="mb-10">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">
            {section.title}
          </h2>
          <ol>
            {section.songs.map((song, songIndex) => {
              const index = sectionStarts[sectionIndex] + songIndex;
              return (
                <li
                  key={`${section.title}-${song.title}`}
                  className="flex items-baseline gap-4 border-b py-3.5"
                >
                  {/* Playfair 기본 숫자는 높이가 들쭉날쭉한 old-style 라서 lining 으로 맞춤 */}
                  <span className="w-6 shrink-0 text-right font-heading text-sm lining-nums tabular-nums text-primary">
                    {String(index).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block text-base">{song.title}</span>
                    {song.note && (
                      <span className="block text-xs text-muted-foreground">
                        {song.note}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}
