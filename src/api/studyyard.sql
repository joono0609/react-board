-- =========================================
-- 1) 게시판 테이블
-- =========================================
create table if not exists public.boards (
  id          bigint generated always as identity primary key,
  title       varchar(100) not null check (char_length(trim(title)) > 0),
  writer      varchar(50)  not null check (char_length(trim(writer)) > 0),
  content     text         not null check (char_length(trim(content)) > 0),
  views       integer      not null default 0,
  created_at  timestamptz  not null default now(),
  updated_at  timestamptz  not null default now()
);

-- 최신순 정렬 및 검색용 인덱스
create index if not exists idx_boards_created_at on public.boards (created_at desc);

-- =========================================
-- 2) 수정일 자동 갱신 트리거
--    (제목/작성자/내용이 바뀔 때만 갱신 → 조회수 증가로는 수정일이 바뀌지 않음)
-- =========================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  if (new.title, new.writer, new.content) is distinct from (old.title, old.writer, old.content) then
    new.updated_at = now();
  end if;
  return new;
end;
$$;

drop trigger if exists trg_boards_updated_at on public.boards;
create trigger trg_boards_updated_at
before update on public.boards
for each row execute function public.set_updated_at();

-- =========================================
-- 3) 조회수 증가 함수 (RPC)
--    DB 안에서 views = views + 1 로 처리하므로 동시 조회 시에도 값이 정확함
-- =========================================
create or replace function public.increment_views(board_id bigint)
returns integer
language sql
security definer
set search_path = public
as $$
  update public.boards
     set views = views + 1
   where id = board_id
  returning views;
$$;

grant execute on function public.increment_views(bigint) to anon, authenticated;

-- =========================================
-- 4) RLS(Row Level Security) 정책
--    로그인 없이 누구나 CRUD 가능한 "학습용" 정책
-- =========================================
alter table public.boards enable row level security;

create policy "boards_select_all" on public.boards
  for select using (true);

create policy "boards_insert_all" on public.boards
  for insert with check (true);

create policy "boards_update_all" on public.boards
for update using (true) with check (true);

create policy "boards_delete_all" on public.boards
  for delete using (true);

-- =========================================
-- 5) 테스트 데이터 (선택)
-- =========================================
insert into public.boards (title, writer, content)
select '테스트 게시글 ' || g, '관리자', '테스트 내용입니다. ' || g
from generate_series(1, 25) as g;

-- ROLE 지정(권한)

-- 1) public 스키마 사용 권한
grant usage on schema public to anon, authenticated;

-- 2) boards 테이블 CRUD 권한
grant select, insert, update, delete on table public.boards to anon, authenticated;

-- 3) 자동 증가 번호(identity) 시퀀스 사용 권한 (안전하게 함께 부여)
grant usage, select on all sequences in schema public to anon, authenticated;

-- 4) 조회수 증가 함수 실행 권한
grant execute on function public.increment_views(bigint) to anon, authenticated;

-- 5) Supabase API(PostgREST)가 변경 사항을 바로 인식하도록 스키마 캐시 갱신
notify pgrst, 'reload schema';
