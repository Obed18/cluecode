// src/components/pricing/IncludedSection.tsx

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { includedFeatures } from "../data/pricingData";

const IncludedSection = () => {
  return (
    <section className="included-section">

      <motion.div
        className="included-header"
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        viewport={{
          once: true,
        }}
      >

        <div className="included-badge">
          <Sparkles size={15} />
          <span>
            Every Project Includes
          </span>
        </div>


        <h2>
          More Than Just Development
        </h2>

        <p>
          Every ClueCode project comes with the
          essentials needed to deliver a reliable,
          scalable, and professional digital solution.
        </p>

      </motion.div>


      <div className="included-grid">

        {includedFeatures.map((feature, index) => (

          <motion.div
            key={feature}
            className="included-card"

            initial={{
              opacity: 0,
              y: 35,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}

            viewport={{
              once: true,
            }}

            whileHover={{
              y: -8,
            }}
          >

            <div className="included-icon">
              <CheckCircle2 size={22} />
            </div>


            <h3>
              {feature}
            </h3>


          </motion.div>

        ))}

      </div>


    </section>
  );
};

export default IncludedSection;