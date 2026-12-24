import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutPreview from "../components/AboutPreview";
import FocusAreas from "../components/FocusAreas";
import VideoShowcase from "../components/VideoShowcase";
import CTA from "../components/CTA";
import CTASection from "../components/CTASection";
import TrustedPartners from "../components/TrustedPartners";
import Contact from "../components/Contact";
import UpcomingEvents from "../components/UpcomingEvents";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <HeroSection />
      <AboutPreview />
      <FocusAreas />
      {/* <VideoShowcase /> */}
      <CTA />
      <CTASection />
      <TrustedPartners />
      <UpcomingEvents />
      <Contact />
    </div>
  );
};

export default Home;
