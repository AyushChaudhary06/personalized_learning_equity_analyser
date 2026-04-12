import { useNavigate } from "react-router-dom";

import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleRegister = async (values) => {
    const user = await register(values);
    navigate(user.role === "admin" ? "/admin" : "/student");
  };

  return <AuthForm mode="register" onSubmit={handleRegister} submitLabel="Create account" />;
}

export default RegisterPage;
