// src/components/pricing/PricingCard.tsx

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PricingService } from "../data/pricingData";

interface PricingCardProps {
  service: PricingService;
  delay?: number;
}

const defaultFeatures = [
  "Responsive",
  "Performance Optimized",
  "Modern Design",
  "Post-launch Support",
];

const PricingCard = ({
  service,
  delay = 0,
}: PricingCardProps) => {
  const navigate = useNavigate();

  const handleQuoteRequest = () => {
    const serviceName = encodeURIComponent(service.title);
    navigate(`/get-quote?service=${serviceName}`);
  };

  return (
    <motion.article
      className={`pricing-card ${
        service.featured ? "featured" : ""
      }`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -12,
      }}
    >
      {service.featured && (
        <div className="pricing-badge">
          <Sparkles size={14} />
          <span>Featured</span>
        </div>
      )}

      <div className="pricing-card-top">

        <div className="pricing-card-title">
          <h3>{service.title}</h3>

          {service.description && (
            <p>{service.description}</p>
          )}
        </div>

      </div>

      <div className="pricing-price-wrapper">

        <span className="pricing-starting">
          Starting From
        </span>

        <h2 className="pricing-price">
          {service.price}
        </h2>

      </div>

      <div className="pricing-divider" />

      <ul className="pricing-feature-list">
        {defaultFeatures.map((feature) => (
          <li key={feature}>
            <Check size={16} />
            {feature}
          </li>
        ))}
      </ul>

      <motion.button
        type="button"
        onClick={handleQuoteRequest}
        whileTap={{ scale: 0.97 }}
        whileHover={{
          scale: 1.02,
        }}
        className="pricing-button"
      >
        Get Quote

        <ArrowUpRight size={18} />
      </motion.button>

      <div className="pricing-card-glow" />
    </motion.article>
  );
};

export default PricingCard;
