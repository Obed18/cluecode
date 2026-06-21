import React from "react";
import Navbar from "../components/Navbar";
import PartnerHero from "../components/PartnerHero";
import PartnerForm from "../components/PartnerForm";
import AboutHighlight from "../components/AboutHighlight";


const Home = () => {
    return (
        <div className="home">
            <Navbar />
            <PartnerHero />
            <PartnerForm />
        </div>
  );
};

export default Home;
