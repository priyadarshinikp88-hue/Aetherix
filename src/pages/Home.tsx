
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

        {/* LEFT CONTENT */}
        <div className="home-content">
          <h1>
            Transforming Ideas
            <br />
            <span>into Digital Possibilities</span>
          </h1>

          <p className="home-description">
            We create innovative digital solutions, intelligent
            applications and secure technologies that turn
            ambitious ideas into meaningful possibilities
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

        {/* RIGHT IMAGE */}
        <div className="home-visual">
          <div className="home-visual-glow"></div>

          <img
            src="/aetherix-hero-visual.png"
            alt="Aetherix digital technology and innovation"
            className="home-hero-image"
          />
        </div>

      </section>
    </main>
  );
}

export default Home;
