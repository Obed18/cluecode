import React from "react";
import { motion } from "framer-motion";
import { SquareDashedMousePointer, Lightbulb } from "lucide-react";
import "../styles/VisionMission.css";

const VisionMission: React.FC = () => {
  return (
    <section className="vm-section">
      <div className="vm-container">
        {/* Mission Card */}
        <motion.div
          className="vm-card"
          whileHover={{ y: -10 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="vm-icon mission">
            <SquareDashedMousePointer size={28} />
          </div>
          <h3>Our Mission</h3>
          <p>
            To empower businesses and innovators by delivering smart, scalable
            digital solutions that solve real-world problems and drive growth in
            the digital economy.
          </p>
        </motion.div>

        {/* Vision Card */}
        <motion.div
          className="vm-card"
          whileHover={{ y: -10 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="vm-icon vision">
            <Lightbulb size={28} />
          </div>
          <h3>Our Vision</h3>
          <p>
            To become a leading technology company shaping the future through
            innovation, creativity, and impactful digital transformation across
            Africa and beyond.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMission;