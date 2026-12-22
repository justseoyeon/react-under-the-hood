# React Under the Hood

React의 렌더링 모델, Fiber 아키텍처, Hooks 내부 동작, 상태 관리 및 성능 최적화 원리를 학습하고 검증하는 저장소입니다.

## 학습 목표

- React의 선언적 UI 모델, Reconciliation, Fiber, Render/Commit Phase의 내부 동작을 설명할 수 있습니다.
- Hooks와 메모이제이션, 상태 관리 도구의 선택 기준을 원리 기반으로 판단합니다.
- 불필요한 리렌더링과 성능 병목을 재현하고 브라우저 렌더링 과정과 연결해 분석합니다.

## 환경 참고

- 초기 단계에서는 불필요한 패키지 의존성을 설치하지 않습니다.
- React 실습을 시작할 때 주제에 맞는 최소한의 실행 환경을 구성할 예정입니다.

## 학습 진행 방식

1. 개념 학습 및 이해도 확인
2. 렌더링 및 실행 순서 예측
3. 실습 코드 작성 및 실제 동작 확인
4. 예상과 실제 결과 비교
5. 학습 문서 정리 및 `PROGRESS.md` 상태 갱신

> 진행 현황은 [PROGRESS.md](./PROGRESS.md)에서 관리합니다.

## 학습 목차

| 디렉터리 | 주제 |
| --- | --- |
| `01-declarative-ui-model/` | React의 선언적 UI 모델 (Declarative UI Model) |
| `02-components-and-rendering/` | 컴포넌트와 렌더링 (Components & Rendering) |
| `03-virtual-dom/` | Virtual DOM |
| `04-reconciliation/` | Reconciliation |
| `05-fiber-architecture/` | Fiber Architecture |
| `06-render-and-commit-phase/` | Render Phase와 Commit Phase |
| `07-state-and-props/` | State와 Props |
| `08-hooks-internals/` | Hooks의 내부 동작 (Hooks Internals) |
| `09-use-state/` | `useState` |
| `10-use-effect/` | `useEffect` |
| `11-use-memo/` | `useMemo` |
| `12-use-callback/` | `useCallback` |
| `13-use-ref/` | `useRef` |
| `14-context/` | Context |
| `15-state-management/` | 상태 관리 (State Management) |
| `16-rerendering-and-memoization/` | 리렌더링과 메모이제이션 (Re-rendering & Memoization) |
| `17-performance-optimization/` | React 성능 최적화 (Performance Optimization) |
| `18-concurrent-rendering/` | Concurrent Rendering |
| `19-suspense/` | Suspense |
| `20-react-and-browser-rendering/` | React와 브라우저 렌더링의 관계 |
| `21-react-router/` | React Router와 클라이언트 사이드 라우팅 (React Router) |

목차는 학습 진행 과정에서 확장하거나 재구성할 수 있습니다.
