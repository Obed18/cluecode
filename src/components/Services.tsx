import React, { useState } from "react";
import {
  Bot,
  Droplets,
  Plane,
  Leaf,
  Code,
  Users,
  School,
  Award, Rocket, Cpu
} from "lucide-react";
import { images } from "../data/images";
import "../styles/Services.css";

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"enterprise" | "csr">(
    "enterprise"
  );

  const enterpriseServices = [
 {
    icon: Code,
    title: "Software Development",
    description:
      "Custom web and mobile applications tailored to business needs, with scalable and secure solutions, plus maintenance and support.",
    // image: images.services.software,
  },
  {
    icon: Bot,
    title: "Artificial Intelligence & Machine Learning",
    description:
      "AI-powered solutions for predictive analytics, automation, and decision-making, including machine learning models, NLP, and computer vision applications.",
    // image: images.services.ai,
  },
  {
    icon: Cpu,
    title: "Digital Transformation & Consulting",
    description:
      "Business process automation, digital strategy planning, technology consulting, and integration of modern tools and cloud services.",
    // image: images.services.consulting,
  },
  {
    icon: Droplets,
    title: "Smart Solutions & IoT",
    description:
      "Smart devices and IoT applications for industries like agriculture, logistics, and manufacturing, with real-time monitoring, automation, and predictive analytics.",
    // image: images.services.iot,
  },
  {
    icon: Leaf,
    title: "STEM & Tech Education",
    description:
      "Training programs, workshops, bootcamps, and mentorship for youth and professionals in coding, AI, and emerging technologies, with educational platforms and tools.",
    // image: images.services.education,
  },
  {
    icon: Rocket,
    title: "Innovation & Product Development",
    description:
      "Idea incubation, product prototyping, UX/UI design, product testing, launch strategy, and market readiness support for impactful digital solutions.",
    // image: images.services.productDevelopment,
  },
  ];

  const csrPrograms = [
    {
      icon: Award,
      title: "Advocacy & Donation Programs",
      description:
        "Impact-driven initiatives that raise awareness, Computer Literacy, mobilize communities, and secure vital resources through donations to support vulnerable groups and drive sustainable change.",
      // image: images.services.robotics,
    },
    {
      icon: School,
      title: "CnC (Code & Create) – STEM Workshops",
      description:
        "CnC (Code & Create) is our flagship STEM initiative that delivers engaging, hands-on learning experiences. Through interactive workshops, participants explore coding, creativity, and problem-solving in a fun and practical environment.",
      // image: images.services.coding,
    },
    {
      icon: Users,
      title: "ClueCode CLICK Project (Community Leaders In Innovation & Computing Knowledge)",
      description:
        "Our school outreach program focused on inspiring and equipping students with leadership and technology skills. Through mentorship, exposure, and real-world problem-solving, we nurture the next generation of innovators and tech leaders.",
      // image: images.services.outreach,Community-based initiatives inspiring students t
    },
    {
      icon: Code,
      title: "Tech Exhibitions & Competitions",
      description:
        "Annual events showcasing student innovations and fostering competitive problem-solving skills.",
      // image: images.services.outreach,
    },
  ];

  const services =
    activeTab === "enterprise" ? enterpriseServices : csrPrograms;

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2>Our Services</h2>
          <p>Comprehensive solutions for businesses and communities</p>
        </div>

        <div className="tab-buttons">
          <button
            onClick={() => setActiveTab("enterprise")}
            className={activeTab === "enterprise" ? "active" : ""}
          >
            Enterprise Services
          </button>
          <button
            onClick={() => setActiveTab("csr")}
            className={activeTab === "csr" ? "active" : ""}
          >
            CSR Programs
          </button>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="service-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* <img
                  src={service.image}
                  alt={service.title}
                  className="service-image"
                /> */}
                <div className="service-content">
                  <Icon className="service-icon" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <button className="service-btn">
                    {activeTab === "enterprise"
                      ? "Request Demo"
                      : "Join Program"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
