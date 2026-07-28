import FadeInSection from "../components/FadeInSection";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
} from "react-icons/fa";
import "../styles/footer.css";

export default function Footer() {
  return (
    <FadeInSection>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>REDCREST</h2>

            <p>
              Building intelligent software, AI automation, and modern digital
              solutions for businesses that want to innovate and grow.
            </p>
          </div>

          <div className="footer-links">
            <h3>Navigation</h3>

            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h3>Contact</h3>

            <div className="footer-item">
              <FaEnvelope />
              <a href="mailto:klebanlucas@gmail.com">
                klebanlucas@gmail.com
              </a>
            </div>

            <div className="footer-item">
              <FaPhone />
              <a href="tel:+13159851931">
                (315) 985-1931
              </a>
            </div>

            <div className="footer-item">
              <FaMapMarkerAlt />
              <span>Utica, NY</span>
            </div>

            <div className="footer-item">
              <FaLinkedin />
              <a
                href="https://www.linkedin.com/in/lucas-kleban/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Redcrest. All Rights Reserved.</p>
        </div>
      </footer>
    </FadeInSection>
  );
}