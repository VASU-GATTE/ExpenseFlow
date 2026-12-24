
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import api from "../api/axiosConfig";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const successMessage = location.state?.message;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
  event.preventDefault();
  setError("");

  if (!formData.email.trim() || !formData.password) {
    setError("Please enter your email and password.");
    return;
  }

  try {
    setLoading(true);

    const response = await api.post(
      "/api/auth/login",
      formData
    );

    const data = response.data;

    if (!data.accessToken || !data.refreshToken) {
      throw new Error("Login response did not contain the required tokens.");
    }

    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    localStorage.setItem("userName", data.name || "");
    localStorage.setItem("userEmail", data.email || formData.email);

    navigate("/dashboard");

  } catch (err) {
    console.error("Login error:", err);

    const data = err.response?.data;

    setError(
      data?.message ||
      data?.Message ||
      data?.error ||
      err.message ||
      "Unable to connect to the server."
    );

  } finally {
    setLoading(false);
  }
}

  return (
    <div className="auth-page">

      <div className="auth-brand-panel">
        <Link to="/login" className="auth-brand">
          <span className="auth-brand-icon">
            <i className="bi bi-wallet-fill"></i>
          </span>
          ExpenseFlow
        </Link>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">SMARTER MONEY MANAGEMENT</span>

          <h1>
            Take control of
            <br />
            your <span>finances.</span>
          </h1>

          <p>
            Track your spending, manage your income and
            make better financial decisions — all in one place.
          </p>

          <div className="auth-feature">
            <i className="bi bi-shield-check"></i>
            <span>Secure account management</span>
          </div>

          <div className="auth-feature">
            <i className="bi bi-graph-up-arrow"></i>
            <span>Clear financial insights</span>
          </div>

          <div className="auth-feature">
            <i className="bi bi-wallet2"></i>
            <span>One place for your finances</span>
          </div>
        </div>

        <small className="auth-brand-footer">
          © 2026 ExpenseFlow
        </small>
      </div>

      <div className="auth-form-panel">

        <div className="auth-form-wrapper">

          <div className="auth-mobile-brand">
            <i className="bi bi-wallet-fill"></i>
            ExpenseFlow
          </div>

          <div className="mb-4">
            <span className="auth-welcome">WELCOME BACK</span>
            <h2 className="auth-heading">Sign in to your account</h2>
            <p className="text-muted">
              Enter your details to access your dashboard.
            </p>
          </div>

          {successMessage && (
            <div className="alert alert-success py-2">
              {successMessage}
            </div>
          )}

          {error && (
            <div className="alert alert-danger py-2">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Email Address</label>

              <div className="auth-input-group">
                <i className="bi bi-envelope"></i>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>

              <div className="auth-input-group">
                <i className="bi bi-lock"></i>

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <i className={`bi ${
                    showPassword ? "bi-eye-slash" : "bi-eye"
                  }`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-success auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <i className="bi bi-arrow-right ms-2"></i>}
            </button>

          </form>

          <div className="auth-switch">
            Don't have an account?
            <Link to="/register"> Create an account</Link>
          </div>

          <div className="auth-security">
            <i className="bi bi-shield-lock"></i>
            Your account is protected with secure authentication.
          </div>

        </div>
      </div>

    </div>
  );
}

export default Login;
