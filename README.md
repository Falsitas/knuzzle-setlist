# Setlist

모바일용 공연 셋리스트 + 공연 후기. Next.js 16 (App Router) + PostgreSQL, 배포는 Vercel + Supabase.

## 페이지

| 경로 | 내용 |
|---|---|
| `/` | 대문: 로고, 공연 정보, 각 페이지로 가는 링크 |
| `/setlist/1`, `/setlist/2` | 1부, 2부 셋리스트. `data.ts` 의 `sections` 순서대로 만들어지며, 섹션을 추가하면 페이지도 늘어남 |
| `/reviews` | 공연 후기 이벤트 폼 + 남겨진 후기 목록 (SNS 게시 동의한 후기만, 최신순) |

## 구조

기능(feature) 단위로 나눕니다. `app/` 은 라우팅만, 실제 화면과 로직은 `features/` 에 둡니다.

```
db/
  schema.sql                 후기(comments) 테이블 생성 SQL (새 DB 용)
  migrations/                이미 있는 DB 를 바꿀 때 실행하는 변경 SQL (날짜순)
src/
  app/                       라우팅 (페이지는 features 를 조립만 함)
    layout.tsx               폰트, 메타데이터
    globals.css              색 테마 (:root 의 shadcn 변수, 검정 + 주황)
    page.tsx                 /                대문
    setlist/[part]/page.tsx  /setlist/1, /2   1부·2부 셋리스트
    reviews/page.tsx         /reviews         공연 후기
  features/
    setlist/
      data.ts                공연 정보와 곡 목록 (여기만 고치면 셋리스트 변경)
      parts.ts               sections → 1부·2부 페이지 정보 (번호, 주소)
      types.ts
      components/song-list.tsx
    comments/                공연 후기 (DB 테이블 이름이 comments 라서 코드도 이 이름 유지)
      actions.ts             등록 Server Action ("use server")
      service.ts             DB 조회/저장 (server-only). 백엔드 분리 시 이 파일만 교체
      memory-store.ts        DATABASE_URL 없을 때 쓰는 로컬 개발용 저장소
      validation.ts          입력 규칙 (서버·클라이언트 공용)
      types.ts
      components/comment-list.tsx, comment-form.tsx
  components/                여러 페이지 공용 컴포넌트
    logo.tsx                 밴드 로고 (public/knuzzle_logo.png)
    page-header.tsx
    back-link.tsx            "처음으로" 링크
    ui/                      shadcn/ui 컴포넌트 (Sera 스타일, 직접 수정 가능)
  lib/
    db.ts                    Postgres 연결
    utils.ts                 cn() 등 공용 유틸
```

### 규칙

- **새 기능**은 `src/features/<기능>/` 폴더를 만들고 같은 구성(actions, service, types, components)을 따릅니다.
- **페이지**(`app/**/page.tsx`)에는 로직을 넣지 않고 features 의 컴포넌트를 조립만 합니다.
- **DB 접근**은 각 기능의 `service.ts` 에서만 합니다 (`import "server-only"`).
- **여러 기능이 같이 쓰는 것**만 `src/components`, `src/lib` 로 올립니다.
- 파일 이름은 shadcn 과 맞춰 **kebab-case** (`comment-form.tsx`), 컴포넌트 이름은 PascalCase.

## UI

- Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com) **Sera** 스타일 (Radix 기반, `components.json`)
- 컴포넌트 추가: `npx shadcn@latest add <이름>` (예: `dialog`, `sonner`)
- 사이트 기본 폰트는 **Noto Sans KR** 하나 (제목·본문·버튼, 영문·숫자 포함). `src/app/layout.tsx`
- 셋리스트 페이지만 포스터와 비슷한 손글씨 폰트를 씁니다 (`src/features/setlist/fonts.ts`)
  - 곡 제목·번호: Yeon Sung / 아티스트·메모: Gaegu / "SETLIST": Permanent Marker
  - Tailwind 클래스: `font-setlist-title`, `font-setlist-note`, `font-setlist-display`
- 모든 폰트는 `next/font` 로 빌드 시 내려받아 사이트에 함께 배포됩니다 (`/_next/static/media`).
  접속 기기에 폰트가 없어도, Google 서버 연결 없이 항상 같은 폰트로 보입니다.

## 로컬 실행

```powershell
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다. `DATABASE_URL` 이 없으면 메모리 저장소를 써서 DB 없이도 동작하고, 서버를 재시작하면 후기가 사라집니다.

실제 DB로 테스트하려면 `.env.example` 을 `.env.local` 로 복사하고 `DATABASE_URL` 을 채우세요.

### 환경변수

| 이름 | 용도 | 비워두면 |
|---|---|---|
| `DATABASE_URL` | Supabase Postgres 연결 문자열 | 개발: 메모리 저장소 / 배포: 에러 |
| `DONATION_ACCOUNT` | 모든 페이지 하단 푸터의 후원 계좌 한 줄 (예: `OO은행 000-0000-0000 (예금주 OOO)`) | 푸터가 나오지 않음 (개발 중에는 자리 안내만 표시) |

- 둘 다 `.env` / `.env.local` (git 에 올라가지 않음) 과 Vercel 환경변수에만 넣습니다.
- `DONATION_ACCOUNT` 는 페이지에 그대로 표시되는 값이라 방문자에게는 보입니다. 저장소에 남기지 않기 위해 환경변수로 둔 것입니다.
- 페이지는 빌드 때 미리 만들어지므로 `DONATION_ACCOUNT` 를 바꾸면 다시 빌드(배포)해야 반영됩니다.

## 배포

### 1. Supabase

1. 프로젝트를 만듭니다 (Region: Northeast Asia (Seoul) 권장).
2. **SQL Editor** 에서 `db/schema.sql` 내용을 실행합니다.
   - 이미 테이블이 있는 DB 라면 `schema.sql` 대신 `db/migrations/` 의 파일 중 아직 실행하지 않은 것을 날짜순으로 실행합니다.
   - DB 변경이 있는 코드를 배포할 때는 **마이그레이션을 먼저 실행한 뒤** 배포하세요. 순서가 바뀌면 후기 저장·조회가 실패합니다.
3. **Connect** 버튼 → **Transaction pooler** 연결 문자열(포트 `6543`)을 복사하고, `[YOUR-PASSWORD]` 를 DB 비밀번호로 바꿉니다.

### 2. Vercel

1. 이 저장소를 GitHub 에 올리고 Vercel 에서 Import 합니다.
2. **Environment Variables** 에 `DATABASE_URL` = (위에서 복사한 연결 문자열), `DONATION_ACCOUNT` = (후원 계좌 한 줄) 을 추가합니다.
3. Deploy.

프로덕션에서 `DATABASE_URL` 이 없으면 메모리 저장소로 넘어가지 않고 에러가 납니다 (후기가 조용히 사라지는 것을 막기 위함).

## 후기 관련 현재 상태

- 로그인 없이 작성하는 이벤트 폼 (구글 폼과 같은 4문항)
  1. 이름 또는 닉네임 (필수, 20자) — 이벤트 당첨자 발표용
  2. 오늘 가장 기억에 남는 곡 (선택, 100자) — 셋리스트 곡이 추천 목록으로 뜸, 직접 입력도 가능
  3. 공연 후기 (필수, 1000자)
  4. SNS 게시 동의 (필수) — 익명 / 닉네임과 함께 / 게시 원하지 않음
- 필수 항목을 모두 채워야 제출 버튼이 켜짐. 제출하면 폼이 비워지고 아래 목록이 바로 갱신됨
- 목록 공개 규칙 (`features/comments/service.ts` 의 `listPublicComments`)
  - **게시 원하지 않음**: DB 에만 저장되고 페이지에는 나오지 않음
  - **익명**: 닉네임 대신 "익명"으로 표시 (닉네임은 페이지로 아예 보내지 않음)
  - **닉네임과 함께**: 닉네임으로 표시
- 당첨자 추첨·SNS 게시용 전체 데이터는 Supabase 대시보드 Table Editor 에서 확인 (`sns_consent` 컬럼으로 구분)
- 스팸 방지는 숨김 필드(honeypot)만 있음. 스팸이 늘면 Cloudflare Turnstile 이나 요청 횟수 제한을 추가하세요.
- 삭제/수정 기능 없음. 지금은 Supabase 대시보드 Table Editor 에서 직접 지웁니다.
