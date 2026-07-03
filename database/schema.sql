-- Supabase 대시보드 > SQL Editor 에서 실행하세요.
-- 테스트 결과를 저장하는 테이블 생성
create table if not exists public.mbti_results (
  id uuid primary key default gen_random_uuid(),
  mbti_type text not null,
  answers jsonb not null,
  created_at timestamptz not null default now()
);

-- 홈 화면 실시간 카운터가 postgres_changes 이벤트를 받을 수 있도록 Realtime 발행 등록
alter publication supabase_realtime add table public.mbti_results;

-- Row Level Security 활성화
alter table public.mbti_results enable row level security;

-- 익명(anon) 사용자가 결과를 저장(INSERT)할 수 있도록 허용
create policy "Allow public insert" on public.mbti_results
  for insert
  to anon
  with check (true);

-- 익명(anon) 사용자가 참여자 수 집계를 위해 조회(SELECT)할 수 있도록 허용
create policy "Allow public read" on public.mbti_results
  for select
  to anon
  using (true);
