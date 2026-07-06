# Task Checklist

## Project

Food Log MVP

기준 문서: [PRD.md](./PRD.md), [TRD.md](./TRD.md)

---

## 진행 원칙

- 순서: 인프라 → 기능(음식 → 음료/주류 → 물 → 캘린더) → 홈/설정 → QA
- MVP는 **단일 사용자, 인증 없음**이지만, 추후 인증 추가를 고려해 모든 테이블에 `user_id` 컬럼(nullable, FK는 미리 걸지 않음)을 미리 둔다.
- 음성 입력은 **브라우저 Web Speech API**로 텍스트 변환 후, 음식/음료 텍스트 추출 파이프라인에 그대로 태운다. (Chrome 등 지원 브라우저 한정, 미지원 브라우저는 텍스트/이미지 입력으로 폴백 안내)

---

## Phase 0. 프로젝트 셋업 / 인프라

- [x] Git 저장소 초기화 및 `.gitignore`
- [x] Vite + React + TypeScript 프로젝트 스캐폴딩 (`app/`, npm)
- [x] Tailwind CSS 설치 및 설정 (v4, `@tailwindcss/vite`)
- [x] shadcn/ui 설치 및 기본 컴포넌트(Button 등) 세팅
- [x] React Router 설치 (`react-router`) — 라우트 구조는 Phase 1에서 설계
- [x] TanStack Query 설치 (`@tanstack/react-query`) — Provider 연결은 Phase 1에서
- [x] Lint / Prettier 설정 (Vite 템플릿 기본 `oxlint` + Prettier, `prettier-plugin-tailwindcss` 포함)
- [x] Supabase 프로젝트 생성
- [x] Supabase client 초기화 코드 작성 (`app/src/lib/supabase.ts`, `.env.example`)
  - [x] 실제 `.env` 값(URL/anon key) 채우기
- [x] Supabase DB 스키마 설계 및 마이그레이션 SQL 작성 (`app/supabase/migrations/0001_init.sql`)
  - [x] `food_records` (id, user_id nullable, date, time, meal_type, food_name, memo, image_url, created_at)
  - [x] `drink_records` (id, user_id nullable, date, time, drink_name, category, quantity, created_at)
  - [x] `water_records` (id, user_id nullable, date, time, ml, created_at)
  - [x] 실제 Supabase 프로젝트에 마이그레이션 적용 (REST API로 3개 테이블 확인 완료)
- [x] Supabase Storage 버킷 생성 (`record-images`, public) — anon 쓰기 RLS 정책은 Phase 2(음식 기록)에서 추가 예정
- [ ] Claude API 키 발급 — **사용자 직접 진행, 나중에 설정** (`.env.example`에 `ANTHROPIC_API_KEY` 자리 마련됨)
- [x] Vercel 프로젝트 연결 및 배포 파이프라인 확인 (GitHub 연동) — 사용자가 직접 Vercel 대시보드에서 연결/배포 완료, 프로덕션 URL: https://foodlog-henna.vercel.app/

---

## Phase 1. 공통 레이아웃 / 라우팅

- [x] 앱 셸(레이아웃) 컴포넌트 (`AppShell`: 헤더 + 하단 네비게이션)
- [x] 라우트 정의: `/` (Home), `/calendar`, `/add`, `/settings` (+ 미매치 경로는 `/`로 리다이렉트)
- [x] 하단 네비게이션 바 (`BottomNav`, Add는 중앙 돌출 FAB 스타일)
- [x] 공통 로딩/에러 상태 UI (`QueryState`/`LoadingSpinner`/`ErrorState`, TanStack Query `isPending`/`isError` 연동 대비)

---

## Phase 2. 음식 기록

- [x] Add Record 페이지 내 "음식" 탭/모드 UI (`ToggleGroup` 기반, 음료/물은 Phase 3/4용 disabled 자리)
- [x] 텍스트(음식명) 수동 입력 → 저장 플로우 — AI 추출은 Phase 9로 이관, 음식명 필드가 그 대상
- [x] 이미지 업로드 → Supabase Storage(`record-images`) 업로드 → 저장 플로우 — AI 이미지 인식은 Phase 9
- [ ] 음성 입력 — Phase 9(Web Speech API)로 이관, 이번 Phase에서는 미구현
- [x] 날짜 / 시간(현재 시각 자동 입력, 수정 가능) / 식사 구분(토글 칩) 입력 UI
- [x] 메모 입력 필드
- [x] `food_records` 저장 (`useCreateFoodRecord` mutation, 이미지 optional)
- [x] 특정 날짜 음식 기록 목록 조회 훅 (`useFoodRecordsByDate`, 오늘 기록 리스트로 저장 확인에 재사용)

---

## Phase 3. 음료 및 주류 기록

- [x] Add Record 페이지 내 "음료" 탭/모드 UI (음식과 동일한 `ToggleGroup` 모드 전환)
- [x] 음료 카테고리 정의 (커피/차/탄산음료/주스/맥주/소주/와인/위스키/기타 주류, 드롭다운 선택)
- [x] 텍스트(음료명+수량) 수동 입력 → 저장 플로우 — AI 추출/이미지/음성은 Phase 9로 이관 (음료는 스키마상 이미지 컬럼 자체가 없음)
- [x] 날짜 / 시간(자동 입력, 수정 가능) / 수량(자유 텍스트) 입력 UI
- [x] `drink_records` 저장 (`useCreateDrinkRecord` mutation)
- [x] 특정 날짜 음료 기록 목록 조회 훅 (`useDrinkRecordsByDate`, 오늘 기록 리스트로 재사용)

---

## Phase 4. 물 섭취 기록

- [x] Add Record 페이지 내 "물" 탭/모드 UI
- [x] 빠른 입력 버튼: +200ml / +300ml / +500ml (원탭 즉시 저장, 별도 저장 버튼 없음 — PRD상 물은 날짜/시간 편집 UI가 없는 가장 단순한 기록 형태)
- [x] 직접 입력(ml) 옵션
- [x] `water_records` 저장 (`useCreateWaterRecord` mutation)
- [x] 특정 날짜 물 섭취 합계/목록 조회 훅 (`useWaterRecordsByDate`, 오늘 총 ml + 목록)
- [x] (추가) Phase 5/6에서 설계해둔 확장 지점대로 Calendar 타임라인·Home 요약에 물 기록 통합 완료

---

## Phase 5. 캘린더 (Phase 4 물 기록은 건너뛰고 진행)

- [x] 월간 달력 컴포넌트 (월 이동 포함, 순수 `Date` 연산으로 직접 구현 — shadcn `calendar`도 `select`와 동일하게 깨진 import라 설치 불가)
- [x] 날짜 선택 인터랙션 (`?date=YYYY-MM-DD` URL 쿼리 파라미터로 반영, 오늘/선택 날짜 시각적 구분)
- [x] 선택 날짜의 food/drink 기록 통합 조회 (`useTimelineForDate`) — water는 Phase 4 미구현으로 제외, 나중에 쿼리 1개+매퍼 1개 추가로 확장 가능하게 설계
- [x] 타임라인 뷰 컴포넌트 (`TimelineList`, 시간순 정렬, 음식=amber Utensils/음료=sky GlassWater 아이콘 구분)
- [x] 기록 없는 날짜 빈 상태 UI ("이 날짜에는 기록이 없습니다.")
- [x] (추가) 월간 달력 날짜 셀에 음식/음료/물 기록 여부를 색상 dot으로 표시 (`useMonthRecordIndicators`, 타임라인과 동일한 amber/sky/cyan 색상 재사용, 달력 그리드 42일 범위를 한 번에 조회)
- [x] (추가) 타임라인 항목 탭 → 기록 수정/삭제 화면 (`/edit/:type/:id`, 음식/음료/물 타입별 수정 폼 + 삭제(확인 2단계) 제공, 저장·삭제 후 이전 화면으로 복귀)

---

## Phase 6. Home

- [x] 오늘 날짜 기준 요약 뷰 (오늘 음식/음료 개수 — water는 Phase 4 미구현이라 제외)
- [x] 빠른 기록 진입 버튼 (`Button` + `render`로 `Link`와 합성, `/add`로 이동)
- [x] 오늘 기록 타임라인 (`TimelineList` — Phase 5 컴포넌트 그대로 재사용)

---

## Phase 7. Settings

- [x] 최소 설정 페이지 (앱 정보, 단위 placeholder)
- [x] 추후 인증 추가를 고려한 확장 포인트만 마련 (계정 섹션에 "로그인 (준비 중)" disabled 버튼만 배치, 실제 로그인 기능은 미구현)

---

## Phase 8. QA / 폴리시 / 배포

- [x] "30초 안에 기록 완료" 골든 패스 테스트 (텍스트/이미지) — 음성은 Phase 9 미구현이라 범위 제외. 프로덕션(Vercel)에서 텍스트만 저장 0.3초, 텍스트+이미지 저장 0.8초로 확인, 30초 목표 대비 여유 충분
- [x] 모바일 반응형 점검 — 390×844(iPhone 기준), 360×740(작은 폰 기준) 두 뷰포트에서 Home/Calendar/Add(음식·음료·물)/Settings 전 페이지 스크린샷 확인, 레이아웃 깨짐 없음
- [x] 이미지 업로드 실패, AI 응답 실패 등 엣지 케이스 점검 — 이미지 8MB 초과 차단, 이미지 아닌 파일 형식 차단, 저장 API 실패 시 에러 상태+재시도 버튼 정상 동작(재시도 성공까지 확인). AI 응답 실패는 Phase 9 미구현이라 해당 없음
- [x] Vercel 프로덕션 배포 및 최종 확인 — 배포 직후 `/calendar`, `/add`, `/settings` 직접 접속(새로고침 시나리오)이 404 나는 것을 발견, `app/vercel.json`에 SPA rewrite 규칙 추가로 수정 후 재배포 확인. 프로덕션 Supabase 연동(실제 저장/조회) Playwright로 검증 완료, 테스트 데이터는 모두 정리함

---

## Phase 9. AI 공통 파이프라인 (Cross-cutting)

- [ ] Claude API 호출 공통 모듈 작성 (text → JSON 추출)
- [ ] 저장용 JSON 스키마 정의 (record type: food / drink / water 공통 포맷)
- [ ] 텍스트 입력 → 음식/음료명 추출 프롬프트 작성 및 테스트
- [ ] 이미지 입력 → 음식/음료 인식 프롬프트 작성 및 테스트 (Claude vision)
- [ ] Web Speech API 연동 훅 작성 (음성 → 텍스트 변환)
  - [ ] 브라우저 미지원 시 폴백 UI (텍스트/이미지 입력 안내)
- [ ] AI 응답 검증/에러 처리 (JSON 파싱 실패, 인식 실패 시 사용자 재입력 유도)
