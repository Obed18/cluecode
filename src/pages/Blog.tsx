import React from "react";
import Navbar from "../components/Navbar";
import BlogHero from "../components/BlogHero";
import BlogSection from "../components/BlogSection";

const Home = () => {
  return (
    <div className="blog-div">
      <Navbar />
      <BlogHero />
      <BlogSection />
    </div>
  );
};

export default Home;
