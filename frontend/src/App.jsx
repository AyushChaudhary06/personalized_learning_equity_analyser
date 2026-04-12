import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Shell from "./components/Shell";
import { useAuth } from "./context/AuthContext";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import StudentDashboardPage from "./pages/StudentDashboardPage";

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Shell />}>
        <Route index element={<HomePage />} />
        <Route
          path="login"
          element={user ? <Navigate to={user.role === "admin" ? "/admin" : "/student"} replace /> : <LoginPage />}
        />
        <Route
          path="register"
          element={user ? <Navigate to={user.role === "admin" ? "/admin" : "/student"} replace /> : <RegisterPage />}
        />
        <Route
          path="student"
          element={
            <ProtectedRoute allowedRoles={["student", "admin"]}>
              <StudentDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
