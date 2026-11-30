import type { Song } from "../types";

/** 한 부의 곡 목록. 번호는 1부터 시작합니다. 폰트는 포스터에 맞춘 손글씨(fonts.ts). */
export function SongList({ songs }: { songs: Song[] }) {
  return (
    <ol className="space-y-1">
      {songs.map((song, i) => (
        <li key={`${i}-${song.title}`} className="flex items-baseline gap-3 py-1.5">
          {/* 포스터처럼 번호는 살짝 기울임 */}
          <span className="w-9 shrink-0 font-setlist-title text-xl italic text-primary">
            {String(i + 1).padStart(2, "0")}.
          </span>
          <span className="flex-1">
            <span className="font-setlist-title text-2xl leading-tight">{song.title}</span>
            {song.artist && (
              <span className="ml-2 font-setlist-note text-base text-muted-foreground">
                - {song.artist}
              </span>
            )}
            {/* note 에 \n 을 넣으면 줄이 나뉩니다 (멤버 포지션 여러 줄 등) */}
            {song.note && (
              <span className="mt-0.5 block whitespace-pre-line font-setlist-note text-sm leading-snug text-muted-foreground">
                {song.note}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}
