import React, { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import "./forgotpassword.css";

const API_URL = "https://aetherix-backend-eoj8.onrender.com";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { token: routeToken } = useParams();
  const [searchParams] = useSearchParams();

  const [token, setToken] = useState("");
  const [step, setStep] = useState("forgot");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const queryToken = searchParams.get("token");
    const resetToken = routeToken || queryToken;

    if (resetToken) {
      setToken(resetToken);
      setStep("reset");
    }
  }, [routeToken, searchParams]);

  // ==============================
  // SEND RESET LINK
  // ==============================
  const handleForgotPassword = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
          }),
        }
      );

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        data = {
          message: text,
        };
      }

      if (response.ok) {
        setMessage(
          data.message ||
            "Password reset email sent successfully"
        );
      } else {
        setError(
          data.message ||
            "Unable to send reset link"
        );
      }
    } catch (error) {
      console.error(error);

      setError(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // RESET PASSWORD
  // ==============================
  const handleResetPassword = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!password || !confirmPassword) {
      setError("Please fill in both password fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!token) {
      setError(
        "Invalid or missing reset link"
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/reset-password/${token}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            password,
          }),
        }
      );

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        data = {
          message: text,
        };
      }

      if (response.ok) {
        setMessage(
          data.message ||
            "Password updated successfully."
        );

        setPassword("");
        setConfirmPassword("");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setError(
          data.message ||
            "Invalid or expired reset link"
        );
      }
    } catch (error) {
      console.error(error);

      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">

      {/* Background effects */}
      <div className="forgot-glow forgot-glow-one"></div>
      <div className="forgot-glow forgot-glow-two"></div>

      <div className="forgot-stars">
        {Array.from({ length: 12 }).map((_, index) => (
          <span key={index}></span>
        ))}
      </div>

      <div className="forgot-orbit forgot-orbit-one"></div>
      <div className="forgot-orbit forgot-orbit-two"></div>

      {/* Brand */}
      <header className="forgot-brand">
        AETHERIX
        <span>WEATHER INTELLIGENCE</span>
      </header>

      <main className="forgot-wrapper">

        {/* LEFT SIDE */}
        <section className="forgot-intro">

          <h1>
            SECURE YOUR
            <strong>ACCOUNT</strong>
          </h1>

          <p>
            Protect your Aetherix account with a secure
            password recovery process.
          </p>

          <div className="intro-line">
            <span></span>
          </div>

        </section>

        {/* RIGHT CARD */}
        <section className="forgot-card">

          <div className="card-light"></div>

          {step === "forgot" ? (

            /* =========================
               FORGOT PASSWORD
            ========================= */

            <>
              <div className="forgot-header">

                <div className="security-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M12 3L20 6V11C20 16.2 16.6 20.2 12 21C7.4 20.2 4 16.2 4 11V6L12 3Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <path
                      d="M9 12L11 14L15 10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <span className="forgot-overline">
                  ACCOUNT RECOVERY
                </span>

                <h2>
                  Forgot password?
                </h2>

                <p>
                  Enter your registered email and we'll
                  send you a secure reset link
                </p>

              </div>

              <form
                className="forgot-form"
                onSubmit={handleForgotPassword}
              >

                <div className="forgot-input-group">

                  <label>
                    Email address
                  </label>

                  <div className="forgot-input-wrapper">

                    <svg
                      className="forgot-input-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />

                      <path
                        d="M3 7L12 13L21 7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>

                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                        setMessage("");
                      }}
                      autoComplete="email"
                    />

                  </div>

                </div>

                {message && (
                  <div className="forgot-message success">
                    <span>✓</span>
                    {message}
                  </div>
                )}

                {error && (
                  <div className="forgot-message error">
                    <span>!</span>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="forgot-primary-button"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="button-loading">
                      <span></span>
                      Sending...
                    </span>
                  ) : (
                    <>
                      Send reset link
                      <span className="button-arrow">
                        →
                      </span>
                    </>
                  )}
                </button>

              </form>
            </>

          ) : (

            /* =========================
               RESET PASSWORD
            ========================= */

            <>
              <div className="forgot-header">

                <div className="security-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <rect
                      x="5"
                      y="10"
                      width="14"
                      height="10"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <path
                      d="M8 10V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7V10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                <span className="forgot-overline">
                  NEW PASSWORD
                </span>

                <h2>
                  Reset password
                </h2>

                <p>
                  Create a new secure password for your
                  Aetherix account.
                </p>

              </div>

              <form
                className="forgot-form"
                onSubmit={handleResetPassword}
              >

                {/* NEW PASSWORD */}
                <div className="forgot-input-group">

                  <label>
                    New password
                  </label>

                  <div className="forgot-input-wrapper">

                    <svg
                      className="forgot-input-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        x="5"
                        y="10"
                        width="14"
                        height="10"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />

                      <path
                        d="M8 10V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7V10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="Enter new password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                    >
                      {showPassword
                        ? "Hide"
                        : "Show"}
                    </button>

                  </div>

                </div>

                {/* CONFIRM PASSWORD */}
                <div className="forgot-input-group">

                  <label>
                    Confirm password
                  </label>

                  <div className="forgot-input-wrapper">

                    <svg
                      className="forgot-input-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        x="5"
                        y="10"
                        width="14"
                        height="10"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />

                      <path
                        d="M8 10V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7V10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>

                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(
                          e.target.value
                        );
                        setError("");
                      }}
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword
                        )
                      }
                    >
                      {showConfirmPassword
                        ? "Hide"
                        : "Show"}
                    </button>

                  </div>

                </div>

                {message && (
                  <div className="forgot-message success">
                    <span>✓</span>
                    {message}
                  </div>
                )}

                {error && (
                  <div className="forgot-message error">
                    <span>!</span>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="forgot-primary-button"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="button-loading">
                      <span></span>
                      Updating...
                    </span>
                  ) : (
                    <>
                      Update password
                      <span className="button-arrow">
                        →
                      </span>
                    </>
                  )}
                </button>

              </form>
            </>

          )}

          {/* BACK TO LOGIN */}
          <div className="forgot-footer">

            <button
              type="button"
              onClick={() => navigate("/login")}
            >
              <span>←</span>
              Back to login
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}