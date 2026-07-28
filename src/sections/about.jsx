import FadeInSection from "../components/FadeInSection";
import "../styles/about.css";

export default function About() {
  const cards = [
    {
      value: "AI",
      title: "Automation",
      text: "Intelligent systems that eliminate repetitive work, improve accuracy, and save valuable time.",
    },
    {
      value: "24/7",
      title: "Reliability",
      text: "Fast, secure, and dependable software built to keep your business running around the clock.",
    },
    {
      value: "100%",
      title: "Custom Solutions",
      text: "Every project is built specifically around your business goals—never one-size-fits-all.",
    },
    {
      value: "∞",
      title: "Innovation",
      text: "Leveraging modern technologies and AI to create scalable solutions that grow with your business.",
    },
  ];

  return (
    <FadeInSection>
      <section className="about" id="about">
        <div className="about-glow"></div>

        <div className="about-content">
          <span className="about-subtitle">WHO WE ARE</span>

          <h2>Building Intelligent Solutions for Modern Businesses</h2>

          <p className="about-text">
            Redcrest develops modern software, AI-powered automation, and
            custom digital solutions that help businesses work smarter. Our goal
            is to simplify complex processes through intelligent technology
            while delivering clean design, reliable performance, and long-term
            scalability.
          </p>
        </div>

        <div className="stats-grid">
          {cards.map((card) => (
            <div className="stat-card" key={card.title}>
              <span className="stat-value">{card.value}</span>

              <h3>{card.title}</h3>

              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
}