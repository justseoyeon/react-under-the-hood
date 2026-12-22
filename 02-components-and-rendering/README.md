# 02. 컴포넌트와 렌더링 (Components & Rendering)

## 1. 이것은 무엇인가?

- **컴포넌트 (Component)**: `props`와 `state`를 입력받아 **React Element(화면 설계도 객체)**를 반환하는 함수입니다.
- **렌더링 (Rendering)**: React가 컴포넌트 함수를 호출해 **새로운 React Element 트리를 계산하는 과정**입니다.
  - 주의: 렌더링은 곧바로 브라우저 화면을 다시 그리는 것(Paint)이 아니라, **컴포넌트 함수를 실행해 다음 UI 설계도를 만드는 단계**입니다.

## 2. JSX와 `React.createElement`

JSX는 브라우저가 직접 실행할 수 없으므로 빌드 시 `React.createElement(type, props, ...children)` (또는 최신 JSX Transform의 `jsx(...)`) 호출로 변환됩니다.

```js
React.createElement(type, props, ...children)
```

- `type`: HTML 태그 이름 문자열(`"button"`) 또는 컴포넌트 함수 참조(`Greeting`)
- `props`: 태그/컴포넌트에 전달할 속성 객체 (없으면 `null`)
- `...children`: 안쪽에 들어갈 자식 요소들 (`props.children`에 저장)

`React.createElement`는 `document.createElement`처럼 실제 DOM 노드를 만들지 않고, **`{ $$typeof, type, key, props }` 형태의 가벼운 일반 JavaScript 객체(React Element)**만 반환합니다.

- `type`이 **문자열**이면 `react-dom`이 `props`를 실제 DOM 속성·이벤트로 적용합니다.
- `type`이 **함수(컴포넌트)**이면 React가 해당 함수를 호출하면서 `props` 객체를 첫 번째 인자로 전달합니다.

## 3. 리렌더링의 기본 규칙

- 부모 컴포넌트의 `state`가 변경되어 리렌더링되면, **자식 컴포넌트의 `props`가 바뀌지 않았더라도 기본적으로 자식 컴포넌트도 함께 리렌더링**됩니다.
- 개발 환경에서 `<StrictMode>`가 활성화되어 있으면, 순수하지 않은 렌더링 부수 효과를 찾기 위해 React가 컴포넌트 함수를 의도적으로 **2번씩 호출**합니다.

## 4. 실습 코드 및 검증 결과

실행 환경: Node.js `v22.23.5`, React `19.x`, Vite `8.x`

### 4-1. React Element 객체 구조 확인

- 파일: [`01-react-element.js`](./01-react-element.js)
- 실행: `node 02-components-and-rendering/01-react-element.js`

```text
DOM 엘리먼트: {
  '$$typeof': Symbol(react.transitional.element),
  type: 'button',
  key: null,
  props: { className: 'primary', children: '클릭' },
  ...
}
컴포넌트 엘리먼트: {
  '$$typeof': Symbol(react.transitional.element),
  type: [Function: Greeting],
  key: null,
  props: { name: '서연' },
  ...
}
greetingElement.type === Greeting: true
```

### 4-2. 부모 상태 변경 시 자식 리렌더링 확인

- 파일: [`02-render-trigger.jsx`](./02-render-trigger.jsx) (`src/App.jsx`에 연결)
- 실행: `npm run dev` 후 브라우저 콘솔에서 `+1 증가` 버튼 클릭
- 확인 결과: `Parent`의 `count`가 증가할 때마다 `label="고정된 텍스트"`가 변하지 않은 `Child` 컴포넌트 함수도 함께 다시 호출됨을 확인

## 5. 실무에서는 언제 중요한가?

- **리렌더링 ≠ DOM 전체 재생성**: 자식 컴포넌트 함수가 다시 호출되더라도(렌더링), 실제 DOM에 바뀐 부분이 없으면 DOM은 건드리지 않습니다. 다만 컴포넌트 내부 계산 비용이 큰 경우에는 `React.memo`, 상태 위치 내리기(state colocation) 등으로 불필요한 리렌더링을 줄여야 합니다.
- **순수 함수 원칙**: 렌더링 단계에서 컴포넌트 함수가 여러 번 호출될 수 있으므로(`StrictMode`, Concurrent Rendering), 렌더링 도중 외부 변수를 직접 수정하는 부수 효과를 두면 안 됩니다.
