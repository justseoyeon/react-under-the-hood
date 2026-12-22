// 명령형 방식: 상태가 바뀔 때마다 UI 프로퍼티를 수동으로 직접 수정해야 함
const imperativeView = { text: "제출", disabled: false, error: null };

function startLoading() {
  imperativeView.text = "로딩 중...";
  imperativeView.disabled = true;
  imperativeView.error = null;
}

function failRequest(message) {
  imperativeView.text = "제출";
  imperativeView.error = message;
  // disabled = false 복구를 깜빡하면 에러 상태에서도 버튼이 영원히 비활성화됨
}

startLoading();
failRequest("네트워크 오류");
console.log("명령형 결과 (disabled 복구 누락 버그):", imperativeView);

// 선언적 방식: UI = f(state) — 현재 state에 맞는 최종 UI 모습만 선언함
function renderButton(state) {
  if (state.status === "loading") {
    return { text: "로딩 중...", disabled: true, error: null };
  }
  if (state.status === "error") {
    return { text: "제출", disabled: false, error: state.error };
  }
  return { text: "제출", disabled: false, error: null };
}

console.log("선언적 (loading):", renderButton({ status: "loading", error: null }));
console.log("선언적 (error):", renderButton({ status: "error", error: "네트워크 오류" }));
