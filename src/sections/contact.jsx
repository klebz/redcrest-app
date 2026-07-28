import { useState } from "react";
import emailjs from "@emailjs/browser";
import FadeInSection from "../components/FadeInSection";
import "../styles/contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = ({ target }) => {
    setForm((prev) => ({
      ...prev,
      [target.name]: target.value,
    }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please complete every field.");
      return;
    }

    try {
      setSending(true);
      setStatus("");

      await emailjs.send(
        "service_zt93j5b",
        "template_jiz1wae",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "ew3aHjiDqzUn5x-1g"
      );

      setStatus("Your message has been sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <FadeInSection>
      <section className="contact" id="contact">
        <div className="contact-blur blur-1"></div>
        <div className="contact-blur blur-2"></div>

        <div className="contact-heading">
          <span className="contact-subtitle">
            START YOUR NEXT PROJECT
          </span>

          <h2>Let's Build Something Extraordinary</h2>

          <p>
            Whether you need custom software, AI automation, or a modern web
            application, Redcrest is ready to help bring your ideas to life.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info glass-card">
            <h3>Ready to Build?</h3>

            <p>
              Every great product starts with a conversation. Tell us what
              you're building and we'll help make it happen.
            </p>

            <div className="feature-list">
              <div className="feature-item">
                <span className="feature-dot"></span>AI Automation
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>Custom Software
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>Web Development
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>Technology Consulting
              </div>
            </div>

            <div className="contact-divider"></div>

            <div className="contact-details">
              <div className="detail">
                <small>Email</small>
                <a
                  href="mailto:klebanlucas@gmail.com"
                  className="contact-link"
                >
                  klebanlucas@gmail.com
                </a>
              </div>

              <div className="detail">
                <small>Phone</small>
                <a href="tel:+13159851931" className="contact-link">
                  (315) 985-1931
                </a>
              </div>

              <div className="detail">
                <small>Location</small>
                <span>Utica, NY</span>
              </div>
            </div>
          </div>

          <form className="contact-form glass-card" onSubmit={sendEmail}>
            <div className="input-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
            </div>

            <div className="input-group">
              <label htmlFor="message">Tell us about your project</label>
              <textarea
                id="message"
                name="message"
                rows="7"
                value={form.message}
                onChange={handleChange}
                placeholder="Describe your project..."
              />
            </div>

            <button
              className="contact-btn"
              type="submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Start Your Project"}
            </button>

            {status && (
              <p
                className={`form-status ${
                  status.includes("successfully") ? "success" : "error"
                }`}
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </section>
    </FadeInSection>
  );
}