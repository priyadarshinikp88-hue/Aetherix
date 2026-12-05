
import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Mail,
  MessageCircle,
  Globe,
  Send,
  ArrowUpRight,
} from "lucide-react";
import "../styles/Contact.css";

interface ContactForm {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const initialForm: ContactForm = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Website Enquiry - ${form.service}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Company: ${form.company || "Not provided"}\n` +
      `Service: ${form.service}\n\n` +
      `Project Details:\n${form.message}`
    );

    window.location.href =
      `mailto:shrinivas@aetherixcloud.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="contact-page">

      {/* PAGE HEADING */}
      <section className="contact-header">
        <span>GET IN TOUCH</span>
        <h1>
          Contact <strong>Us </strong>
        </h1>
        <p>
          Have a project or business enquiry? Let's start a conversation
        </p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-main">
        <div className="contact-layout">

          {/* LEFT: CONTACT DETAILS */}
          <div className="contact-information">

            <div className="contact-details">

              <a
                href="mailto:shrinivas@aetherixcloud.com"
                className="contact-detail-card"
              >
                <div className="contact-detail-icon">
                  <Mail size={22} />
                </div>

                <div className="contact-detail-content">
                  <span>EMAIL US</span>
                  <strong>shrinivas@aetherixcloud.com</strong>
                  <p>Send us your business enquiry</p>
                </div>

                <ArrowUpRight
                  className="contact-detail-arrow"
                  size={20}
                />
              </a>

              <div className="contact-detail-card">
                <div className="contact-detail-icon">
                  <MessageCircle size={22} />
                </div>

                <div className="contact-detail-content">
                  <span>BUSINESS ENQUIRIES</span>
                  <strong>Let's Discuss Your Project</strong>
                  <p>Ideas, collaborations and partnerships</p>
                </div>
              </div>

              <a
                href="https://aetherixinnovations.com"
                target="_blank"
                rel="noreferrer"
                className="contact-detail-card"
              >
                <div className="contact-detail-icon">
                  <Globe size={22} />
                </div>

                <div className="contact-detail-content">
                  <span>OUR WEBSITE</span>
                  <strong>aetherixinnovations.com</strong>
                  <p>Explore Aetherix Technologies</p>
                </div>

                <ArrowUpRight
                  className="contact-detail-arrow"
                  size={20}
                />
              </a>

            </div>
          </div>

          {/* RIGHT: ENQUIRY FORM */}
          <div className="contact-form-wrapper">

            <div className="form-heading">
              <div>
                <span>PROJECT ENQUIRY</span>
                <h2>Tell us about your idea.</h2>
                <p>Share a few details and let's get started.</p>
              </div>

              <div className="form-heading-icon">
                <Send size={24} />
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="company">
                  Company / Organization
                </label>
                <input
                  id="company"
                  type="text"
                  name="company"
                  placeholder="Your company name"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">
                  What service are you interested in? *
                </label>

                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="Cybersecurity Solutions">Cybersecurity Solutions</option>
                  <option value="Software Development">Software Development</option>
                  <option value="AI and Machine Learning">AI & Machine Learning</option>
                  <option value="Data Analytics and BI">Data Analytics & BI</option>
                  <option value="Software Testing and QA">Software Testing & QA</option>
                  <option value="IT Consulting">IT Consulting</option>
                  <option value="Other Enquiry">Other Enquiry</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  Tell us about your project *
                </label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Describe your idea, requirements or business challenge..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Enquiry
                <ArrowUpRight size={19} />
              </button>

              <p className="form-note">
                We look forward to hearing from you
              </p>

            </form>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Contact;
