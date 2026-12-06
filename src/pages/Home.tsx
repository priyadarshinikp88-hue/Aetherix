import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Lightbulb,
} from "lucide-react";

import "../styles/Home.css";

function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-atmosphere" aria-hidden="true">
          <div className="home-orb home-orb-gold" />
          <div className="home-orb home-orb-red" />
          <div className="home-light-streak" />
          <div className="home-grid-overlay" />
        </div>

        <div className="home-content">
          <div className="home-eyebrow">
            <span className="home-eyebrow-line" />
            <span>INNOVATION · SECURITY · TECHNOLOGY</span>
          </div>

          <h1 className="home-title">
            <span className="home-title-line">
              Transforming Ideas
            </span>
            <span className="home-title-line home-title-gold">
              into Digital Possibilities
            </span>
          </h1>

          <p className="home-description">
            We create innovative digital solutions, intelligent
            applications and secure technologies that turn
            ambitious ideas into meaningful possibilities.
          </p>

          <div className="home-actions">
            <Link
              to="/contact"
              className="home-button home-button-primary"
            >
              Start a Conversation
              <ArrowUpRight size={19} />
            </Link>

            <Link
              to="/services"
              className="home-button home-button-secondary"
            >
              Explore Our Work
              <ArrowUpRight size={19} />
            </Link>
          </div>

          <div className="home-principles">
            <div className="home-principle">
              <ShieldCheck />
              <span>
                Independent
                <br />
                Thinking
              </span>
            </div>

            <div className="home-principle">
              <Layers />
              <span>
                Purposeful
                <br />
                Innovation
              </span>
            </div>

            <div className="home-principle">
              <Lightbulb />
              <span>
                Secure
                <br />
                by Design
              </span>
            </div>
          </div>
        </div>

        <div className="home-visual">
          <div className="home-visual-glow" />
          <div className="home-visual-ring home-ring-one" />
          <div className="home-visual-ring home-ring-two" />

          <img
            src="/aetherix-hero-visual.png"
            alt="Aetherix digital technology and innovation"
            className="home-hero-image"
          />

          <div className="home-image-shine" />
        </div>

        <div className="home-bottom-light" aria-hidden="true" />
      </section>
    </main>
  );
}

export default Home;