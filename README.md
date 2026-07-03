# 내 성격에 딱 맞는 IT 부캐 찾기 (IT MBTI 테스트)

Next.js 15(App Router) + Tailwind CSS + Supabase로 구현한 IT 직장인 페르소나 MBTI 테스트입니다.

## 실행 방법

1. 패키지 설치

   ```bash
   npm install
   ```

2. Supabase 테이블 생성

   [Supabase 대시보드](https://supabase.com/dashboard) → 해당 프로젝트 → **SQL Editor**에서
   [`database/schema.sql`](./database/schema.sql) 내용을 실행해 `mbti_results` 테이블과
   RLS 정책, Realtime 발행을 설정합니다. (최초 1회만 실행하면 됩니다.)

3. Supabase 연동 정보

   `lib/supabaseClient.ts`에 프로젝트의 Supabase URL과 Publishable Key가 직접 하드코딩되어
   있습니다. 별도의 `.env` 파일이 없으므로, 다른 프로젝트로 교체할 때는 이 파일의 상수 값을
   직접 수정하세요.

4. 개발 서버 실행

   ```bash
   npm run dev
   ```

   브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 주요 기능

- **홈 화면**: 실시간 참여자 수 배너(Supabase 카운트 + Realtime 구독), 애니메이션 CTA 버튼
- **퀴즈 화면**: 8문항(E/I, S/N, T/F, J/P 각 2문항), 진행률 프로그레스 바, 답변 시 부드러운 전환 애니메이션
- **결과 화면**: 16가지 MBTI 조합별 IT 부캐 페르소나, 일상 특징 3가지, 최고/최악의 협업 파트너, 결과 링크 공유(Web Share API/클립보드) 및 다시하기
- **채점 로직**: 각 차원 선택지마다 1점씩 누적, 동점 시 I·N·T·P 우선 (`lib/scoring.ts`)
- **DB 연동**: 테스트 완료 시 `mbti_type`, `answers`를 `mbti_results` 테이블에 저장 (`app/quiz/page.tsx`)

## 폴더 구조

```
app/
  layout.tsx        루트 레이아웃, 폰트/배경 그라디언트
  page.tsx          홈 화면
  quiz/page.tsx      퀴즈 화면 (질문 로직 포함)
  result/page.tsx    결과 화면 진입점 (Suspense)
components/
  LiveCounterBanner.tsx  실시간 참여자 수 배너
  ProgressBar.tsx        퀴즈 진행률 바
  ResultClient.tsx       결과 화면 UI/공유 로직
lib/
  types.ts           공용 타입 정의
  questions.ts        8개 질문 데이터
  scoring.ts          MBTI 채점 로직
  personas.ts          16가지 IT 부캐 페르소나 데이터
  supabaseClient.ts     Supabase 클라이언트 초기화 (URL/Key 하드코딩)
database/
  schema.sql          Supabase 테이블/정책/Realtime 설정 SQL
```

## 배포 전 체크리스트

- [ ] Supabase SQL Editor에서 `database/schema.sql` 실행 여부 확인
- [ ] `lib/supabaseClient.ts`의 Project ID/Publishable Key가 사용할 Supabase 프로젝트와 일치하는지 확인
