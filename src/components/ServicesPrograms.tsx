import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Cpu,
  Briefcase,
  Wifi,
  BookOpen,
  Rocket,
  Bot,
  School,
  Users,
  Trophy, HandFist, Shapes
} from "lucide-react";
import "../styles/ServicesPrograms.css";

const services = [
  {
    title: "Software Development",
    icon: Code,
    description:
      "We design and build high-performance web and mobile applications tailored to your business needs, ensuring scalability, security, and long-term reliability.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: Cpu,
    description:
      "We develop intelligent systems that leverage AI and machine learning to automate processes, uncover insights, and enhance data-driven decision-making.",
  },
  {
    title: "Digital Transformation & Consulting",
    icon: Briefcase,
    description:
      "We help organizations modernize their operations through strategic technology consulting, process automation, and seamless integration of digital tools and cloud solutions.",
  },
  {
    title: "Smart Solutions & IoT",
    icon: Wifi,
    description:
      "We create smart, connected systems using IoT technologies to enable real-time monitoring, automation, and efficiency across industries.",
  },
  {
    title: "Innovation & Product Development",
    icon: Rocket,
    description:
      "We turn ideas into impactful digital products through prototyping, user-centered design, testing, and go-to-market strategy.",
  },
];

const programs = [
  {
    title: "ClueCode Aid - Advocacy & Donation Programs",
    icon: HandFist,
    description:
      "Impact-driven initiatives that raise awareness, Computer Literacy, mobilize communities, and secure vital resources through donations to support vulnerable groups and drive sustainable change.",
  },
  {
    title: "CnC (Code & Create) – STEM Workshops",
    icon: BookOpen,
    description:
      "CnC (Code & Create) is our flagship STEM initiative that delivers engaging, hands-on learning experiences. Through interactive workshops, participants explore coding, creativity, and problem-solving in a fun and practical environment.",
  },
  {
    title: "ClueCode CLICK Project (Community Leaders In Innovation & Computing Knowledge)",
    icon: Users,
    description:
      "Our school outreach program focused on inspiring and equipping students with leadership and technology skills. Through mentorship, exposure, and real-world problem-solving, we nurture the next generation of innovators and tech leaders.",
},
  // {
  //   title: "Tech Exhibitions & Competitions",
  //   icon: Trophy,
  //   description:
  //     "Platforms that showcase innovation, encourage creativity, and promote competitive problem-solving among students.",
  // },
  {
    title: "HerStack – Women in Tech Empowerment",
    icon: Users,
    description:
      "HerStack is our dedicated initiative aimed at bridging the gender gap in technology. Through training, mentorship, and community support, we empower girls and women to confidently pursue careers in STEM and digital innovation.",
  },
  {
    title: "Digital Skills for Communities",
    icon: BookOpen,
    description:
      "Community-based training programs designed to equip underserved populations with essential digital skills, enhancing employability, entrepreneurship, and digital inclusion.",
  },];

const ServicesPrograms: React.FC = () => {
  return (
    <section className="services-programs">
      <div className="services-programs-container">
        
        {/* HEADER */}
        <div className="services-programs-header">
          <h2>Our Services & Programs</h2>
          <p>
            Delivering cutting-edge digital solutions while empowering the next
            generation through technology and innovation.
          </p>
        </div>

        <div className="services-programs-grid">
          
          {/* ENTERPRISE SERVICES */}
          <div className="services-programs-column">
            <h3 className="services-programs-section-title">Enterprise Services</h3>

            <div className="services-programs-cards">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={index}
                    className="services-programs-card"
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="services-programs-icon">
                      <Icon size={26} />
                    </div>
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* CSR PROGRAMS */}
          <div className="services-programs-column">
            <h3 className="services-programs-section-title alt">CSR Programs</h3>

            <div className="services-programs-cards">
              {programs.map((program, index) => {
                const Icon = program.icon;
                return (
                  <motion.div
                    key={index}
                    className="services-programs-card alt-card"
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="services-programs-icon alt-icon">
                      <Icon size={26} />
                    </div>
                    <h4>{program.title}</h4>
                    <p>{program.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesPrograms;