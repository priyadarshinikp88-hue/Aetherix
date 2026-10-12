import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  initializeMSG91,
  sendOTP,
  verifyOTP,
  retryOTP,
} from "./msg91";

import "./otp.css";

function PhoneLogin() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  // ==========================================
  // INITIALIZE MSG91
  // ==========================================

  useEffect(() => {
    initializeMSG91()
      .then(() => {
        console.log("MSG91 Initialized");
      })
      .catch((error) => {
        console.error("MSG91 Initialization Error:", error);
      });
  }, []);

  // ==========================================
  // SEND OTP
  // ==========================================

  const handleSendOTP = async () => {
    if (!phone.trim()) {
      alert("Please enter your mobile number.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    try {
      setSending(true);

      const mobileNumber = `91${phone}`;

      console.log("Sending OTP to:", mobileNumber);

      const result = await sendOTP(mobileNumber);

      console.log("========== SEND OTP RESULT ==========");
      console.log(result);

      if (result?.type === "success") {
        alert("OTP sent successfully.");
      } else {
        alert(
          result?.message ||
            "Failed to send OTP."
        );
      }
    } catch (error) {
      console.error("========== SEND OTP ERROR ==========");
      console.error(error);

      alert(
        error?.message ||
          "Failed to send OTP."
      );
    } finally {
      setSending(false);
    }
  };

  // ==========================================
  // VERIFY OTP
  // ==========================================

  const handleVerifyOTP = async () => {
    if (!otp.trim()) {
      alert("Please enter the OTP.");
      return;
    }

    if (!/^\d{4,8}$/.test(otp)) {
      alert("Please enter a valid OTP.");
      return;
    }

    try {
      setVerifying(true);

      console.log("Verifying OTP:", otp);

      const result = await verifyOTP(otp);

      console.log("========== VERIFY OTP RESULT ==========");
      console.log(result);

      if (!result || result.type !== "success") {
        alert(
          result?.message ||
            "Invalid OTP."
        );

        return;
      }

      // ====================================
      // MSG91 ACCESS TOKEN
      // ====================================

      const accessToken =
        result.message ||
        result.accessToken ||
        result.token;

      if (!accessToken) {
        console.error(
          "MSG91 response does not contain access token:",
          result
        );

        alert(
          "OTP verified, but MSG91 access token was not received."
        );

        return;
      }

      // ====================================
      // BACKEND
      // ====================================

      const API_URL = import.meta.env.VITE_API_URL;

      if (!API_URL) {
        alert(
          "Backend API URL is not configured."
        );

        return;
      }

      console.log(
        "Sending access token to backend..."
      );

      const backendResponse = await axios.post(
        `${API_URL}/phone/verify-phone`,
        {
          accessToken: accessToken,
        }
      );

      console.log(
        "========== BACKEND RESPONSE =========="
      );

      console.log(
        backendResponse.data
      );

      if (!backendResponse.data?.success) {
        alert(
          backendResponse.data?.message ||
            "Phone verification failed."
        );

        return;
      }

      // ====================================
      // SAVE LOGIN DATA
      // ====================================

      if (backendResponse.data.token) {
        localStorage.setItem(
          "token",
          backendResponse.data.token
        );
      }

      if (backendResponse.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(
            backendResponse.data.user
          )
        );
      }

      localStorage.setItem(
        "phone",
        `+91${phone}`
      );

      alert("Login Successful!");

      navigate("/dashboard");

    } catch (error) {
      console.error(
        "========== OTP VERIFICATION ERROR =========="
      );

      console.error(error);

      if (error?.response) {
        console.error(
          "Status:",
          error.response.status
        );

        console.error(
          "Response:",
          error.response.data
        );

        alert(
          error.response.data?.message ||
            "OTP verification failed."
        );
      } else {
        alert(
          error?.message ||
            "OTP verification failed."
        );
      }
    } finally {
      setVerifying(false);
    }
  };

  // ==========================================
  // RESEND OTP
  // ==========================================

  const handleRetryOTP = async () => {
    if (!phone) {
      alert(
        "Please enter your mobile number first."
      );
      return;
    }

    try {
      setResending(true);

      const result = await retryOTP();

      console.log(
        "========== RESEND OTP RESULT =========="
      );

      console.log(result);

      if (result?.type === "success") {
        alert("OTP resent successfully.");
      } else {
        alert(
          result?.message ||
            "Failed to resend OTP."
        );
      }
    } catch (error) {
      console.error(
        "========== RESEND OTP ERROR =========="
      );

      console.error(error);

      alert(
        error?.message ||
          "Failed to resend OTP."
      );
    } finally {
      setResending(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="otp-page">

      {/* Ambient background */}
      <div className="otp-glow otp-glow-one"></div>
      <div className="otp-glow otp-glow-two"></div>

      {/* Static stars */}
      <div className="otp-stars">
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
      <div className="otp-orbit otp-orbit-one"></div>
      <div className="otp-orbit otp-orbit-two"></div>

      {/* Brand */}
      <header className="otp-brand">
        AETHERIX
        <span>WEATHER INTELLIGENCE</span>
      </header>

      <main className="otp-wrapper">

        {/* LEFT SIDE */}
        <section className="otp-intro">

          <h1>
            CONNECT
            <strong>SECURELY</strong>
          </h1>

          <p>
            Sign in to Aetherix using secure mobile
            authentication powered by one-time
            verification.
          </p>

          <div className="otp-intro-line">
            <span></span>
          </div>

        </section>

        {/* LOGIN CARD */}
        <section className="otp-card">

          <div className="otp-card-glow"></div>

          {/* Icon */}
          <div className="otp-security-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
            >
              <rect
                x="7"
                y="3"
                width="10"
                height="18"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <path
                d="M10 6H14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <circle
                cx="12"
                cy="17"
                r="1"
                fill="currentColor"
              />
            </svg>

          </div>

          <div className="otp-header">

            <span className="otp-overline">
              MOBILE AUTHENTICATION
            </span>

            <h2>
              Phone Login
            </h2>

            <p>
              Enter your mobile number to receive
              a secure verification code.
            </p>

          </div>

          {/* PHONE */}
          <div className="otp-input-group">

            <label>
              Mobile number
            </label>

            <div className="otp-phone-input">

              <div className="otp-country">
                +91
              </div>

              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={phone}
                maxLength={10}
                inputMode="numeric"
                autoComplete="tel"
                onChange={(e) => {
                  const value =
                    e.target.value.replace(
                      /\D/g,
                      ""
                    );

                  setPhone(value);
                }}
              />

            </div>

          </div>

          {/* SEND OTP */}
          <button
            className="otp-primary-button"
            onClick={handleSendOTP}
            disabled={sending}
          >
            {sending ? (
              <span className="otp-loading">
                <span></span>
                Sending OTP...
              </span>
            ) : (
              <>
                Send verification code
                <span>→</span>
              </>
            )}
          </button>

          {/* OTP */}
          <div className="otp-input-group">

            <label>
              Verification code
            </label>

            <div className="otp-code-wrapper">

              <svg
                className="otp-code-icon"
                viewBox="0 0 24 24"
                fill="none"
              >
                <rect
                  x="4"
                  y="7"
                  width="16"
                  height="10"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                <path
                  d="M8 12H8.01M12 12H12.01M16 12H16.01"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                maxLength={8}
                inputMode="numeric"
                autoComplete="one-time-code"
                onChange={(e) => {
                  const value =
                    e.target.value.replace(
                      /\D/g,
                      ""
                    );

                  setOtp(value);
                }}
              />

            </div>

          </div>

          {/* VERIFY */}
          <button
            className="otp-primary-button verify-button"
            onClick={handleVerifyOTP}
            disabled={verifying}
          >
            {verifying ? (
              <span className="otp-loading">
                <span></span>
                Verifying...
              </span>
            ) : (
              <>
                Verify & Continue
                <span>→</span>
              </>
            )}
          </button>

          {/* RESEND */}
          <button
            className="otp-resend-button"
            onClick={handleRetryOTP}
            disabled={resending}
          >
            {resending
              ? "Resending..."
              : "Didn't receive the code? Resend"}
          </button>

          {/* FOOTER */}
          <div className="otp-footer">

            <button
              onClick={() =>
                navigate("/login")
              }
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

export default PhoneLogin;