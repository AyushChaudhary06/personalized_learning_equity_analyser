import { useState } from "react";

function AuthForm({ mode, onSubmit, submitLabel }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const payload =
        mode === "register"
          ? formData
          : { email: formData.email, password: formData.password };
      await onSubmit(payload);
    } catch (err) {
      setError(err.response?.data?.detail || "Authentication failed.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form className="card auth-card" onSubmit={handleSubmit}>
      <div className="section-heading">
        <h2>{mode === "register" ? "Create your account" : "Welcome back"}</h2>
        <p>
          {mode === "register"
            ? "Choose a role and start building equitable learning journeys."
            : "Sign in to access your recommendations or analytics dashboard."}
        </p>
      </div>

      {mode === "register" && (
        <label className="field">
          <span>Name</span>
          <input name="name" value={formData.name} onChange={handleChange} required />
        </label>
      )}

      <label className="field">
        <span>Email</span>
        <input name="email" type="email" value={formData.email} onChange={handleChange} required />
      </label>

      <label className="field">
        <span>Password</span>
        <input name="password" type="password" value={formData.password} onChange={handleChange} required />
      </label>

      {mode === "register" && (
        <label className="field">
          <span>Role</span>
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="admin">Admin / Educator</option>
          </select>
        </label>
      )}

      {error && <div className="form-error">{error}</div>}

      <button className="primary-button" type="submit" disabled={pending}>
        {pending ? "Please wait..." : submitLabel}
      </button>
    </form>
  );
}

export default AuthForm;
