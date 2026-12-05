
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Apple,
  Images,
  Video,
  FileText,
  NotebookPen,
  ScanFace,
  Search,
  Activity,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  LockKeyhole,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/Projects.css";

const appStoreUrl =
  "https://apps.apple.com/in/app/aetherix-digital-vault/id6840628582";

const vaultScreenshots = [
  {
    src: "/Vault Login.png",
    alt: "Aetherix Digital Vault login screen",
    label: "Private Access",
    description: "A protected entry point for your private space.",
  },
  {
    src: "/Vault Dashboard.png",
    alt: "Aetherix Digital Vault dashboard",
    label: "Private Library",
    description: "Your personal content, organized in one place.",
  },
  {
    src: "/Vault Security Center.png",
    alt: "Aetherix Digital Vault Security Center",
    label: "Security Center",
    description: "A dedicated space for reviewing vault security.",
  },
];

const vaultFeatures = [
  {
    icon: Images,
    title: "Photo Vault",
    description: "Keep personal photos in a private, organized space.",
  },
  {
    icon: Video,
    title: "Video Vault",
    description: "Store and organize private videos inside your vault.",
  },
  {
    icon: FileText,
    title: "Document Vault",
    description: "Keep important documents together in your private library.",
  },
  {
    icon: NotebookPen,
    title: "Private Notes",
    description: "Keep personal notes within the vault.",
  },
  {
    icon: ScanFace,
    title: "Face ID & Passcode",
    description: "Biometric authentication and passcode access.",
  },
  {
    icon: Search,
    title: "Smart Search",
    description: "Find saved content more easily.",
  },
  {
    icon: Activity,
    title: "Security Center",
    description: "Review your vault's security status and local checks.",
  },
  {
    icon: Trash2,
    title: "Secure Trash",
    description: "Manage items removed from your private library.",
  },
];

function Projects() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % vaultScreenshots.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const previousSlide = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + vaultScreenshots.length) % vaultScreenshots.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % vaultScreenshots.length);
  };

  return (
    <main className="projects-page">

      {/* CINEMATIC HEADER */}
      <section className="projects-header">
        <div className="projects-header-orbit" />
        <div className="projects-header-glow" />

        <motion.div
          className="projects-header-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="projects-eyebrow">
            <Sparkles size={15} />
            WHAT WE BUILD
          </span>

          <h1>
            Our <strong>Projects</strong>
          </h1>

          <p>
            Discover the digital products and technology initiatives
            from Aetherix Technologies.
          </p>

          <span className="projects-header-line" />
        </motion.div>
      </section>

      {/* FEATURED PRODUCT */}
      <section className="projects-main" id="featured-projects">

        <motion.article
          className="vault-showcase"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="vault-background-orb vault-orb-one" />
          <div className="vault-background-orb vault-orb-two" />

          {/* LEFT: PRODUCT INFORMATION */}
          <div className="vault-intro">

            <div className="vault-top-label">
              <span className="vault-live-dot" />
              OFFICIAL PRODUCT
            </div>

            <motion.div
              className="vault-product-icon"
              initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.2 }}
            >
              <img
                src="/vault-security-icon.jpg"
                alt="Aetherix Digital Vault security icon"
              />
            </motion.div>

            <span className="vault-company-label">
              AETHERIX TECHNOLOGIES
            </span>

            <h2>
              Aetherix
              <br />
              <span>Digital Vault.</span>
            </h2>

            <p className="vault-tagline">
              Your privacy. Your files. Your control.
            </p>

            <p className="vault-description">
              A private storage application designed to help users
              keep personal photos, videos, documents and notes
              together in one protected space.
            </p>

            <div className="vault-highlights">
              <div>
                <ShieldCheck size={19} />
                <span>Privacy-focused storage</span>
              </div>

              <div>
                <ScanFace size={19} />
                <span>Face ID and passcode access</span>
              </div>

              <div>
                <Images size={19} />
                <span>Organized private library</span>
              </div>
            </div>

            <div className="vault-release">
              <span className="vault-release-indicator" />
              <div>
                <strong>Released on iOS</strong>
                <small>Available on the Apple App Store</small>
              </div>
            </div>

            <Link to="/privacy-policy" className="vault-privacy-link">
              View Digital Vault Privacy Policy
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* RIGHT: SCREENSHOT CAROUSEL */}
          <div
            className="vault-preview-panel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setIsPaused(false);
              }
            }}
          >

            <div className="vault-preview-heading">
              <div>
                <span>PRODUCT EXPERIENCE</span>
                <h3>Explore the Vault</h3>
              </div>

              <span className="vault-preview-lock">
                <LockKeyhole size={17} />
              </span>
            </div>

            <div className="vault-carousel">

              <button
                type="button"
                className="vault-carousel-arrow vault-carousel-prev"
                onClick={previousSlide}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={21} />
              </button>

              <div className="vault-carousel-stage">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    className="vault-carousel-slide"
                    initial={{
                      opacity: 0,
                      x: 45,
                      scale: 0.94,
                      filter: "blur(5px)",
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      x: -35,
                      scale: 0.96,
                      filter: "blur(4px)",
                    }}
                    transition={{
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="vault-image-frame">
                      <span className="vault-image-shine" />
                      <img
                        src={vaultScreenshots[activeSlide].src}
                        alt={vaultScreenshots[activeSlide].alt}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="vault-carousel-arrow vault-carousel-next"
                onClick={nextSlide}
                aria-label="Next screenshot"
              >
                <ChevronRight size={21} />
              </button>
            </div>

            <div className="vault-slide-information">
              <div>
                <span>APP SCREENSHOT</span>
                <h4>{vaultScreenshots[activeSlide].label}</h4>
                <p>{vaultScreenshots[activeSlide].description}</p>
              </div>

              <div className="vault-carousel-dots">
                {vaultScreenshots.map((screenshot, index) => (
                  <button
                    type="button"
                    key={screenshot.src}
                    className={activeSlide === index ? "active" : ""}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show ${screenshot.label}`}
                    aria-pressed={activeSlide === index}
                  />
                ))}
              </div>
            </div>

            <div className="vault-carousel-progress">
              <motion.div
                key={`${activeSlide}-${isPaused}`}
                initial={{ width: "0%" }}
                animate={{ width: isPaused ? "0%" : "100%" }}
                transition={{ duration: 5, ease: "linear" }}
              />
            </div>

            {/* SINGLE APP STORE BUTTON: BELOW SCREENSHOTS */}
            <a
              className="vault-app-store-button"
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Apple size={23} />
              <span>
                <small>Download on the</small>
                App Store
              </span>
              <ArrowUpRight size={19} />
            </a>

          </div>
        </motion.article>

        {/* FEATURES */}
        <section className="vault-features-section">

          <motion.div
            className="vault-features-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <span>BUILT AROUND PRIVACY</span>
              <h2>Features & Protection</h2>
            </div>

            <p>
              A closer look at the tools available inside
              Aetherix Digital Vault.
            </p>
          </motion.div>

          <div className="vault-features-grid">
            {vaultFeatures.map(
              ({ icon: FeatureIcon, title, description }, index) => (
                <motion.div
                  className="vault-feature"
                  key={title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="vault-feature-icon">
                    <FeatureIcon size={21} />
                  </span>

                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>

                  <ArrowUpRight
                    className="vault-feature-arrow"
                    size={16}
                  />
                </motion.div>
              )
            )}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <motion.section
          className="vault-bottom-cta"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="vault-cta-mark">
            <ShieldCheck size={27} />
          </div>

          <div className="vault-cta-copy">
            <span>EXPERIENCE DIGITAL PRIVACY</span>
            <h2>Designed around your privacy.</h2>
            <p>
              Learn more about Aetherix Digital Vault and its privacy practices.
            </p>
          </div>

          <div className="vault-cta-actions">
            <Link to="/contact">
              Contact Us
              <ArrowUpRight size={17} />
            </Link>

            <Link to="/privacy-policy">
              Privacy Policy
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.section>

      </section>
    </main>
  );
}

export default Projects;
