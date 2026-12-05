
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-accent-line"></div>

      <div className="footer-content">
        <span className="footer-brand">
          AETHERIX <span>TECHNOLOGIES</span>
        </span>

        <span className="footer-divider"></span>

        <Link
          to="/company-privacy-policy"
          className="footer-privacy-link"
          aria-label="Read Aetherix Technologies Privacy Policy"
        >
          <ShieldCheck size={16} strokeWidth={1.8} />
          <span>Privacy Policy</span>
          <ArrowUpRight size={14} />
        </Link>

        <p className="footer-bottom">
          © 2026 Aetherix Technologies. All rights reserved.
        </p>
      </div>

      <div className="footer-bottom-line"></div>
    </footer>
  );
}

export default Footer;
