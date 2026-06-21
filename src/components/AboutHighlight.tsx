import React from "react";
import { Link } from "react-router-dom";
import "../styles/AboutSection.css";

const AboutHighlight: React.FC = () => {
  return (
    <div className="about-highlight">
      <h3>Ready to Transform Your Vision into Reality?</h3>
      
      <p>
        Partner with us to discover how technology can elevate your business
        and create meaningful impact. Let's build something extraordinary
        together.
      </p>

      <Link to="/contact">
        <button className="contact-us-btn">
          Contact Us
        </button>
      </Link>
    </div>
  );
};

export default AboutHighlight;