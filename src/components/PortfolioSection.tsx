import React from "react";
import PortfolioCard from "./PortfolioCard";
import "../styles/Portfolio.css";


const PortfolioSection: React.FC = () => {
  return (
    <section className="portfolio-section">
      <div className="portfolio-header">
        <h2>Our Impact Portfolio</h2>
        <p>Projects and programs transforming communities</p>
      </div> 
      <PortfolioCard/>   
      </section>
  );
};

export default PortfolioSection;