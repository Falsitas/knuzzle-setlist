-- Supabase 대시보드 > SQL Editor 에 붙여넣고 실행하세요.

create table if not exists comments (
  id            bigint generated always as identity primary key,
  page_slug     text        not null default 'main',
  -- 인스타그램 아이디 (@ 제외, 소문자로 저장). 본인 인증은 하지 않음.
  instagram_id  text        not null check (instagram_id ~ '^[a-z0-9._]{1,30}$'),
  content       text        not null check (char_length(content) between 1 and 500),
  created_at    timestamptz not null default now()
);

create index if not exists comments_page_created_idx
  on comments (page_slug, created_at);

-- Supabase 는 public 스키마의 테이블을 REST API(anon key)로 자동 노출합니다.
-- 이 앱은 서버에서 DATABASE_URL 로 직접 접속하므로 REST 접근은 필요 없습니다.
-- RLS 를 켜고 정책을 만들지 않으면 REST API 를 통한 읽기/쓰기가 모두 막힙니다.
-- (DATABASE_URL 의 postgres 계정은 RLS 의 영향을 받지 않습니다.)
alter table comments enable row level security;
