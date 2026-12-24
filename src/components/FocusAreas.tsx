
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  GraduationCap,
  Cpu,
  Lightbulb,
  Smartphone,
} from "lucide-react";
import "../styles/FocusAreas.css";

const services = [
  {
    id: 1,
    category: "Software Development",
    title: "Digital Products",
    description:
      "We design and build powerful websites, mobile applications and software solutions that turn ideas into reality.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    icon: Code2,
    number: "01",
  },
  {
    id: 2,
    category: "AI & Digital Transformation",
    title: "Intelligent Innovation",
    description:
      "We help businesses embrace emerging technologies, automate processes and unlock new opportunities through AI.",
    image:
      "https://i.pinimg.com/736x/b0/3f/75/b03f7551608dca9da1a6e12ddd1c7554.jpg",
    icon: BrainCircuit,
    number: "02",
  },
  {
    id: 3,
    category: "STEM & Technology Education",
    title: "Future-Ready Skills",
    description:
      "We equip young innovators and professionals with practical technology skills through training and mentorship.",
    image:
      "https://i.pinimg.com/736x/2a/89/a9/2a89a93406fab773ec410ef042aee06f.jpg",
    icon: GraduationCap,
    number: "03",
  },
  {
    id: 4,
    category: "IoT & Emerging Technology",
    title: "Connected Solutions",
    description:
      "We explore intelligent connected systems and emerging technologies to solve real-world challenges.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    icon: Cpu,
    number: "04",
  },
  {
    id: 5,
    category: "Product Development",
    title: "Ideas Into Impact",
    description:
      "From concept to launch, we collaborate with businesses and founders to develop products built for growth.",
    image:
      "https://i.pinimg.com/736x/34/14/d5/3414d580f6ae85033ff80825fb7f109a.jpg",
    icon: Lightbulb,
    number: "05",
  },
  {
    id: 6,
    category: "Consulting & Strategy",
    title: "Technology Strategy",
    description:
      "We provide strategic technology guidance to help organizations make smarter decisions and grow sustainably.",
    image:
      "https://i.pinimg.com/736x/05/01/ef/0501ef43fb918ff76485c790551dd260.jpg",
    icon: Smartphone,
    number: "06",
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
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const Services = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const firstCard =
      sliderRef.current.querySelector(".service-card");

    const cardWidth = firstCard
      ? firstCard.getBoundingClientRect().width
      : 400;

    sliderRef.current.scrollBy({
      left:
        direction === "right"
          ? cardWidth + 24
          : -(cardWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <section className="services-section" id="services">
      <div className="services-container">

        {/* Header */}
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="services-heading">
            <div className="services-eyebrow">
              <span className="services-dot" />
              <span>WHAT WE DO</span>
            </div>

            <h2>
              Technology for
              <br />
              <em>ideas that matter.</em>
            </h2>
          </div>

          <div className="services-header-right">
            <p>
              From innovative software to future-ready skills,
              we turn ideas into meaningful digital impact.
            </p>

            <div className="services-navigation">
              <button
                type="button"
                className="services-nav-btn services-nav-prev"
                aria-label="Previous services"
                onClick={() => scroll("left")}
              >
                <ArrowLeft size={21} />
              </button>

              <button
                type="button"
                className="services-nav-btn services-nav-next"
                aria-label="Next services"
                onClick={() => scroll("right")}
              >
                <ArrowRight size={21} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          className="services-grid"
          ref={sliderRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.id}
                variants={cardVariants}
                whileHover={{
                  y: -7,
                  transition: { duration: 0.3 },
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-card-image"
                  loading="lazy"
                />

                <div className="service-card-overlay" />

                {/* Card Top */}
                <div className="service-card-top">
                  <span className="service-category">
                    {service.category}
                  </span>

                  <div className="service-icon">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="service-card-content">
                  <span className="service-number">
                    {service.number} / 06
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a
                    href={`/services#${service.id}`}
                    className="service-card-link"
                  >
                    <span>Explore Service</span>

                    <span className="service-link-icon">
                      <ArrowUpRight size={21} />
                    </span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
