import React from "react";
import { motion } from "framer-motion";
import "../styles/TrustedBy.css";

interface Partner {
  id: number;
  name: string;
  logo: string;
}

const partners: Partner[] = [
  {
    id: 1,
    name: "Addie's Afrique Foundation",
    logo: "/partners/FLOGO.png",
  },
  {
    id: 2,
    name: "RAY Healthcare Africa",
    logo: "/partners/RAY.png",
  },
  {
    id: 3,
    name: "NexaGrowth Africa",
    logo: "/partners/Nexa.png",
  },
  {
    id: 4,
    name: "Traved Consult",
    logo: "/partners/traved.png",
  },
  // {
  //   id: 5,
  //   name: "Partner 5",
  //   logo: "/partners/partner5.png",
  // },
  // {
  //   id: 6,
  //   name: "Partner 6",
  //   logo: "/partners/partner6.png",
  // },
];

const TrustedBy: React.FC = () => {
  return (
    <section className="trusted-section">
      <div className="trusted-container">
        <motion.div
          className="trusted-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Trusted By</h2>

          <p>
            Proudly collaborating with organizations, institutions, and
            industry leaders who share our commitment to excellence,
            innovation, and impact.
          </p>
        </motion.div>

        <div className="trusted-grid">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.id}
              className="partner-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="partner-logo"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;