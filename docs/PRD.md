# Product Requirements Document (PRD)

## Project

Food Log (MVP)

---

# Goal

건강한 식습관을 만들기 위해 사용자가 매일 먹고 마시는 음식(주류 포함)을 쉽고 빠르게 기록하는 웹 서비스이다.

MVP에서는 "기록"에 집중하며 분석 기능은 제외한다.

---

# Product Vision

사용자는 하루 동안 먹고 마신 내용을 30초 안에 기록할 수 있어야 한다.

기록은 가능한 한 적은 입력으로 완료되어야 하며 AI가 입력을 보조한다.

---

# Target User

개인 사용자

특히

- 다이어트
- 건강관리
- 식습관 개선

을 원하는 사용자

---

# MVP Scope

다음 기능만 구현한다.

## 1. 음식 기록

지원 입력

- Text
- Image
- Voice

AI가 음식명을 추출하여 저장한다.

저장 항목

- 날짜
- 시간
- 식사 구분
- 음식명
- 메모
- 이미지(Optional)

---

## 2. 음료 및 주류 기록

지원 입력

- Text
- Image
- Voice

기록 대상

- 커피
- 차
- 탄산음료
- 주스
- 맥주
- 소주
- 와인
- 위스키
- 기타 주류

저장 항목

- 날짜
- 시간
- 이름
- 수량

---

## 3. 물 섭취 기록

빠른 입력 버튼

+200ml

+300ml

+500ml

또는 직접 입력

저장

- 날짜
- 시간
- ml

---

## 4. 캘린더

월간 달력

날짜 선택

↓

해당 날짜 기록 조회

타임라인 형태로 표시

---

# AI Features

AI는 아래 역할만 수행한다.

- 음식명 추출
- 음료명 추출
- 사진 음식 인식
- 음성 → 텍스트 변환
- 저장용 JSON 생성

AI는

- 칼로리 계산
- 영양 분석
- 건강 코칭

을 하지 않는다.

---

# Non Goals

MVP에서는 구현하지 않는다.

- 로그인(SNS)
- 친구 기능
- 공유
- 좋아요
- 건강 분석
- 칼로리
- 영양성분
- 목표 설정
- 운동 기록
- 리포트
- 알림

---

# Success Criteria

사용자는

30초 안에

하루 식단을 기록할 수 있어야 한다.

---

# UI Pages

Home

Calendar

Add Record

Settings

---

# Record Types

food

drink

water

---

# Input Types

text

image

voice

---

# Output

모든 기록은 날짜순으로 조회 가능해야 한다.
