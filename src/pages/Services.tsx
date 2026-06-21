import React from "react";
import Navbar from "../components/Navbar";
import ServiceHero from "../components/ServiceHero";
import ServicesPrograms from "../components/ServicesPrograms";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <ServiceHero />
      <ServicesPrograms />
      <Contact />
    </div>
  );
};

export default Home;
