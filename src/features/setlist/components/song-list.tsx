import type { Song } from "../types";

/** 한 부의 곡 목록. 번호는 1부터 시작합니다. */
export function SongList({ songs }: { songs: Song[] }) {
  return (
    <ol>
      {songs.map((song, i) => (
        <li key={`${i}-${song.title}`} className="flex items-baseline gap-4 border-b py-3.5">
          {/* Playfair 기본 숫자는 높이가 들쭉날쭉한 old-style 라서 lining 으로 맞춤 */}
          <span className="w-6 shrink-0 text-right font-heading text-sm lining-nums tabular-nums text-primary">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="flex-1">
            <span className="block text-base">{song.title}</span>
            {song.note && (
              <span className="block text-xs text-muted-foreground">{song.note}</span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}
