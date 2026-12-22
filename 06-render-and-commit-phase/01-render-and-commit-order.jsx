import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function RenderAndCommitDemo() {
  const [count, setCount] = useState(0);
  const textRef = useRef(null);

  // 1. Render Phase: 컴포넌트 함수 실행 중 (아직 새 count가 실제 DOM에 반영되기 전)
  console.log("1. Render Phase — state:", count, "| 실제 DOM:", textRef.current?.textContent);

  // 2. Commit Phase 직후: 실제 DOM 반영 완료, 브라우저가 화면에 그리기(Paint) 직전
  useLayoutEffect(() => {
    console.log("2. Commit Phase (useLayoutEffect) — 실제 DOM:", textRef.current?.textContent);
  }, [count]);

  // 3. 브라우저가 화면에 그린(Paint) 뒤 비동기 실행
  useEffect(() => {
    console.log("3. Paint 이후 (useEffect) — 실제 DOM:", textRef.current?.textContent);
  }, [count]);

  return (
    <section>
      <h2>06. Render Phase와 Commit Phase</h2>
      <p ref={textRef}>count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>+1 증가</button>
    </section>
  );
}
