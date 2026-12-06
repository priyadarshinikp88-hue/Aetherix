import { useEffect } from "react";
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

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

          {/* Company Privacy Policy */}
          <Route
            path="/company-privacy-policy"
            element={<PrivacyPolicy />}
          />

          {/* Backward-compatible company policy URL */}
          <Route
            path="/privacy-policy"
            element={<PrivacyPolicy />}
          />

          {/* Aetherix Digital Vault Privacy Policy */}
          <Route
            path="/digital-vault-privacy-policy"
            element={<DigitalVaultPrivacyPolicy />}
          />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;