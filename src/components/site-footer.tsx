import { CopyButton } from "@/components/copy-button";

/**
 * 모든 페이지 하단에 붙는 공통 푸터 (layout.tsx).
 *
 * 후원 계좌는 저장소에 남기지 않도록 환경변수 DONATION_ACCOUNT 에서 읽습니다.
 *   - 로컬: .env 에  DONATION_ACCOUNT=은행 000-0000-0000 (예금주 OOO)
 *   - 배포: Vercel > Settings > Environment Variables 에 같은 이름으로 추가 후 재배포
 * 값이 없으면 푸터를 그리지 않습니다. (개발 중에는 자리 확인용 안내만 표시)
 *
 * 참고: 페이지는 빌드 때 미리 만들어지므로, 값을 바꾸면 다시 빌드(배포)해야 반영됩니다.
 */
export function SiteFooter() {
  const account = process.env.DONATION_ACCOUNT?.trim();

  if (!account) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <footer className="mx-auto w-full max-w-md px-5 pb-10">
        <p className="border-t border-dashed pt-6 text-center text-xs text-muted-foreground">
          후원 계좌 자리 · .env 에 DONATION_ACCOUNT 를 넣으면 여기에 표시돼요 (개발 중에만 보이는 안내)
        </p>
      </footer>
    );
  }

  return (
    <footer className="mx-auto w-full max-w-md px-5 pb-10">
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t pt-6 text-center text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">후원 계좌</span>
        <span className="break-all tabular-nums">{account}</span>
        <CopyButton value={account} label="후원 계좌 복사" />
      </div>
    </footer>
  );
}
