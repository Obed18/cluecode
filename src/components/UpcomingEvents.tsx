import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, HeartHandshake } from "lucide-react";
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
  id: "cluecode-click-mentorship-2027",
  title: "CLICK Mentorship Program 2027",
  date: "COMING SOON",
  location: "Online",
  description:
    "The CLICK Mentorship Program 2027, organized by ClueCode under its Learning Initiative for Community Knowledge (CLICK), is designed to equip young people with practical digital skills, technical knowledge, and the confidence to thrive in the technology industry. Through structured mentorship, hands-on learning, and guidance from experienced instructors, participants will explore key areas including Frontend Development, Backend Development, Mobile App Development, UI/UX Design, Artificial Intelligence, Git, and GitHub. The program aims to bridge the digital skills gap, nurture emerging talents, encourage innovation, and create opportunities for young people to build meaningful careers in technology. As part of the ClueCode Learning Initiative for Community Knowledge (CLICK) project, ClueCode is committed to strengthening formal education and creating better learning opportunities for students. Through this outreach, the organization will distribute essential educational materials, including marker boards, markers, dusters, exercise books, pens, and pencils, to three schools in Akyem Bomso in Ghana's Eastern Region. This initiative aims to support effective teaching and learning, enhance classroom engagement, and contribute to the academic development of young learners within the community.",
  image: "/events/click-mentorship.png",
};

const UpcomingEvents = () => {
  return (
    <section className="featured-article-section">
        <div className="featured-article-container">
          <motion.div
            className="featured-content"
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>{upcomingEvent.title}</h2>

            <p>{upcomingEvent.description}</p>

            <div className="featured-buttons">
              <a
                href="https://clickmentorship.netlify.app/"
                className="primary-btn"
                aria-label="Join the CLICK Mentorship Program"
              >
                Join Program
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>

              <Link
                to="/contact"
                className="secondary-btn"
                aria-label="Support the CLICK project"
              >
                Support Project
                <HeartHandshake size={18} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="featured-image-wrapper"
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* <div className="image-overlay"></div> */}

            <img src={upcomingEvent.image} alt="Upcoming Event" />
          </motion.div>
        </div>
      </section>
  );
};

export default UpcomingEvents;
