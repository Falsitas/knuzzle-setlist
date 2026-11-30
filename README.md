# Setlist

모바일용 셋리스트 페이지 + 하단 댓글. Next.js 16 (App Router) + PostgreSQL, 배포는 Vercel + Supabase.

## 구조

| 파일 | 역할 |
|---|---|
| `src/data/setlist.ts` | 공연 정보와 곡 목록 (여기만 고치면 셋리스트 변경) |
| `src/app/page.tsx` | 메인 페이지 (셋리스트 + 댓글 목록 + "댓글 쓰기" 버튼) |
| `src/app/write/page.tsx` | 댓글 작성 페이지 (`/write`) |
| `src/components/CommentList.tsx` | 댓글 목록 (서버 컴포넌트) |
| `src/components/CommentForm.tsx` | 댓글 입력 폼: 인스타 아이디 + 내용 (클라이언트 컴포넌트) |
| `src/app/actions.ts` | 댓글 등록 Server Action (입력값 검증) |
| `src/lib/comments.ts` | 댓글 DB 로직. 나중에 백엔드를 분리하면 이 파일만 교체 |
| `src/lib/db.ts` | Postgres 연결 |
| `src/app/globals.css` | 색 테마 (`:root` 의 shadcn 색 변수, 검정 + 주황) |
| `src/app/layout.tsx` | 폰트 (영문 Sera 폰트 + 한글 Noto Sans KR / Noto Serif KR) |
| `src/components/ui/*` | shadcn/ui 컴포넌트 (Sera 스타일, 직접 수정 가능) |
| `db/schema.sql` | 댓글 테이블 생성 SQL |

## UI

- Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com) **Sera** 스타일 (Radix 기반, `components.json`)
- 컴포넌트 추가: `npx shadcn@latest add <이름>` (예: `dialog`, `sonner`)
- Sera 기본 폰트는 영문 전용이라, 한글은 Noto Sans KR(본문) / Noto Serif KR(제목)으로 이어지게 했습니다.

## 로컬 실행

```powershell
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다. `DATABASE_URL` 이 없으면 메모리 저장소를 써서 DB 없이도 동작하고, 서버를 재시작하면 댓글이 사라집니다.

실제 DB로 테스트하려면 `.env.example` 을 `.env.local` 로 복사하고 `DATABASE_URL` 을 채우세요.

## 배포

### 1. Supabase

1. 프로젝트를 만듭니다 (Region: Northeast Asia (Seoul) 권장).
2. **SQL Editor** 에서 `db/schema.sql` 내용을 실행합니다.
3. **Connect** 버튼 → **Transaction pooler** 연결 문자열(포트 `6543`)을 복사하고, `[YOUR-PASSWORD]` 를 DB 비밀번호로 바꿉니다.

### 2. Vercel

1. 이 저장소를 GitHub 에 올리고 Vercel 에서 Import 합니다.
2. **Environment Variables** 에 `DATABASE_URL` = (위에서 복사한 연결 문자열) 을 추가합니다.
3. Deploy.

프로덕션에서 `DATABASE_URL` 이 없으면 메모리 저장소로 넘어가지 않고 에러가 납니다 (댓글이 조용히 사라지는 것을 막기 위함).

## 댓글 관련 현재 상태

- 로그인 없이 인스타그램 아이디 + 내용으로 작성 (내용 500자 제한)
  - 아이디는 앞의 `@` 를 떼고 소문자로 저장, 인스타 규칙(영문/숫자/`.`/`_`, 30자)으로 검사
  - 목록에서 `@아이디` 를 누르면 인스타 프로필로 이동
  - **본인 인증은 하지 않음.** 다른 사람 아이디를 입력해도 막을 수 없음
- 등록 후 메인 페이지의 댓글 위치(`/#comments`)로 돌아감
- 스팸 방지는 숨김 필드(honeypot)만 있음. 스팸이 늘면 Cloudflare Turnstile 이나 요청 횟수 제한을 추가하세요.
- 삭제/수정 기능 없음. 지금은 Supabase 대시보드 Table Editor 에서 직접 지웁니다.
