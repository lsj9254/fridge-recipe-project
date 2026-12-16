# 냉장고 털기 – AI 레시피 추천 서비스

## 실행 방법
1. Node.js LTS 설치
2. 압축을 푼 폴더에서 터미널 실행
3. `npm install`
4. `npm run dev`
5. 브라우저에서 http://localhost:3000 접속

## 페이지
- `/` 홈
- `/pantry` 냉장고 재료 관리
- `/recipes` 레시피 추천 및 검색
- `/about` 서비스 소개

## 주요 기능
- 재료 추가/삭제 및 보유 재료 상태 표시
- 보유 재료와 레시피 재료의 일치율 기반 추천
- 카테고리 필터와 검색
- 즐겨찾기 토글
- localStorage 저장 및 로딩/빈 데이터 상태 처리

## 사용 기술
Next.js App Router, React 컴포넌트, Props, useState, useEffect, map/filter, Link, CSS
※ 외부 AI API 키 없이 실행 가능한 규칙 기반 추천 데모입니다. 실제 생성형 AI API 연결은 추후 확장 항목입니다.

## 배포
GitHub 저장소에 push한 뒤 Vercel에서 New Project → 저장소 Import → Deploy 순서로 배포합니다.
