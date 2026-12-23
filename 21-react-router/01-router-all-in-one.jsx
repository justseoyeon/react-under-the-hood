import { useState } from "react";
import {
  createBrowserRouter,
  Link,
  Navigate,
  Outlet,
  RouterProvider,
  useNavigate,
  useParams,
  useRouteError,
  useSearchParams,
} from "react-router-dom";

function RouterErrorFallback() {
  const error = useRouteError();
  const message = error instanceof Error ? error.message : String(error);

  return (
    <div style={{ padding: "24px" }}>
      <h2>라우트 에러 발생</h2>
      <pre>{message}</pre>
      <Link to="/">홈으로 돌아가기</Link>
    </div>
  );
}

function AppLayout({ isLoggedIn, onToggleLogin }) {
  return (
    <div>
      <nav
        style={{
          display: "flex",
          gap: "12px",
          alignItems: "center",
          paddingBottom: "12px",
          borderBottom: "1px solid #ddd",
          marginBottom: "16px",
        }}
      >
        {/* a 태그 대신 Link를 써야 새로고침 없이 SPA 전환됨 */}
        <Link to="/">홈</Link>
        <Link to="/users/42?tab=info">유저 42</Link>
        <Link to="/profile">프로필 (로그인 필요)</Link>
        <Link to="/unknown-page">404 테스트</Link>
        <button onClick={onToggleLogin} style={{ marginLeft: "auto" }}>
          현재: {isLoggedIn ? "로그인됨 (로그아웃)" : "비로그인 (로그인)"}
        </button>
      </nav>
      {/* 자식 라우트 컴포넌트가 이 자리에 렌더링됨 */}
      <Outlet />
    </div>
  );
}

function HomePage() {
  const navigate = useNavigate();

  return (
    <section>
      <h2>홈 페이지</h2>
      <p>상단 메뉴를 눌러 새로고침 없이 본문(Outlet)만 바뀌는 걸 확인해 보세요.</p>
      <button onClick={() => navigate("/users/7?tab=posts")}>
        코드로 유저 7번 글 목록 이동 (useNavigate)
      </button>
    </section>
  );
}

function UserDetailPage() {
  const { userId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("tab") ?? "info";

  return (
    <section>
      <h2>유저 상세 페이지 (userId: {userId})</h2>
      <p>현재 탭 쿼리 (?tab): {tab}</p>
      <div style={{ display: "flex", gap: "8px" }}>
        <button onClick={() => setSearchParams({ tab: "info" })}>정보 탭</button>
        <button onClick={() => setSearchParams({ tab: "posts" })}>작성 글 탭</button>
      </div>
    </section>
  );
}

function LoginPage({ onLogin }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    onLogin();
    navigate("/profile", { replace: true });
  };

  return (
    <section>
      <h2>로그인 페이지</h2>
      <p>비로그인 상태로 보호된 페이지에 접근해 이곳으로 이동되었습니다.</p>
      <button onClick={handleLogin}>로그인하고 프로필로 이동</button>
    </section>
  );
}

function ProfilePage() {
  return (
    <section>
      <h2>내 프로필 (보호된 페이지)</h2>
      <p>로그인 상태일 때만 볼 수 있는 화면입니다.</p>
    </section>
  );
}

function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    // replace를 주면 뒤로가기 시 보호 페이지 -> 로그인 무한 루프를 방지함
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function ReactRouterAllInOneDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const router = createBrowserRouter([
    {
      element: (
        <AppLayout
          isLoggedIn={isLoggedIn}
          onToggleLogin={() => setIsLoggedIn((prev) => !prev)}
        />
      ),
      errorElement: <RouterErrorFallback />,
      children: [
        { path: "/", element: <HomePage /> },
        { path: "/users/:userId", element: <UserDetailPage /> },
        {
          path: "/login",
          element: <LoginPage onLogin={() => setIsLoggedIn(true)} />,
        },
        {
          path: "/profile",
          element: (
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <ProfilePage />
            </ProtectedRoute>
          ),
        },
        { path: "*", element: <h2>404 — 페이지를 찾을 수 없습니다.</h2> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
