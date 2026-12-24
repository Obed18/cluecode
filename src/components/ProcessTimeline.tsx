// src/components/pricing/ProcessTimeline.tsx

import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
} from "lucide-react";

import { processSteps } from "../data/pricingData";

const ProcessTimeline = () => {
  return (
    <section className="process-section">

      <motion.div
        className="process-header"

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

        <span className="process-label">
          How We Work
        </span>

        <h2>
          Our Project Process
        </h2>

        <p>
          From the first conversation to final deployment,
          we follow a structured process that ensures
          quality, transparency, and successful delivery.
        </p>

      </motion.div>



      <div className="process-timeline">

        <div className="process-line" />


        {processSteps.map((step, index) => (

          <motion.div
            className="process-item"
            key={step.step}

            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -40 : 40,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              duration: 0.6,
              delay: index * 0.08,
            }}

            viewport={{
              once: true,
            }}
          >

            <div className="process-number">

              <span>
                {step.step}
              </span>

            </div>



            <div className="process-content">

              <div className="process-check">
                <Check size={16}/>
              </div>

              <h3>
                {step.title}
              </h3>

            </div>



            {index !== processSteps.length - 1 && (
              <ArrowRight
                className="process-arrow"
                size={20}
              />
            )}

          </motion.div>

        ))}

      </div>


    </section>
  );
};

export default ProcessTimeline;