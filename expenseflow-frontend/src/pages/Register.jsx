
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      // Send registration request to Spring Boot
      const response = await api.post(
        "/api/auth/register",
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password
        }
      );

      const data = response.data;

      // Navigate to login after successful registration
      navigate("/login", {
        state: {
          message:
            data?.Message ||
            data?.message ||
            "Account created successfully! Please sign in."
        }
      });

    } catch (err) {
      console.error("Registration error:", err);

      const data = err.response?.data;

      setError(
        data?.message ||
        data?.Message ||
        data?.error ||
        (typeof data === "string" ? data : null) ||
        (err.response
          ? "Registration failed. Please check your details."
          : "Unable to connect to the server.")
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
          <span className="auth-eyebrow">
            START YOUR FINANCIAL JOURNEY
          </span>

          <h1>
            Build better
            <br />
            <span>money habits.</span>
          </h1>

          <p>
            Create your account and start organizing
            your expenses and income with confidence.
          </p>

          <div className="auth-feature">
            <i className="bi bi-check-circle"></i>
            <span>Simple transaction management</span>
          </div>

          <div className="auth-feature">
            <i className="bi bi-check-circle"></i>
            <span>Track income and expenses</span>
          </div>

          <div className="auth-feature">
            <i className="bi bi-check-circle"></i>
            <span>Understand your spending habits</span>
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
            <span className="auth-welcome">GET STARTED</span>
            <h2 className="auth-heading">Create your account</h2>
            <p className="text-muted">
              Fill in your details to get started.
            </p>
          </div>

          {error && (
            <div className="alert alert-danger py-2">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Full Name</label>

              <div className="auth-input-group">
                <i className="bi bi-person"></i>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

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
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  <i
                    className={`bi ${
                      showPassword ? "bi-eye-slash" : "bi-eye"
                    }`}
                  ></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-success auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}

              {!loading && (
                <i className="bi bi-arrow-right ms-2"></i>
              )}
            </button>

          </form>

          <div className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </div>

          <div className="auth-security">
            <i className="bi bi-shield-lock"></i>
            Your account details are handled securely.
          </div>

        </div>
      </div>

    </div>
  );
}

export default Register;
