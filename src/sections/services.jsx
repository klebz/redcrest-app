import FadeInSection from "../components/FadeInSection";
import "../styles/services.css";

const services = [
  {
    title: "AI Automation",
    number: "1",
    description:
      "Automate repetitive workflows with intelligent AI systems that improve efficiency and reduce operational costs.",
  },
  {
    title: "Software Development",
    number: "2",
    description:
      "Custom software engineered for performance, scalability, and long-term maintainability.",
  },
  {
    title: "Web Development",
    number: "3",
    description:
      "Premium websites and web applications built with modern technologies and exceptional user experience.",
  },
  {
    title: "Technology Consulting",
    number: "4",
    description:
      "Helping businesses adopt the right technology solutions through expert planning and execution.",
  },
];

function Services() {
  return (
    <FadeInSection>
      <section className="services" id="services">
        <span className="services-subtitle">OUR SERVICES</span>

        <h2>
          Building Technology
          <br />
          That Moves Businesses Forward
        </h2>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <span className="service-number">{service.number}</span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
}

export default Services;