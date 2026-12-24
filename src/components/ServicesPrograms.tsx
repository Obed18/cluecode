
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronRight,
  Search,
  Sparkles,
  Code2,
  BrainCircuit,
  BriefcaseBusiness,
  Wifi,
  Rocket,
  HandHeart,
  BookOpen,
  Users,
  GraduationCap,
} from "lucide-react";

import "../styles/ServicesPrograms.css";

type ServiceItem = {
  title: string;
  description: string;
  image: string;
  link: string;
  icon: React.ElementType;
};

const enterpriseServices: ServiceItem[] = [
  {
    title: "Software Development",
    description:
      "We design and build high-performance web and mobile applications tailored to your business needs, ensuring scalability, security, and long-term reliability.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    link: "Explore Service",
    icon: Code2,
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    description:
      "We develop intelligent systems that leverage AI and machine learning to automate processes, uncover insights, and enhance data-driven decision-making.",
    image:
      "https://i.pinimg.com/736x/b0/3f/75/b03f7551608dca9da1a6e12ddd1c7554.jpg",
    link: "Explore Service",
    icon: BrainCircuit,
  },
  {
    title: "Digital Transformation & Consulting",
    description:
      "We help organizations modernize their operations through strategic technology consulting, process automation, and seamless integration of digital tools and cloud solutions.",
    image:
      "https://i.pinimg.com/736x/05/01/ef/0501ef43fb918ff76485c790551dd260.jpg",
    link: "Explore Service",
    icon: BriefcaseBusiness,
  },
  {
    title: "Smart Solutions & IoT",
    description:
      "We create smart, connected systems using IoT technologies to enable real-time monitoring, automation, and efficiency across industries.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    link: "Explore Service",
    icon: Wifi,
  },
  {
    title: "Innovation & Product Development",
    description:
      "We turn ideas into impactful digital products through prototyping, user-centered design, testing, and go-to-market strategy.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=85",
    link: "Explore Service",
    icon: Rocket,
  },
];

const csrPrograms: ServiceItem[] = [
  {
    title: "ClueCode Aid – Advocacy & Donation Programs",
    description:
      "Impact-driven initiatives that raise awareness, promote computer literacy, mobilize communities, and secure vital resources to support vulnerable groups and drive sustainable change.",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=85",
    link: "Explore Program",
    icon: HandHeart,
  },
  {
    title: "CnC (Code & Create) – STEM Workshops",
    description:
      "Our flagship STEM initiative delivers engaging, hands-on learning experiences where participants explore coding, creativity, and problem-solving in a fun and practical environment.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85",
    link: "Explore Program",
    icon: BookOpen,
  },
  {
    title: "CLICK Project",
    description:
      "Our school outreach program inspires and equips students with leadership and technology skills through mentorship, exposure, and real-world problem-solving.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    link: "Explore Program",
    icon: Users,
  },
  {
    title: "HerStack – Women in Tech Empowerment",
    description:
      "We work to bridge the gender gap in technology through training, mentorship, and community support, empowering girls and women to pursue careers in STEM.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
    link: "Explore Program",
    icon: GraduationCap,
  },
  {
    title: "Digital Skills for Communities",
    description:
      "Community-based training programs equip underserved populations with essential digital skills, enhancing employability, entrepreneurship, and digital inclusion.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85",
    link: "Explore Program",
    icon: BookOpen,
  },
];

const categories = [
  {
    id: "enterprise",
    label: "Enterprise Services",
    description:
      "We partner with businesses and organizations to transform ideas into intelligent digital solutions. From software engineering to emerging technologies, we build solutions that drive growth, efficiency, and innovation.",
    items: enterpriseServices,
    number: "01",
  },
  {
    id: "csr",
    label: "CSR Programs",
    description:
      "Beyond technology, we are committed to creating opportunities and empowering communities. Through education, advocacy, mentorship, and digital inclusion, we use innovation to make meaningful social impact.",
    items: csrPrograms,
    number: "02",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const ServicesPrograms: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("enterprise");

  const active = categories.find(
    (category) => category.id === activeCategory
  )!;

  return (
    <section className="sp-section" id="services">
      <div className="sp-container">

        {/* Header */}
        <motion.div
          className="sp-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="sp-heading">
            <span className="sp-eyebrow">
              <span className="sp-eyebrow-line" />
              WHAT WE DO
            </span>

            <h2>
              Technology That
              <br />
              Creates <span>Possibilities.</span>
            </h2>
          </div>

          <div className="sp-intro">
            <p>
              We combine technology, creativity, and community-driven
              initiatives to build solutions that make a difference.
              Discover how ClueCode delivers digital innovation while
              empowering the next generation.
            </p>

            <a href="#sp-explore" className="sp-intro-link">
              Discover what we do
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>

        {/* Category Switcher */}
        <div className="sp-category-bar">
          <div className="sp-category-label">
            EXPLORE OUR WORK
          </div>

          <div className="sp-category-tabs" role="tablist">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={`sp-tab ${
                  activeCategory === category.id ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
                <span>{category.number}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Category */}
        <div className="sp-explore" id="sp-explore">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="sp-category-content"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <div className="sp-category-heading">
                <div>
                  <span className="sp-category-index">
                    / {active.number}
                  </span>
                  <h3>{active.label}</h3>
                </div>

                <p>{active.description}</p>
              </div>

              <motion.div
                className="sp-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {active.items.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.article
                      className="sp-card"
                      key={item.title}
                      variants={cardVariants}
                      whileHover={{ y: -7 }}
                      transition={{ duration: 0.3 }}
                    >
                      <a
                        href="#contact"
                        className="sp-card-image-link"
                        aria-label={`${item.link}: ${item.title}`}
                      >
                        <div className="sp-card-image">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                          />

                          <span className="sp-card-number">
                            0{index + 1}
                          </span>

                          <span className="sp-card-icon">
                            <Icon size={19} strokeWidth={1.8} />
                          </span>
                        </div>
                      </a>

                      <div className="sp-card-content">
                        <h4>{item.title}</h4>

                        <p>{item.description}</p>

                        {item.link === "Explore Program" ? (
                          <Link
                            to={`/contact?inquiry=${encodeURIComponent(
                              "General Inquiry"
                            )}&message=${encodeURIComponent(item.title)}`}
                            className="sp-card-link"
                          >
                            {item.link}
                            <ChevronRight size={15} />
                          </Link>
                        ) : (
                          <a href="#contact" className="sp-card-link">
                            {item.link}
                            <ChevronRight size={15} />
                          </a>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Decorative Element */}
        <motion.div
          className="sp-bottom"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="sp-bottom-symbol">
            <Search size={42} strokeWidth={1.5} />
            <Sparkles
              className="sp-bottom-sparkle"
              size={21}
              fill="currentColor"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesPrograms;
