import { useState } from "react";

function Child({ label }) {
  console.log("Child 렌더링:", label);
  return <p>자식 컴포넌트: {label}</p>;
}

export default function RenderTriggerDemo() {
  const [count, setCount] = useState(0);
  console.log("Parent 렌더링, count:", count);

  return (
    <section>
      <h2>02. 컴포넌트와 렌더링</h2>
      <p>count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>+1 증가</button>
      {/* props가 바뀌지 않아도 부모가 리렌더링되면 자식도 함께 리렌더링됨 */}
      <Child label="고정된 텍스트" />
    </section>
  );
}
