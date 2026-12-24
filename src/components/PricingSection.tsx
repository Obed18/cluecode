// src/components/pricing/PricingSection.tsx

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import PricingCard from "./PricingCard";
import { PricingCategory } from "../data/pricingData";

interface PricingSectionProps {
  category: PricingCategory;
  index?: number;
}

const PricingSection = ({
  category,
  index = 0,
}: PricingSectionProps) => {
  return (
    <motion.section
      id={category.id}
      className="pricing-section"
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.05,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
    >
      <div className="pricing-section-header">

        {/* <div className="pricing-section-icon">
          <span>
            {category.icon}
          </span>
        </div> */}

        <div className="pricing-section-heading">

          <h2>
            {category.title}
          </h2>

          <p>
            {category.subtitle}
          </p>

        </div>

      </div>


      <div className="pricing-grid">

        {category.services.map((service, serviceIndex) => (
          <PricingCard
            key={service.title}
            service={service}
            delay={serviceIndex * 0.08}
          />
        ))}

      </div>


      <motion.div
        className="pricing-section-footer"
        whileHover={{
          x: 8,
        }}
      >
        <a href="#contact">
          Need a custom solution?

          <ArrowRight size={18} />
        </a>
      </motion.div>

    </motion.section>
  );
};

export default PricingSection;