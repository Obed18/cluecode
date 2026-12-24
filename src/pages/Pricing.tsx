import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  GraduationCap,
  Globe,
  Lightbulb,
  Palette,
  PenTool,
  Server,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import Navbar from "../components/Navbar";
import ServiceHero from "../components/PricingHero";
import PricingSection from "../components/PricingSection";
import IncludedSection from "../components/IncludedSection";
import ProcessTimeline from "../components/ProcessTimeline";
import PaymentTerms from "../components/PaymentTerms";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import { pricingCategories } from "../data/pricingData";
import "../styles/pricing.css";

const categoryIcons = {
  Globe,
  Code2,
  Smartphone,
  Bot,
  Palette,
  PenTool,
  TrendingUp,
  Lightbulb,
  Server,
  GraduationCap,
};

const Home = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    pricingCategories[0]?.id ?? ""
  );

  const selectedCategory =
    pricingCategories.find((category) => category.id === selectedCategoryId) ??
    pricingCategories[0];

  return (
    <div className="pricing-div">
      <Navbar />
      <ServiceHero />

      <motion.section
        className="pricing-category-section"
        initial={{ opacity: 0, y: 42 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="pricing-category-header">
          <span>Explore by Category</span>
          <h2>Choose what you need priced</h2>
          <p>
            Select a service category to view its pricing options without
            scrolling through every package at once.
          </p>
        </div>

        <div
          className="pricing-category-grid"
          role="tablist"
          aria-label="Pricing categories"
        >
          {pricingCategories.map((category) => {
            const Icon =
              categoryIcons[category.icon as keyof typeof categoryIcons] ??
              Globe;
            const isSelected = category.id === selectedCategory.id;

            return (
              <button
                key={category.id}
                type="button"
                className={`pricing-category-card ${
                  isSelected ? "active" : ""
                }`}
                role="tab"
                aria-selected={isSelected}
                aria-controls="selected-pricing-panel"
                id={`pricing-category-${category.id}`}
                onClick={() => setSelectedCategoryId(category.id)}
              >
                <span className="pricing-category-icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <span className="pricing-category-title">
                  {category.title}
                </span>
                <span className="pricing-category-meta">
                  {category.services.length} options
                </span>
              </button>
            );
          })}
        </div>
      </motion.section>

      {selectedCategory && (
        <div
          id="selected-pricing-panel"
          role="tabpanel"
          aria-labelledby={`pricing-category-${selectedCategory.id}`}
        >
          <PricingSection
            key={selectedCategory.id}
            category={selectedCategory}
          />
        </div>
      )}

      <IncludedSection />
      <ProcessTimeline />
      <PaymentTerms />
      <FAQ />
      <CTA />
    </div>
  );
};

export default Home;
