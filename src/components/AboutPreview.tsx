import React from "react";
import { motion, easeOut } from "framer-motion";
import "../styles/AboutPreview.css";
import { Link } from "react-router-dom";


const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: easeOut,
    },
  },
};

const AboutPreview = () => {
  return (
    <>
    <motion.section
      className="about-section"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      id="about"
    >
      <div className="about-blur-bg" />
      <div className="about-container">
        {/* Header */}
        <div className="about-header">
            <motion.h2
              className="skills-title"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span>About</span> Us
            </motion.h2>
            </div>
      <div className="about-content">
        <div className="about-text">
          <div className="title-container">
            <div className="horizontal-line"></div>
          </div>
          <p>
            ClueCode is a technology company that creates smart digital solutions to help individuals, startups, and businesses tackle real-world problems, boosting efficiency, productivity, and opportunities in the digital economy.{" "}
          </p>
          <p>
            ClueCode leverages software development, AI, and emerging technologies to create innovative web apps, mobile apps, and intelligent systems that address the evolving needs of organizations and communities.{" "}
          </p>
          <p>
            ClueCode is driven by a mission to empower businesses and young innovators with technology solutions and tools to thrive and compete in a fast-evolving digital world.
            Through{" "}
            <span className="highlight">collaboration</span>, {" "}
            <span className="highlight">research</span> and{" "}
            <span className="highlight"> continuous learning</span>, the company strives to transform ideas into impactful digital products.
          </p>
          <p>
            As a <span className="highlight">forward-thinking</span> technology company, <span className="highlight">ClueCode</span> is committed to shaping the future through <span className="highlight">innovation</span>, <span className="highlight">problem-solving</span>, and <span className="highlight">technological advancement</span>.
          </p>
        </div>
        <div className="about-image">
          <motion.div
            className="image-wrapper"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img src="ClueCode-logo.png" alt="logo" />
            <div className="border-outline" />
          </motion.div>
        </div>
      </div>
      </div>
    </motion.section>
    <div className="about-more-btn">
      <Link to="/about">
          <button className="about-more">Read more</button>
          </Link>
          </div>
          </>
  );
};

export default AboutPreview;
