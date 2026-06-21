import React from "react";
import Navbar from "../components/Navbar";
import Portfolio from "../components/PortfolioSection";
import PortfolioHero from "../components/PortfolioHero";


const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <PortfolioHero />
      <Portfolio />
    </div>
  );
};

export default Home;
