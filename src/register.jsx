import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (
      name.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const API_URL = import.meta.env.VITE_API_URL;

    if (!API_URL) {
      alert("Backend API URL is not configured.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        navigate("/");
      } else {
        alert(data.message || "Registration failed.");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* Background effects */}
      <div className="register-glow register-glow-one"></div>
      <div className="register-glow register-glow-two"></div>

      {/* Static stars */}
      <div className="register-stars">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Orbital rings */}
      <div className="register-orbit register-orbit-one"></div>
      <div className="register-orbit register-orbit-two"></div>

      {/* Brand */}
      <header className="register-brand">
        AETHERIX
        <span>WEATHER INTELLIGENCE</span>
      </header>

      <main className="register-wrapper">

        {/* LEFT CONTENT */}
        <section className="register-intro">

          <div className="register-label">
            JOIN THE PLATFORM
          </div>

          <h1>
            CREATE
            <strong>YOUR ACCOUNT</strong>
          </h1>

          <p>
            Join Aetherix Weather Intelligence and
            experience intelligent forecasts, live
            weather alerts and smart atmospheric
            insights.
          </p>

          <div className="register-line">
            <span></span>
          </div>

          <div className="register-features">
          </div>

        </section>

        {/* REGISTER CARD */}
        <section className="register-card">

          <div className="register-card-glow"></div>

          {/* Icon */}
          <div className="register-security-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="8"
                r="3.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <path
                d="M5 20C5.8 16.5 8.1 14.5 12 14.5C15.9 14.5 18.2 16.5 19 20"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <path
                d="M19 8V11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <path
                d="M17.5 9.5H20.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

          </div>

          <div className="register-card-header">

            <span>
              NEW USER REGISTRATION
            </span>

            <h2>
              Create Account
            </h2>

            <p>
              Enter your details to begin your
              Aetherix experience.
            </p>

          </div>

          {/* NAME */}
          <div className="register-input-group">

            <label>Full name</label>

            <div className="register-input-wrapper">

              <svg
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="8"
                  r="3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                <path
                  d="M5 20C5.7 16.5 8 14.5 12 14.5C16 14.5 18.3 16.5 19 20"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />

            </div>

          </div>

          {/* EMAIL */}
          <div className="register-input-group">

            <label>Email address</label>

            <div className="register-input-wrapper">

              <svg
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
                  d="M4 7L12 13L20 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

            </div>

          </div>

          {/* PASSWORD */}
          <div className="register-input-group">

            <label>Password</label>

            <div className="register-input-wrapper">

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
                  d="M8 10V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

            </div>

          </div>

          {/* CONFIRM PASSWORD */}
          <div className="register-input-group">

            <label>Confirm password</label>

            <div className="register-input-wrapper">

              <svg
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M5 12.5L9.2 16.5L19 6.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
              />

            </div>

          </div>

          {/* REGISTER */}
          <button
            className="register-primary-button"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <span className="register-loading">
                <span></span>
                Creating account...
              </span>
            ) : (
              <>
                Create Account
                <span>→</span>
              </>
            )}
          </button>

          {/* BACK */}
          <button
            className="register-back-button"
            onClick={() => navigate("/")}
          >
            <span>←</span>
            Back to Login
          </button>

        </section>

      </main>

    </div>
  );
}

export default Register;