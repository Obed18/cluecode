import React from "react";
import Navbar from "../components/Navbar";
import ContactHero from "../components/ContactHero";
import Contact from "../components/Contact";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <ContactHero />
      <Contact />
    </div>
  );
};

export default Home;
