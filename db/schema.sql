-- 새 Supabase 프로젝트에서 처음 한 번: 대시보드 > SQL Editor 에 붙여넣고 실행하세요.
-- 이미 comments 테이블이 있는 DB 는 이 파일 대신 db/migrations/ 의 변경 SQL 을 순서대로 실행하세요.

create table if not exists comments (
  id             bigint generated always as identity primary key,
  page_slug      text        not null default 'main',
  -- 이름 또는 닉네임 (이벤트 당첨자 발표용)
  nickname       text        not null check (char_length(nickname) between 1 and 20),
  -- 오늘 가장 기억에 남는 곡 (선택)
  favorite_song  text        check (favorite_song is null or char_length(favorite_song) <= 100),
  -- 공연 후기
  content        text        not null check (char_length(content) between 1 and 1000),
  -- SNS(공식 인스타그램) 게시 동의: 익명 / 닉네임과 함께 / 게시 원하지 않음
  sns_consent    text        not null default 'none'
                 check (sns_consent in ('anonymous', 'with_nickname', 'none')),
  created_at     timestamptz not null default now()
);

create index if not exists comments_page_created_idx
  on comments (page_slug, created_at);

-- Supabase 는 public 스키마의 테이블을 REST API(anon key)로 자동 노출합니다.
-- 이 앱은 서버에서 DATABASE_URL 로 직접 접속하므로 REST 접근은 필요 없습니다.
-- RLS 를 켜고 정책을 만들지 않으면 REST API 를 통한 읽기/쓰기가 모두 막힙니다.
-- (DATABASE_URL 의 postgres 계정은 RLS 의 영향을 받지 않습니다.)
alter table comments enable row level security;
