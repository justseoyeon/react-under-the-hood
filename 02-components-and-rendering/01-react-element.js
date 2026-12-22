import React from "react";

// JSX <button className="primary">클릭</button> 과 동일한 React Element 객체
const buttonElement = React.createElement(
  "button",
  { className: "primary" },
  "클릭"
);

function Greeting({ name }) {
  return React.createElement("p", null, `안녕, ${name}`);
}

// 컴포넌트 엘리먼트의 type은 문자열이 아니라 함수 참조 자체임
const greetingElement = React.createElement(Greeting, { name: "서연" });

console.log("DOM 엘리먼트:", buttonElement);
console.log("컴포넌트 엘리먼트:", greetingElement);
console.log("greetingElement.type === Greeting:", greetingElement.type === Greeting);
