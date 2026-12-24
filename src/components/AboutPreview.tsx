
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import "../styles/AboutPreview.css";

interface AboutSectionProps {
  imageSrc?: string;
  aboutLink?: string;
}

const AboutPreview: React.FC<AboutSectionProps> = ({
  imageSrc = "/images/Hero5.png",
  aboutLink = "/about",
}) => {
  const paragraph =
    "ClueCode is a technology company that creates smart digital solutions to help individuals, startups, and businesses tackle real-world problems, boosting efficiency, productivity, and opportunities in the digital economy.";

  const secondaryParagraph =
    "We leverage software development, AI, and emerging technologies to build innovative web applications, mobile apps, and intelligent systems that address the evolving needs of organizations and communities.";

  return (
    <section className="clue-about" id="about">
      <div className="clue-about-grid" aria-hidden="true" />

      <div className="clue-about-container">

        {/* Section Heading */}
        <motion.div
          className="clue-about-heading"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="clue-about-title">
            <h2>
              ABOUT
              <span className="clue-about-second-line">
                <span className="clue-outline-text">US</span>

                <motion.span
                  className="clue-about-arrow"
                  whileHover={{ rotate: -45, scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 250 }}
                >
                  <ArrowLeft size={48} strokeWidth={1.8} />
                </motion.span>
              </span>
            </h2>
          </div>

          <div className="clue-about-label">
            <span>WHO WE ARE</span>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="clue-about-content">

          {/* Text Content */}
          <motion.div
            className="clue-about-copy"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="clue-about-description">
              <span className="clue-about-accent-line" />

              <div className="clue-about-text">
                <p className="clue-about-intro">
                  {paragraph}
                </p>

                <p>
                  {secondaryParagraph}
                </p>

                <p>
                  Driven by a mission to empower businesses and
                  young innovators, we transform ideas into impactful
                  digital products through collaboration, research,
                  and continuous learning.
                </p>
              </div>
            </div>

            <motion.a
              href={aboutLink}
              className="clue-about-readmore"
              whileHover={{ x: 7 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Discover Our Story</span>
              <span className="clue-readmore-icon">
                <ArrowUpRight size={19} />
              </span>
            </motion.a>
          </motion.div>

          {/* Image */}
          <motion.div
            className="clue-about-image-wrapper"
            initial={{ opacity: 0, x: 55, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="clue-about-image">
              <img
                src={imageSrc}
                alt="ClueCode technology and innovation"
                loading="lazy"
              />

              <div className="clue-image-overlay" />

              <div className="clue-image-caption">
                <span className="clue-image-caption-line" />
                <div>
                  <span>INNOVATION THROUGH CODE</span>
                  <p>Discover the Clue.</p>
                </div>
              </div>
            </div>

            <div className="clue-image-decoration" />
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AboutPreview;
