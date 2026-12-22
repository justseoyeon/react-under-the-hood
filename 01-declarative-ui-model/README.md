# 01. React의 선언적 UI 모델 (Declarative UI Model)

## 1. 이것은 무엇인가?

React의 UI 모델은 하나의 공식으로 요약됩니다.

$$\text{UI} = f(\text{state})$$

- **명령형 UI (Imperative UI)**: 상태가 바뀔 때마다 DOM 노드를 직접 찾아 속성·텍스트·클래스를 단계별로 수정하는 방식 ("**어떻게(How)** 바꿀지"를 지시)
- **선언적 UI (Declarative UI)**: 현재 `state`일 때 화면이 **무엇(What)**이어야 하는지 최종 모습만 함수로 선언하고, 이전 화면과 새 화면의 차이를 계산해 실제 DOM을 갱신하는 작업은 React에 위임하는 방식

## 2. 왜 필요한가?

애플리케이션의 상태 조합(로딩, 에러, 성공, 권한, 필터 등)이 늘어날수록, 명령형 방식에서는 **"이전 상태 → 다음 상태" 전이 경로마다 수동으로 DOM을 복구**해야 합니다.
이 과정에서 한 가지 속성 복구만 누락해도 실제 데이터와 화면이 어긋나는 버그가 쉽게 발생합니다.

선언적 UI에서는 어떤 경로를 거쳐 현재 상태에 도달했는지 신경 쓰지 않고, **현재 `state`에 대응하는 최종 UI만 정의**하면 되므로 예측 가능성과 유지보수성이 크게 높아집니다.

## 3. 실습 코드 및 검증 결과

실행 환경: Node.js `v22.23.5`

- 파일: [`01-imperative-vs-declarative.js`](./01-imperative-vs-declarative.js)
- 실행: `node 01-declarative-ui-model/01-imperative-vs-declarative.js`

```text
명령형 결과 (disabled 복구 누락 버그): { text: '제출', disabled: true, error: '네트워크 오류' }
선언적 (loading): { text: '로딩 중...', disabled: true, error: null }
선언적 (error): { text: '제출', disabled: false, error: '네트워크 오류' }
```

- 명령형에서는 `startLoading()` → `failRequest()` 전이 시 `disabled = false` 복구를 빠뜨려 에러 상태에서도 버튼이 비활성화된 채 남습니다.
- 선언적 `renderButton(state)`는 현재 `state`만 입력받아 항상 일관된 UI 설명 객체를 반환합니다.

## 4. 다른 주제와의 연결 및 실무 포인트

- **Virtual DOM & Reconciliation (`03`, `04`)**: 선언적 함수가 매번 새 UI 설명 객체(React Element)를 반환할 때, 실제 DOM 전체를 갈아엎지 않고 바뀐 부분만 효율적으로 반영하기 위해 Virtual DOM과 Reconciliation이 필요합니다.
- **실무 포인트**: React에서 `ref`로 DOM을 직접 조작하는 명령형 코드는 포커스, 스크롤, 애니메이션 측정 등 선언적으로 표현하기 어려운 경우로 최소화하고, 가능한 한 상태 기반의 선언적 렌더링을 유지하는 것이 안전합니다.
