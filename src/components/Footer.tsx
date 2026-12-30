import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/Footer.css";
import { RiTwitterXLine } from "react-icons/ri";

import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter, FaWhatsapp } from "react-icons/fa6";


type IconProps = {
  size?: number;
  className?: string;
};



const FacebookIcon: React.FC<IconProps> = (props) => React.createElement(FaFacebookF as any, props);
const InstagramIcon: React.FC<IconProps> = (props) => React.createElement(FaInstagram as any, props);
const TwitterIcon: React.FC<IconProps> = (props) => React.createElement(FaXTwitter as any, props);
const LinkedinIcon: React.FC<IconProps> = (props) => React.createElement(FaLinkedinIn as any, props);
const YoutubeIcon: React.FC<IconProps> = (props) => React.createElement(FaYoutube as any, props);
const WhatsappIcon: React.FC<IconProps> = (props) => React.createElement(FaWhatsapp as any, props);



const Footer: React.FC = () => {
  const navigate = useNavigate();

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <footer className="footer-container">
      <motion.div
        className="footer-content"
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        viewport={{ once: true }}
      >
        {/* Column 1 - Brand */}
        <div className="footer-column">
          <div className="create-logo">
            <img
              src="/ClueCode-text.png"
              className="logo-img"
              alt="Logo"
            />
            {/* <h2 className="footer-logo">
              <span className="highlight">Clue</span>Clode
            </h2> */}
          </div>
          <p className="footer-text">
            Code. Create. Empower.
          </p>
          <div className="footer-socials">
            <a href="https://www.facebook.com/cluecode" aria-label="Facebook">
              <FacebookIcon size={24}/>
            </a>
            <a href="https://www.linkedin.com/company/cluecode/" aria-label="LinkedIn">
              <LinkedinIcon size={24}/>
            </a>
            <a href="https://www.instagram.com/cluecode_?igsh=d2M5cW9lNnFiMDRy&utm_source=qr" aria-label="Instagram">
              <InstagramIcon size={24}/>
            </a>
            <a href="https://www.youtube.com/@ClueCodeLTD" aria-label="YouTube">
              <YoutubeIcon size={24}/>
            </a>
            <a href="https://x.com/cluecode_?s=21" aria-label="Twitter">
              <TwitterIcon size={24}/>
            </a>
            <a href="https://wa.me/233509643774" aria-label="Twitter">
              <WhatsappIcon size={24}/>
            </a>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="footer-column">
          <h3 className="footer-heading">Quick Links</h3>
          <ul>
            <li onClick={() => navigate("/about")}>About Us</li>
            <li onClick={() => navigate("/services")}>Services</li>
            <li onClick={() => navigate("/portfolio")}>Portfolio</li>
            <li onClick={() => navigate("/blog")}>Blog</li>
          </ul>
        </div>

        {/* Column 3 - Programs */}
        <div className="footer-column">
          <h3 className="footer-heading">Programs</h3>
          <ul>
            <li onClick={() => navigate("/services")}>
              STEM Workshops
            </li>
            <li onClick={() => navigate("/services")}>
              School Outreach
            </li>
            <li onClick={() => navigate("/services")}>
              Advocacy & Donations
            </li>
            <li onClick={() => navigate("/services")}>
              Leadership Training
            </li>
          </ul>
        </div>

        {/* Column 4 - Contact */}
        <div className="footer-column">
          <h3 className="footer-heading">Contact</h3>
          <ul className="footer-contact">
            <li>
              <Mail size={18} /> info@cluecode.org
            </li>
            <li>
              <Phone size={18} /> +233 50 964 3774
            </li>
            <li>
              <MapPin size={18} /> Accra, Ghana
            </li>
          </ul>
        </div>
      </motion.div>

      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <p>© 2025 ClueCode. All rights reserved.</p>
      </motion.div>
    </footer>
  );
};

export default Footer;
