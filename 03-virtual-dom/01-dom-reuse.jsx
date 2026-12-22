import { useEffect, useRef, useState } from "react";

export default function DomReuseDemo() {
  const [count, setCount] = useState(0);
  const inputRef = useRef(null);
  const firstInputNodeRef = useRef(null);

  useEffect(() => {
    if (firstInputNodeRef.current === null) {
      firstInputNodeRef.current = inputRef.current;
      console.log("최초 마운트된 실제 input DOM 저장");
    } else {
      // 컴포넌트가 리렌더링되어도 Virtual DOM 비교 결과 같은 input이면 실제 DOM 노드를 재사용함
      console.log(
        "리렌더링 후에도 완전히 같은 실제 DOM 노드인가?:",
        firstInputNodeRef.current === inputRef.current
      );
    }
  });

  return (
    <section>
      <h2>03. Virtual DOM과 실제 DOM 재사용</h2>
      <p>count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>+1 증가</button>
      <div style={{ marginTop: "12px" }}>
        <input
          ref={inputRef}
          placeholder="여기에 글자를 치고 +1 버튼을 눌러보세요"
          style={{ width: "280px", padding: "6px" }}
        />
      </div>
    </section>
  );
}
