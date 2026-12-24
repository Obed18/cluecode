// src/components/pricing/CTA.tsx

import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import "../styles/CTA.css";


const CTA = () => {
  return (
    <section className="main-cta-section">
      <motion.div
        className="main-cta-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="main-cta-grid" aria-hidden="true" />
        <div className="main-cta-glow" aria-hidden="true" />

        <div className="main-cta-topline">
          <span className="main-cta-kicker"><span /> LET&apos;S WORK TOGETHER</span>
          <span className="main-cta-index">06 / 06</span>
        </div>

        <div className="main-cta-layout">
          <div className="main-cta-content">

            <h2>
              Turn bold ideas into
              <span><em>digital impact.</em></span>
            </h2>

            <p>
              Whether you&apos;re launching, scaling, or rethinking what&apos;s next,
              ClueCode helps you create technology that moves people and business forward.
            </p>

            <div className="main-cta-actions">
              <motion.a
                href="#contact"
                className="main-cta-primary"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                Get a custom quote
                <span className="main-cta-button-icon"><ArrowRight size={18} /></span>
              </motion.a>

              <motion.a
                href="#consultation"
                className="main-cta-secondary"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle size={18} />
                Book discovery call
              </motion.a>
            </div>
          </div>

          <div className="main-cta-side-note">
            <div className="main-cta-side-mark">
              <img src="/ClueCode-main.png" alt="ClueCode" />
            </div>
            <p>Technology should feel clear, useful, and built around the people it serves.</p>
            <span>CLUECODE / DIGITAL INNOVATION PARTNER</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};


export default CTA;
