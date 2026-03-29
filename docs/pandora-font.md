# Pandora Font

`Pandora`는 SVG 위에 직접 선분으로 그리는 단선(plotter-style) 벡터 폰트 시스템입니다.

## 목표

- 흑백 1px 선 기반 UI와 자연스럽게 어울릴 것
- 외부 웹폰트 없이 일관된 글자 미감을 유지할 것
- 영문, 숫자, 키보드 문장부호를 지원할 것
- 한글은 완성형을 모두 저장하지 않고 자모 조합으로 렌더링할 것

## 구현 방식

- 파일: [pandora.js](/home/moai/Workspace/Codex/Yiching/src/font/pandora.js)
- ASCII는 문자별 선분 정의를 사용합니다.
- 한글은 유니코드 완성형 음절을 초성/중성/종성으로 분해한 뒤, 자모를 조합해 그립니다.
- 렌더러는 실제 폰트 파일(`.ttf`, `.otf`)이 아니라 SVG 드로잉 함수입니다.
- 샘플 시트: [pandora-sample.html](/home/moai/Workspace/Codex/Yiching/pandora-sample.html)

## 현재 범위

- 영문 대문자
- 영문 소문자
  - 현재는 동일한 단선 구조를 재사용하는 small-cap 성격입니다.
- 숫자
- 일반 키보드 문장부호
- 현대 한글 완성형 음절 전체

## 다음 단계

- 소문자 전용 글리프 정교화
- 한글 자모의 비례와 획 위치 미세 조정
- 실제 폰트 파일 포맷(`SVG font`, `COLRv1`, `OTF`)로 내보내는 스크립트 추가
- 샘플 시트 생성기 추가
