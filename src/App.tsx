
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import "./Intro.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import DigitalVaultPrivacyPolicy from "./pages/DigitalVaultPrivacyPolicy";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [showIntro, setShowIntro] = useState(
    window.location.pathname === "/"
  );

  useEffect(() => {
    if (!showIntro) return;

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, [showIntro]);

  return (
    <div className="app-shell">
      <ScrollToTop />

      <Navbar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/company-privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route
            path="/digital-vault-privacy-policy"
            element={<DigitalVaultPrivacyPolicy />}
          />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />

      {showIntro && (
        <div className="aetherix-intro">
          <div className="intro-background" />
          <div className="intro-glow" />

          <div className="intro-ring intro-ring-one" />
          <div className="intro-ring intro-ring-two" />

          <img
            src="/aetherix-logo.png"
            alt="Aetherix Technologies"
            className="intro-logo"
          />

          <div className="intro-vignette" />
        </div>
      )}
    </div>
  );
}

export default App;
