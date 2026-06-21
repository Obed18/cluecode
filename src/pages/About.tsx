import React from "react";
import Navbar from "../components/Navbar";
import AboutHero from "../components/AboutHero";
import VisionMission from "../components/VisionMission";
import AboutSection from "../components/AboutSection";
import Team from "../components/Team";
import AboutHighlight from "../components/AboutHighlight";


const Home = () => {
    return (
        <div className="home">
            <Navbar />
            <AboutHero />
            <VisionMission />
            <AboutSection />
            <Team />
            <AboutHighlight />
        </div>
  );
};

export default Home;
