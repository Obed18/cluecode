import React from "react";
import { Users, Handshake, Zap, Heart } from "lucide-react";
import "../styles/CTASection.css";
import { Link } from "react-router-dom";


interface CTAItem {
  icon: React.ElementType;
  title: string;
  description: string;
  link: string;
}

const CTASection: React.FC = () => {
  const ctas: CTAItem[] = [
    {
      icon: Users,
      title: "Join Our Next Workshop",
      description: "Learn robotics, coding, and AI",
      link: "/services",
    },
    {
      icon: Handshake,
      title: "Partner with Us",
      description: "Collaborate on innovation projects",
      link: "/partner",
    },
    {
      icon: Zap,
      title: "Automate Your Business",
      description: "AI-powered productivity solutions",
      link: "/services",
    },
    {
      icon: Heart,
      title: "Support STEM Education",
      description: "Empower the next generation",
      link: "/partner",
    },
  ];

  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-header">
          <h2>Take the Next Step</h2>
          <p>Be part of innovation, growth, and impact</p>
        </div>

        <div className="cta-grid">
          {ctas.map((cta, index) => {
            const Icon = cta.icon;
            return (
              <button
                key={cta.title}
                className="cta-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="cta-glow"></div>

                <div className="cta-content">
                  <div className="cta-icon-wrapper">
                    <Icon className="cta-icon" />
                  </div>

                  <h3 className="cta-title">{cta.title}</h3>
                  <p className="cta-description">{cta.description}</p>

                  <Link to={cta.link}> <span className="cta-cta">Explore →</span></Link>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CTASection;