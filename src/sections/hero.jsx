import FadeInSection from "../components/FadeInSection";
import "../styles/hero.css";
import heroLogo from "../assets/images/redcrest-hero.png";

function Hero() {
  return (
    <FadeInSection>
      <section className="hero" id="home">
        <div className="hero-left">
          <p className="hero-tag">
            SOFTWARE • AI • INNOVATION
          </p>

          <h1>
            Building Intelligent
            <br />
            <span>Software</span>
            <br />
            Solutions
          </h1>

          <p className="hero-text">
            We design modern websites, AI automation,
            custom software, and business solutions
            that help companies grow faster.
          </p>

          <div className="hero-buttons">
            <button className="primary">
              Get Started →
            </button>

            <button className="secondary">
              Our Services
            </button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src={heroLogo}
            alt="Redcrest"
            className="hero-logo"
          />
        </div>
      </section>
    </FadeInSection>
  );
}

export default Hero;