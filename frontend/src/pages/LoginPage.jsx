import { useNavigate } from "react-router-dom";

import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (values) => {
    const user = await login(values);
    navigate(user.role === "admin" ? "/admin" : "/student");
  };

  return <AuthForm mode="login" onSubmit={handleLogin} submitLabel="Login" />;
}

export default LoginPage;
