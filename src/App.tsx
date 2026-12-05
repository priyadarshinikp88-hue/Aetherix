
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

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
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [pathname]);

  return null;
}

function App() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <div className={`app-shell ${isHomePage ? "home-shell" : ""}`}>
      <ScrollToTop />

      <Navbar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />

          {/* Apple-submitted Digital Vault privacy URL */}
          <Route
            path="/privacy-policy"
            element={<DigitalVaultPrivacyPolicy />}
          />

          {/* General Aetherix Technologies privacy policy */}
          <Route
            path="/company-privacy-policy"
            element={<PrivacyPolicy />}
          />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
