
import {
  Code2,
  Smartphone,
  ShieldCheck,
  MonitorCog,
  Brain,
  ChartNoAxesCombined,
  ClipboardCheck,
  BriefcaseBusiness,
  ArrowUpRight,
  Check,
  X,
} from "lucide-react";

import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Services.css";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Web Development",
    description: "We create modern digital experiences, from business websites to powerful web applications.",
    highlights: ["Corporate & Business Websites", "E-commerce Development", "Custom Web Applications"],
    capabilities: [
      "Corporate Websites", "Business Websites", "Landing Pages",
      "E-commerce Websites", "Custom Web Applications", "Frontend Development",
      "Backend Development", "CMS Integration", "API Integration",
      "Website Redesign", "Website Maintenance", "Performance Optimization",
    ],
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Mobile App Development",
    description: "We build intuitive mobile applications that connect businesses and users across devices.",
    highlights: ["Android & iOS Applications", "Cross-platform Development", "Business & E-commerce Apps"],
    capabilities: [
      "Android App Development", "iOS App Development", "Cross-platform Apps",
      "Business Applications", "E-commerce Apps", "UI/UX Implementation",
      "API Integration", "Backend Integration", "Authentication Systems",
      "Push Notifications", "App Testing", "App Maintenance",
    ],
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Cybersecurity Solutions",
    description: "We help identify digital risks and strengthen the security of applications, networks and systems.",
    highlights: ["Vulnerability Assessment", "Application & Network Security", "Security Audits"],
    capabilities: [
      "Vulnerability Assessment", "Web Application Security Testing",
      "Network Security Assessment", "Authorized Penetration Testing",
      "Security Audits", "Secure Code Review", "Configuration Assessment",
      "Server Hardening", "Security Monitoring Solutions", "Risk Assessment",
      "Security Awareness", "Security Recommendations",
    ],
  },
  {
    number: "04",
    icon: MonitorCog,
    title: "Software Development",
    description: "We develop tailored software that simplifies operations and solves practical business challenges.",
    highlights: ["Custom Business Software", "API & System Integration", "Workflow Automation"],
    capabilities: [
      "Custom Software Development", "Business Management Software",
      "Enterprise Applications", "Desktop Applications", "Database Applications",
      "Workflow Automation", "API Development", "Third-party Integration",
      "Backend Systems", "Software Modernization", "Application Maintenance",
      "System Integration",
    ],
  },
  {
    number: "05",
    icon: Brain,
    title: "AI & Machine Learning",
    description: "We develop intelligent solutions that support automation, predictive insights and smarter decisions.",
    highlights: ["AI-powered Applications", "Machine Learning Models", "Intelligent Automation"],
    capabilities: [
      "AI-powered Applications", "Machine Learning Models", "AI Chatbots",
      "Predictive Analytics", "Natural Language Processing",
      "Computer Vision Solutions", "AI API Integration", "Recommendation Systems",
      "Intelligent Automation", "Data-driven Predictions",
      "AI Workflow Integration", "AI Prototypes",
    ],
  },
  {
    number: "06",
    icon: ChartNoAxesCombined,
    title: "Data Analytics & BI",
    description: "We turn business data into meaningful insights through analysis, visualization and reporting.",
    highlights: ["Business Intelligence", "Interactive Dashboards", "Data Analytics & Reporting"],
    capabilities: [
      "Data Collection", "Data Cleaning", "Data Processing",
      "Exploratory Data Analysis", "Business Intelligence", "Interactive Dashboards",
      "Data Visualization", "KPI Reporting", "Database Analysis", "SQL Analytics",
      "Performance Reporting", "Predictive Analytics",
    ],
  },
  {
    number: "07",
    icon: ClipboardCheck,
    title: "Software Testing & QA",
    description: "We improve software reliability through structured testing, validation and quality assurance.",
    highlights: ["Functional & Manual Testing", "API & Automation Testing", "Performance Testing"],
    capabilities: [
      "Manual Testing", "Functional Testing", "Regression Testing", "API Testing",
      "Web Application Testing", "Mobile Application Testing",
      "Cross-browser Testing", "Compatibility Testing", "Automation Testing",
      "Performance Testing", "Bug Tracking", "Test Documentation",
    ],
  },
  {
    number: "08",
    icon: BriefcaseBusiness,
    title: "IT Consulting",
    description: "We provide technology guidance to help organizations plan and improve their digital infrastructure.",
    highlights: ["Technology Consulting", "IT & Cloud Strategy", "Digital Transformation"],
    capabilities: [
      "Technology Consulting", "IT Strategy Planning", "Digital Transformation",
      "Technology Assessment", "Software Architecture Guidance",
      "Cloud Strategy Consulting", "Infrastructure Planning",
      "Technology Evaluation", "Solution Recommendations", "Vendor Evaluation",
      "IT Project Advisory", "Cost Optimization Guidance",
    ],
  },
];

function Services() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const activeService =
    services.find((service) => service.number === selectedService) ?? null;

  return (
    <main className="services-page">
      <div className="services-background-glow" />

      <div className="services-container">
        <header className="services-header">
          <div className="services-heading-left">
            <h1>
              Technology.
              <span> Built with Purpose</span>
            </h1>

            <p className="services-intro">
              Eight service areas. One technology partner.
              We turn ideas into meaningful digital solutions
            </p>
          </div>

          <div className="services-header-right">
            <span className="services-header-number">08</span>
            <span className="services-header-label">SERVICE AREAS</span>
          </div>
        </header>

        <section className="services-grid" aria-label="Our technology services">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                  <span className="service-number">{service.number}</span>
                </div>

                <h2>{service.title}</h2>

                <p className="service-description">{service.description}</p>

                <div className="service-highlights">
                  {service.highlights.map((highlight) => (
                    <div className="service-highlight" key={highlight}>
                      <Check size={14} />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="service-explore-button"
                  onClick={() =>
                    setSelectedService(
                      selectedService === service.number ? null : service.number
                    )
                  }
                  aria-expanded={selectedService === service.number}
                >
                  Explore service
                  <ArrowUpRight size={16} />
                </button>
              </article>
            );
          })}
        </section>

        {activeService && (
          <section className="service-details" aria-live="polite">
            <div className="service-details-header">
              <div>
                <span className="service-details-label">
                  SERVICE {activeService.number}
                </span>
                <h2>{activeService.title}</h2>
                <p>{activeService.description}</p>
              </div>

              <button
                type="button"
                className="service-close-button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="service-details-list">
              {activeService.capabilities.map((capability) => (
                <div className="service-detail-item" key={capability}>
                  <Check size={15} />
                  <span>{capability}</span>
                </div>
              ))}
            </div>

            <Link to="/contact" className="service-details-contact">
              Discuss this service
              <ArrowUpRight size={17} />
            </Link>
          </section>
        )}

        <section className="services-contact-strip">
          <div className="services-contact-text">
            <span>HAVE A PROJECT IN MIND?</span>
            <h2>
              Let's build something <strong>meaningful</strong>
            </h2>
          </div>

          <Link to="/contact" className="services-contact-button">
            Start a Conversation
            <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}

export default Services;
