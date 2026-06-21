import React from "react";
import { motion } from "framer-motion";
import { Bell, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/UpcomingEvents.css";

interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
}

const upcomingEvent: UpcomingEvent = {
  id: "cluecode-click-akyem-bomso",
  title: "CLICK for Education: Empowering Learning in Akyem Bomso",
  date: "COMING SOON",
  location: "Akyem Bomso",
  description: "As part of the ClueCode Learning Initiative for Community Knowledge (CLICK) project, ClueCode is committed to strengthening formal education and creating better learning opportunities for students. Through this outreach, the organization will distribute essential educational materials—including marker boards, markers, dusters, exercise books, pens, and pencils—to three schools in Akyem Bomso in Ghana's Eastern Region. This initiative aims to support effective teaching and learning, enhance classroom engagement, and contribute to the academic development of young learners within the community.",
  image: "/blog/webinar.jpeg",
};


const UpcomingEvents = () => {
  return (
    <section className="featured-article-section">
      <div className="featured-article-container">
        {/* LEFT CONTENT */}
        <motion.div
          className="featured-content"
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="featured-tag">
            <span>Upcoming Events</span>
          </div>

          <h1>{upcomingEvent.title}</h1>

          <p>
            {upcomingEvent.description}
          </p>

          <div className="featured-buttons">
          <Link
            to={`/blog/${upcomingEvent.id}`}
            className="blog-read-more-small"
          >
            <button className="primary-btn">
              Set Reminder
              <Bell size={18} />
            </button>
          </Link>
          <Link to="/blog">
            <button className="secondary-btn">
              Volunteer
              <HeartHandshake size={18} />
            </button>
            </Link>
          </div>

          {/* Floating Stats */}
          {/* <motion.div
            className="floating-card"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut" as const,
            }}
          >
            <span>Trending News</span>
            <h3>100+ Readers</h3>
          </motion.div> */}
        </motion.div> 

        {/* RIGHT IMAGE */}
        <motion.div
          className="featured-image-wrapper"
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="image-overlay"></div>

          <img
            src={upcomingEvent.image}
            alt="Upcoming Event"
          />

          {/* Glass Floating Box */}
          {/* <motion.div
            className="glass-card"
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut" as const,
            }}
          >
            <span>Latest Update</span>
            <h4>Ocular Manifestations of Systemic Diseases</h4>
          </motion.div> */}
        </motion.div>
      </div>
    </section>
  );
};

export default UpcomingEvents;