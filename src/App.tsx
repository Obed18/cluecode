// App.tsx
import React from "react";
import "./styles/global.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Article from "./pages/Article";
import Partner from "./pages/Partner";
// import Pricing from "./pages/Pricing";
import GetQuote from "./pages/GetQuote";
import Volunteer from "./pages/Volunteer";
import RouteSeo from "./components/RouteSeo";


const App: React.FC = () => {
  return (
    <Router>
      <RouteSeo />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog/:id" element={<Article />} />
        <Route path="/partner" element={<Partner />} />
        {/* <Route path="/pricing" element={<Pricing />} /> */}
        <Route path="/get-quote" element={<GetQuote />} />
        <Route path="/volunteer" element={<Volunteer />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
