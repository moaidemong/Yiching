# I Ching Yarrow Stalk Hexagram Renderer

전통 시초법으로 6효를 생성하고, 그 절차를 검은 배경 위 흰색 1px 선으로 순차 렌더링하는 단일 페이지 프로젝트입니다.

## 구성

- `index.html`: 단일 페이지 진입점
- `styles.css`: 흑백 미니멀 스타일과 레이아웃
- `src/types/`: 효와 시초 과정 타입 정의
- `src/logic/`: seed 가능한 RNG와 시초법 알고리즘
- `src/render/`: SVG 기반 렌더링
- `src/ui/`: 실행 상태와 재시작 제어

## 구현 포인트

- 동전법이 아닌 시초법 기반 3변 절차를 사용합니다.
- 1효 생성 시 49개의 작동 산가지에서 시작해 3번의 변화를 거친 뒤 `6/7/8/9` 값을 결정합니다.
- 효는 아래에서 위로 누적됩니다.
- 양효는 산가지 길이의 1/3 실선입니다.
- 음효는 산가지 길이의 1/3 길이에서 중앙 1/5이 끊긴 선입니다.
- 변효(`6`, `9`)는 절제된 마커로 표시합니다.
- 렌더링 도중 `Recast`를 눌러도 이전 실행은 무효화되어 상태 충돌을 피합니다.

## 실행 방법

Node/Vite 없이도 바로 볼 수 있는 정적 구조로 만들었습니다. 로컬 정적 서버로 실행하면 됩니다.

```bash
cd /home/moai/Workspace/Codex/Yiching
python3 -m http.server 4173
```

브라우저에서 `http://localhost:4173` 를 열면 됩니다.

추가 페이지:

- `http://localhost:4173/pandora-sample.html`: Pandora 자모/완성형 실험 페이지
- `http://localhost:4173/font-svg-sample.html`: 기성 폰트 기반 SVG 글줄 + 노이즈 비교 페이지

## 테스트와 확장

- `src/logic/yarrow.js` 는 렌더링과 분리되어 있어 별도 테스트 대상으로 확장하기 쉽습니다.
- `createSeededRng()` 를 연결하면 재현 가능한 캐스팅 테스트를 만들 수 있습니다.

## TODO

- seed 입력 UI 추가
- 본괘/변괘 라벨 강화
- 단계별 디버그 수치 토글
- SVG 애니메이션 미세 조정
