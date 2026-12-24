import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Mouse } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/HeroSection.css";

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  // Typing effect logic
  const fullText = "Discover the Clue.\nInnovation Through Code.";
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [typingComplete, setTypingComplete] = useState(false);

  useEffect(() => {
    if (index < fullText.length) {
      const typingSpeed = fullText[index] === "\n" ? 600 : 100;
      const timeout = setTimeout(() => {
        setDisplayedText(fullText.slice(0, index + 1));
        setIndex(index + 1);
      }, typingSpeed);
      return () => clearTimeout(timeout);
    } else {
      setTypingComplete(true);
    }
  }, [index, fullText]);

  // Slideshow logic
  const images = [
    "/images/Hero1.png",
    "/images/Hero2.jpeg",
    "/images/Hero3.jpeg",
    "/images/Hero4.png",
    "/images/Hero5.png",
    "/images/Hero6.Jpeg",
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000); // every 4 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="home-hero-section">
      {/* Slideshow images */}
      <div className="slideshow">
        {images.map((image, idx) => (
          <div
            key={idx}
            className={`slide ${idx === currentImageIndex ? "active" : ""}`}
            style={{
              backgroundImage: `linear-gradient(rgba(0, 32, 63, 0.6), rgba(0, 32, 63, 0.6)), url(${image})`,
            }}
          ></div>
        ))}
      </div>

      <div className="home-hero-overlay"></div>

      <motion.div
        className="home-hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.h1
          className="home-hero-title typing-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          {displayedText.split("\n").map((line, idx) => (
            <span key={idx}>
              {line}
              <br />
            </span>
          ))}
          {!typingComplete && <span className="cursor">|</span>}
        </motion.h1>

        <motion.p
          className="home-hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          A technology company empowering businesses and innovators through software development, AI, and digital solutions.
        </motion.p>

        <motion.div
          className="home-hero-buttons"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          <button className="btn-primary" onClick={() => navigate("/services")}>
            Explore <ArrowRight size={18} />
          </button>

          <button className="btn-outline" onClick={() => navigate("/contact")}>
            <Play size={18} /> Join Us
          </button>
        </motion.div>

        <motion.div
          className="scroll-down"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Mouse size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
