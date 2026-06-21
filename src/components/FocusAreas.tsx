import React from "react";
import { Brain, Sprout, GraduationCap, ArrowRight, Code } from "lucide-react";
import { images } from "../data/images";
import "../styles/FocusAreas.css";

const FocusAreas: React.FC = () => {
  const areas = [
    {
      icon: Code,
      title: "Software Development",
      description:
        "Custom web and mobile applications tailored to business needs, with scalable and secure solutions, plus maintenance and support.",
      image: images.services.software,
      color: "green-emerald",
    },
    {
      icon: Brain,
      title: "AI Systems & Productivity Tools",
      description:
        "Cutting-edge artificial intelligence solutions that automate business processes, enhance productivity, and drive digital transformation for African enterprises.",
      image: images.focusAreas.ai,
      color: "blue-teal",
    },
    {
      icon: GraduationCap,
      title: "STEM & Tech Education",
      description:
        "Training programs, workshops, bootcamps, and mentorship for youth and professionals in coding, AI, and emerging technologies, with educational platforms and tools.",
      image: images.focusAreas.stem,
      color: "yellow-orange",
    },
  ];

  const scrollToServices = () => {
    const element = document.querySelector("#services");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="focus-section">
      <div className="focus-container">
        <div className="focus-header fade-in">
          <h2 className="focus-title">What We Do</h2>
          <p className="focus-subtitle">
            Three interconnected pillars driving innovation and social impact
            across Ghana
          </p>
        </div>

        <div className="focus-grid">
          {areas.map((area, index) => (
            <div
              key={area.title}
              className="focus-card fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="focus-image-wrapper">
                <img
                  src={area.image}
                  alt={area.title}
                  className="focus-image"
                />
                <div className={`focus-overlay ${area.color}`}></div>
              </div>

              <div className="focus-content">
                <div className={`focus-icon-wrapper ${area.color}`}>
                  <area.icon className="focus-icon" />
                </div>
                <h3 className="focus-card-title">{area.title}</h3>
                <p className="focus-card-desc">{area.description}</p>

                <button
                  onClick={scrollToServices}
                  className="focus-btn"
                  aria-label={`Learn more about ${area.title}`}
                >
                  Learn More <ArrowRight className="arrow-icon" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;
