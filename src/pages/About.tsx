
import "../styles/About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-intro">
        <span className="about-eyebrow"> WE ARE</span>

        <h1>
          Building ideas into
          <span> meaningful impact</span>
        </h1>

        <p>
          We bring engineering, creativity and a security-first
          mindset together to build thoughtful digital solutions
          and intelligent technologies
        </p>
      </section>

      <section className="founder-section">

        <div className="founder-image">
          <img
            src="/ceo.jpg"
            alt="Shrinivasa H P, Founder and CEO"
          />
        </div>

        <div className="founder-content">
          <span className="about-eyebrow">LEADERSHIP</span>

          <h2>Founder &amp; CEO</h2>

          <h3>Shrinivasa H P</h3>

          <div className="founder-divider"></div>

          <p>
            Building intelligent solutions that empower
            businesses and shape the future.
          </p>
        </div>

      </section>

    </div>
  );
}

export default About;
