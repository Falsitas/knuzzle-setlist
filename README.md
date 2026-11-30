# Setlist

모바일용 공연 셋리스트 + 공연 후기. Next.js 16 (App Router) + PostgreSQL, 배포는 Vercel + Supabase.

## 페이지

| 경로 | 내용 |
|---|---|
| `/` | 대문: 로고, 공연 정보, 각 페이지로 가는 링크 |
| `/setlist/1`, `/setlist/2` | 1부, 2부 셋리스트. `data.ts` 의 `sections` 순서대로 만들어지며, 섹션을 추가하면 페이지도 늘어남 |
| `/reviews` | 공연 후기 작성 + 남겨진 후기 목록 (최신순) |

## 구조

기능(feature) 단위로 나눕니다. `app/` 은 라우팅만, 실제 화면과 로직은 `features/` 에 둡니다.

```
db/
  schema.sql                 후기(comments) 테이블 생성 SQL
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
- Sera 기본 폰트는 영문 전용이라, 한글은 Noto Sans KR(본문) / Noto Serif KR(제목)으로 이어지게 했습니다.
- 셋리스트 페이지만 포스터와 비슷한 손글씨 폰트를 씁니다 (`src/features/setlist/fonts.ts`)
  - 곡 제목·번호: Yeon Sung / 아티스트·메모: Gaegu / "SETLIST": Permanent Marker
- 모든 폰트는 `next/font` 로 빌드 시 내려받아 사이트에 함께 배포됩니다 (`/_next/static/media`).
  접속 기기에 폰트가 없어도, Google 서버 연결 없이 항상 같은 폰트로 보입니다.
  - Tailwind 클래스: `font-setlist-title`, `font-setlist-note`, `font-setlist-display`

## 로컬 실행

```powershell
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다. `DATABASE_URL` 이 없으면 메모리 저장소를 써서 DB 없이도 동작하고, 서버를 재시작하면 후기가 사라집니다.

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

프로덕션에서 `DATABASE_URL` 이 없으면 메모리 저장소로 넘어가지 않고 에러가 납니다 (후기가 조용히 사라지는 것을 막기 위함).

## 후기 관련 현재 상태

- 로그인 없이 인스타그램 아이디 + 내용으로 작성 (내용 500자 제한)
  - 아이디는 앞의 `@` 를 떼고 소문자로 저장, 인스타 규칙(영문/숫자/`.`/`_`, 30자)으로 검사
  - 목록에서 `@아이디` 를 누르면 인스타 프로필로 이동
  - **본인 인증은 하지 않음.** 다른 사람 아이디를 입력해도 막을 수 없음
- `/reviews` 한 페이지에서 작성하고, 등록하면 폼이 비워지고 아래 목록이 바로 갱신됨
- 스팸 방지는 숨김 필드(honeypot)만 있음. 스팸이 늘면 Cloudflare Turnstile 이나 요청 횟수 제한을 추가하세요.
- 삭제/수정 기능 없음. 지금은 Supabase 대시보드 Table Editor 에서 직접 지웁니다.
