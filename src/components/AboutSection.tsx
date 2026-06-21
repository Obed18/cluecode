import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Users, Globe, Award } from "lucide-react";
import "../styles/AboutSection.css";
import { Link } from "react-router-dom";


const features = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We pioneer cutting-edge solutions that transform industries and create lasting impact.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description:
      "Empowering individuals and organizations through technology education and access.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Extending our impact across borders to bring digital transformation everywhere.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Delivering premium quality in every project we undertake with precision and care.",
  },
];

const AboutSection: React.FC = () => {
  return (
    <section className="about-section-section">
      <div className="about-section-container">
        {/* HEADER */}
        <div className="about-section-header">
          <h2>
            About <span>Clue</span>Code
          </h2>
          <p>
            We are a forward-thinking technology company dedicated to bridging the
            gap between innovation and real-world impact through smart solutions
            and community empowerment.
          </p>
        </div>

        {/* GRID */}
        <div className="about-section-grid">
          {/* TEXT CONTENT */}
          <div className="about-section-text">
            <p>
              At Clue, we believe technology should be accessible, inclusive, and
              transformative. Our journey began with a simple vision: to create
              solutions that empower businesses and communities to thrive in the
              digital age.
            </p>
            <p>
              Through our diverse range of services—from software development and
              AI solutions to STEM education and community outreach—we're building
              a future where everyone has the tools and knowledge to succeed.
            </p>
            <p>
              Our team of passionate experts works collaboratively to deliver
              innovative solutions that solve complex challenges and create
              meaningful change across industries.
            </p>
          </div>

          {/* CARDS */}
          <div className="about-section-cards">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="about-section-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon size={28} color="#1490d9" />
                  <h3>{feature.title}</h3>
                  <p className="about-card-paragraph">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
