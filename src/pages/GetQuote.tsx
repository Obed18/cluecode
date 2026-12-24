import React from "react";
import Navbar from "../components/Navbar";
import ContactHero from "../components/ContactHero";
import Contact from "../components/Contact";

const GetQuote = () => {
  return (
    <div className="home">
      <Navbar />
      <ContactHero />
      <Contact />
    </div>
  );
};

export default GetQuote;
