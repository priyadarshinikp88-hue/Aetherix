import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const API_URL = "https://aetherix-backend-eoj8.onrender.com";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Invalid email or password");
        return;
      }

      localStorage.setItem("token", data.token);

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      navigate("/home");
    } catch (error) {
      console.error("Login error:", error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${API_URL}/api/auth/google`;
  };

  return (
    <div className="premium-login">

      {/* BACKGROUND */}
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      <div className="orbit orbit-one"></div>
      <div className="orbit orbit-two"></div>

      <div className="stars">
        {Array.from({ length: 15 }).map((_, index) => (
          <span key={index}></span>
        ))}
      </div>

      {/* BRAND */}
      <header className="premium-brand">
        <div className="brand-logo">AETHERIX</div>

        <div className="brand-subtitle">
          <span></span>
          WEATHER INTELLIGENCE
          <span></span>
        </div>
      </header>

      {/* MAIN */}
      <main className="login-wrapper">

        {/* LEFT */}
        <section className="cinematic-content">
          <h2>
            SEE THE
            <strong>WEATHER</strong>
            DIFFERENTLY
          </h2>

          <p>
            Intelligent weather insights designed for a changing world
          </p>

          <div className="hero-line"></div>
        </section>

        {/* LOGIN CARD */}
        <section className="login-panel">

          <div className="panel-glow"></div>

          <div className="login-header">
            <h1>Welcome back</h1>
            <p>Sign in to continue to Aetherix</p>
          </div>

          <form onSubmit={handleLogin}>

            {/* EMAIL */}
            <div className="form-field">
              <label>Email address</label>

              <div className="premium-input">

                <span className="input-symbol">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                    />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />

              </div>
            </div>

            {/* PASSWORD */}
            <div className="form-field">
              <label>Password</label>

              <div className="premium-input">

                <span className="input-symbol">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <rect
                      x="5"
                      y="10"
                      width="14"
                      height="10"
                      rx="2"
                    />
                    <path d="M8 10V7a4 4 0 018 0v3" />
                  </svg>
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" />
                      <circle cx="12" cy="12" r="2.5" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M3 3l18 18" />
                      <path d="M10.6 5.2A10.8 10.8 0 0112 5c6.5 0 10 7 10 7a18.5 18.5 0 01-3.1 3.8" />
                      <path d="M6.6 6.7C3.7 8.5 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.8-.8" />
                    </svg>
                  )}
                </button>

              </div>
            </div>

            {/* FORGOT */}
            <button
              type="button"
              className="forgot-link"
              onClick={() => navigate("/forgotpassword")}
            >
              Forgot password?
            </button>

            {/* SIGN IN */}
            <button
              type="submit"
              className="premium-login-button"
              disabled={loading}
            >
              <span>
                {loading ? "Signing in..." : "Sign in"}
              </span>

              {!loading && (
                <span className="arrow">→</span>
              )}
            </button>

          </form>

          {/* DIVIDER */}
          <div className="premium-divider">
            <span></span>
            <b>OR</b>
            <span></span>
          </div>

          {/* SOCIAL */}
          <div className="social-login">

            <button
              type="button"
              className="social-btn"
              onClick={handleGoogleLogin}
            >
              <svg
                className="google-svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#4285F4"
                  d="M21.35 12.27c0-.71-.06-1.39-.18-2.05H12v3.88h5.24a4.48 4.48 0 01-1.94 2.94v2.44h3.14c1.84-1.69 2.91-4.18 2.91-7.21z"
                />
                <path
                  fill="#34A853"
                  d="M12 21.75c2.63 0 4.84-.87 6.45-2.35l-3.14-2.44c-.87.58-1.98.93-3.31.93-2.54 0-4.69-1.72-5.46-4.03H3.29v2.52A9.75 9.75 0 0012 21.75z"
                />
                <path
                  fill="#FBBC05"
                  d="M6.54 13.86A5.86 5.86 0 016.23 12c0-.65.11-1.28.31-1.86V7.62H3.29A9.75 9.75 0 002.25 12c0 1.57.38 3.05 1.04 4.38l3.25-2.52z"
                />
                <path
                  fill="#EA4335"
                  d="M12 6.11c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.83 3.23 14.63 2.25 12 2.25a9.75 9.75 0 00-8.71 5.37l3.25 2.52C7.31 7.83 9.46 6.11 12 6.11z"
                />
              </svg>

              Continue with Google
            </button>

            <button
              type="button"
              className="social-btn"
              onClick={() => navigate("/phone-login")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <rect
                  x="6"
                  y="2.5"
                  width="12"
                  height="19"
                  rx="2"
                />
                <path d="M10 18.5h4" />
              </svg>

              Continue with Phone
            </button>

          </div>

          {/* CREATE ACCOUNT */}
          <div className="register-line">
            <span>New to Aetherix?</span>

            <button
              type="button"
              onClick={() => navigate("/register")}
            >
              Create an account
            </button>
          </div>

        </section>

      </main>
    </div>
  );
}