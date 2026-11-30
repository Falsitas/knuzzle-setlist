-- 후기 폼 변경 (인스타 아이디 + 내용 → 닉네임 / 기억에 남는 곡 / 후기 / SNS 게시 동의)
-- 이미 comments 테이블이 있는 DB 에서 한 번만 실행하세요. (Supabase > SQL Editor)
-- 전체가 하나의 트랜잭션이라, 중간에 실패하면 아무것도 바뀌지 않습니다.
--
-- 기존 후기는 그대로 남습니다:
--   - instagram_id 값은 nickname 으로 옮겨집니다 (컬럼 이름만 바뀜)
--   - SNS 게시 동의는 받은 적이 없으므로 가장 안전한 'none'(게시 원하지 않음)으로 채웁니다
--   - 기억에 남는 곡은 비어 있게 됩니다

begin;

alter table comments rename column instagram_id to nickname;
alter table comments drop constraint if exists comments_instagram_id_check;
alter table comments add constraint comments_nickname_check
  check (char_length(nickname) between 1 and 20);

alter table comments drop constraint if exists comments_content_check;
alter table comments add constraint comments_content_check
  check (char_length(content) between 1 and 1000);

alter table comments add column favorite_song text
  constraint comments_favorite_song_check
  check (favorite_song is null or char_length(favorite_song) <= 100);

alter table comments add column sns_consent text not null default 'none'
  constraint comments_sns_consent_check
  check (sns_consent in ('anonymous', 'with_nickname', 'none'));

commit;
