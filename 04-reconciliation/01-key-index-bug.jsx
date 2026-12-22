import { useState } from "react";

function ItemRow({ label }) {
  return (
    <li style={{ marginBottom: "8px" }}>
      <span style={{ display: "inline-block", width: "80px" }}>{label}</span>
      <input placeholder={`${label} 메모 입력`} />
    </li>
  );
}

export default function KeyIndexBugDemo() {
  const [items, setItems] = useState([
    { id: 1, label: "사과" },
    { id: 2, label: "바나나" },
  ]);

  const prependItem = () => {
    const nextId = items.length + 1;
    setItems((prev) => [{ id: nextId, label: `새 항목 ${nextId}` }, ...prev]);
  };

  return (
    <section>
      <h2>04. Reconciliation: key=index vs key=id</h2>
      <p>
        양쪽의 &quot;사과&quot; 입력창에 글자를 적은 뒤 버튼을 눌러보세요.
      </p>
      <button onClick={prependItem}>맨 앞에 항목 추가</button>

      <div style={{ display: "flex", gap: "32px", marginTop: "16px" }}>
        <div>
          <h3>key=&#123;index&#125; (버그 발생)</h3>
          <ul>
            {items.map((item, index) => (
              // 맨 앞에 추가되면 index가 밀려 기존 0번 DOM(입력값)이 새 항목에 재사용됨
              <ItemRow key={index} label={item.label} />
            ))}
          </ul>
        </div>

        <div>
          <h3>key=&#123;item.id&#125; (정상 동작)</h3>
          <ul>
            {items.map((item) => (
              <ItemRow key={item.id} label={item.label} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
